/**
 * Microsoft SQL Server runtime adapter
 *
 * Creates a Kysely dialect using the built-in MssqlDialect, tedious as the
 * driver, and tarn for connection pooling. The compiler subclass fills the
 * gaps between Kysely's MSSQL compiler and EmDash's cross-dialect queries:
 * LIMIT/OFFSET pagination, RETURNING via OUTPUT, and ON CONFLICT via MERGE.
 */

import {
	AliasNode,
	FetchNode,
	type InsertQueryNode,
	MssqlAdapter,
	MssqlDialect,
	MssqlQueryCompiler,
	type OperationNode,
	OutputNode,
	RawNode,
	type ReturningNode,
	ReferenceNode,
	type SelectQueryNode,
	type SelectionNode,
	SelectAllNode,
	TableNode,
	TopNode,
	ValueNode,
	type WhereNode,
} from "kysely";
import * as Tarn from "tarn";
import * as Tedious from "tedious";

import type { MssqlConfig } from "./adapters.js";

const INTEGER_PATTERN = /^\d+$/;

function parseInteger(
	value: string | number | undefined,
	fallback: number,
	name: string,
	min: number,
	max: number,
): number {
	if (value === undefined) return fallback;
	const text = String(value);
	const number = Number(text);
	if (
		!INTEGER_PATTERN.test(text) ||
		!Number.isSafeInteger(number) ||
		number < min ||
		number > max
	) {
		throw new Error(`${name} must be an integer from ${min} to ${max}`);
	}
	return number;
}

function parseBoolean(value: boolean | string | undefined, fallback: boolean): boolean {
	if (value === undefined) return fallback;
	if (typeof value === "boolean") return value;
	const normalized = value.trim().toLowerCase();
	if (normalized === "true" || normalized === "1") return true;
	if (normalized === "false" || normalized === "0") return false;
	throw new Error(`Invalid boolean value: ${value}`);
}

interface ResolvedMssqlConnectionOptions {
	server: string;
	port: number;
	database: string;
	user: string;
	password: string;
	encrypt: boolean;
	trustServerCertificate: boolean;
	pool: { min: number; max: number };
}

function createConnectionOptions(config: MssqlConfig): ResolvedMssqlConnectionOptions {
	const password = config.password ?? process.env.MSSQL_PASSWORD ?? process.env.MSSQL_SA_PASSWORD;
	if (!password) {
		throw new Error("SQL Server requires MSSQL_PASSWORD or MSSQL_SA_PASSWORD");
	}
	return {
		server: config.server ?? process.env.MSSQL_HOST ?? "127.0.0.1",
		port: parseInteger(config.port ?? process.env.MSSQL_PORT, 1433, "MSSQL_PORT", 1, 65535),
		database: config.database ?? process.env.MSSQL_DATABASE ?? "emdash",
		user: config.user ?? process.env.MSSQL_USER ?? "sa",
		password,
		encrypt: parseBoolean(config.encrypt ?? process.env.MSSQL_ENCRYPT, true),
		trustServerCertificate: parseBoolean(
			config.trustServerCertificate ?? process.env.MSSQL_TRUST_SERVER_CERTIFICATE,
			false,
		),
		pool: {
			min: parseInteger(
				config.pool?.min ?? process.env.MSSQL_POOL_MIN,
				0,
				"MSSQL_POOL_MIN",
				0,
				100,
			),
			max: parseInteger(
				config.pool?.max ?? process.env.MSSQL_POOL_MAX,
				10,
				"MSSQL_POOL_MAX",
				1,
				100,
			),
		},
	};
}

function tableReference(name: string): TableNode {
	return TableNode.create(name);
}

class EmDashMssqlQueryCompiler extends MssqlQueryCompiler {
	protected override visitSelectQuery(node: SelectQueryNode): void {
		if (!node.limit) {
			if (node.offset && !node.orderBy) {
				throw new Error("SQL Server OFFSET requires ORDER BY");
			}
			return super.visitSelectQuery(node);
		}
		if (node.top || node.fetch || node.setOperations?.length) {
			return super.visitSelectQuery(node);
		}

		const limit = node.limit.limit;
		if (
			!ValueNode.is(limit) ||
			(typeof limit.value !== "number" && typeof limit.value !== "bigint")
		) {
			throw new Error("SQL Server pagination requires a numeric limit");
		}
		if (
			limit.value < 0 ||
			(typeof limit.value === "number" && !Number.isSafeInteger(limit.value))
		) {
			throw new Error("SQL Server pagination requires a nonnegative integer limit");
		}
		if (node.offset && !node.orderBy) {
			throw new Error("SQL Server OFFSET requires ORDER BY");
		}

		if (!node.offset || limit.value === 0 || limit.value === 0n) {
			return super.visitSelectQuery({
				...node,
				limit: undefined,
				offset: undefined,
				top: TopNode.create(limit.value),
			});
		}
		return super.visitSelectQuery({
			...node,
			limit: undefined,
			fetch: FetchNode.create(limit.value, "only"),
		});
	}

	protected override visitOrderByItem(
		node: Parameters<MssqlQueryCompiler["visitOrderByItem"]>[0],
	): void {
		if (!node.nulls) {
			return super.visitOrderByItem(node);
		}
		const rawDirection = node.direction;
		const direction =
			rawDirection &&
			RawNode.is(rawDirection) &&
			rawDirection.sqlFragments.join("").trim().toLowerCase() === "desc"
				? "desc"
				: "asc";
		const wantsNullsFirst = node.nulls === "first";
		const needsCase = wantsNullsFirst ? direction === "desc" : direction === "asc";
		if (!needsCase) {
			return super.visitOrderByItem({ ...node, nulls: undefined });
		}
		this.append("case when ");
		this.visitNode(node.orderBy);
		this.append(
			` is null then ${wantsNullsFirst ? 0 : 1} else ${wantsNullsFirst ? 1 : 0} end asc, `,
		);
		this.visitNode(node.orderBy);
		if (node.direction) {
			this.append(` ${direction}`);
		}
	}

	private prefixSelection(selection: SelectionNode, prefix: string): SelectionNode {
		const table = tableReference(prefix);
		const inner = selection.selection;
		if (SelectAllNode.is(inner)) {
			return { kind: "SelectionNode", selection: ReferenceNode.createSelectAll(table) };
		}
		if (ReferenceNode.is(inner)) {
			if (SelectAllNode.is(inner.column)) {
				return { kind: "SelectionNode", selection: ReferenceNode.createSelectAll(table) };
			}
			return {
				kind: "SelectionNode",
				selection: ReferenceNode.create(inner.column, table),
			};
		}
		if (AliasNode.is(inner)) {
			return {
				kind: "SelectionNode",
				selection: AliasNode.create(this.prefixNode(inner.node, prefix), inner.alias),
			};
		}
		return selection;
	}

	private prefixNode(node: OperationNode, prefix: string): OperationNode {
		if (SelectAllNode.is(node)) return ReferenceNode.createSelectAll(tableReference(prefix));
		if (ReferenceNode.is(node)) {
			if (SelectAllNode.is(node.column)) {
				return ReferenceNode.createSelectAll(tableReference(prefix));
			}
			return ReferenceNode.create(node.column, tableReference(prefix));
		}
		return node;
	}

	private toOutput(returning: ReturningNode, prefix: "inserted" | "deleted"): OutputNode {
		return OutputNode.create(
			returning.selections.map((selection) => this.prefixSelection(selection, prefix)),
		);
	}

	protected override visitInsertQuery(node: InsertQueryNode): void {
		if (node.onConflict) {
			return this.visitInsertWithOnConflict(node);
		}
		if (node.returning) {
			return super.visitInsertQuery({
				...node,
				returning: undefined,
				output: this.toOutput(node.returning, "inserted"),
			});
		}
		return super.visitInsertQuery(node);
	}

	protected override visitUpdateQuery(
		node: Parameters<MssqlQueryCompiler["visitUpdateQuery"]>[0],
	): void {
		if (node.returning) {
			return super.visitUpdateQuery({
				...node,
				returning: undefined,
				output: this.toOutput(node.returning, "inserted"),
			});
		}
		return super.visitUpdateQuery(node);
	}

	protected override visitDeleteQuery(
		node: Parameters<MssqlQueryCompiler["visitDeleteQuery"]>[0],
	): void {
		if (node.returning) {
			return super.visitDeleteQuery({
				...node,
				returning: undefined,
				output: this.toOutput(node.returning, "deleted"),
			});
		}
		return super.visitDeleteQuery(node);
	}

	private visitInsertWithOnConflict(node: InsertQueryNode): void {
		const conflict = node.onConflict;
		if (!conflict || !node.values || node.defaultValues) {
			throw new Error("SQL Server requires explicit insert values for upserts");
		}
		if (!conflict.doNothing && !conflict.updates?.length) {
			throw new Error("SQL Server upsert requires doNothing or doUpdateSet");
		}

		const target = node.into;
		if (!target) {
			throw new Error("SQL Server upsert requires a target table");
		}
		const source = tableReference("excluded");
		this.append("merge into ");
		this.visitNode(target);
		this.append(" using (");
		this.visitNode(node.values);
		this.append(") as ");
		this.visitNode(source);
		if (node.columns?.length) {
			this.append(" (");
			this.compileList(node.columns);
			this.append(")");
		}
		this.append(" on ");
		const conflictColumns = conflict.columns ?? [];
		if (conflictColumns.length === 0) {
			if (!conflict.doNothing) {
				throw new Error("SQL Server doUpdateSet requires conflict columns");
			}
			this.append("1 = 0");
		} else {
			conflictColumns.forEach((column, index) => {
				if (index > 0) this.append(" and ");
				this.visitNode(target);
				this.append(".");
				this.visitNode(column);
				this.append(" = ");
				this.visitNode(source);
				this.append(".");
				this.visitNode(column);
			});
		}

		if (!conflict.doNothing && conflict.updates?.length) {
			this.append(" when matched");
			if (conflict.updateWhere) {
				this.append(" and ");
				this.visitNode((conflict.updateWhere as WhereNode).where);
			}
			this.append(" then update set ");
			this.compileList(conflict.updates, ", ");
		}
		this.append(" when not matched then insert (");
		if (node.columns?.length) {
			this.compileList(node.columns);
		}
		this.append(") values (");
		if (node.columns?.length) {
			node.columns.forEach((column, index) => {
				if (index > 0) this.append(", ");
				this.visitNode(source);
				this.append(".");
				this.visitNode(column);
			});
		}
		this.append(")");
		if (node.returning) {
			this.append(" ");
			this.visitNode(this.toOutput(node.returning, "inserted"));
		}
		this.append(";");
	}
}

export class EmDashMssqlDialect extends MssqlDialect {
	override createQueryCompiler(): MssqlQueryCompiler {
		return new EmDashMssqlQueryCompiler();
	}

	override createAdapter(): MssqlAdapter {
		return new EmDashMssqlAdapter();
	}
}

class EmDashMssqlAdapter extends MssqlAdapter {
	// The compiler rewrites RETURNING to SQL Server's OUTPUT clause. Kysely's
	// query builders use this flag to decide whether to return result rows.
	override get supportsReturning(): boolean {
		return true;
	}
}

export function createDialect(config: MssqlConfig = {}): MssqlDialect {
	const options = createConnectionOptions(config);
	return new EmDashMssqlDialect({
		tarn: {
			...Tarn,
			options: { min: options.pool.min, max: options.pool.max },
		},
		tedious: {
			...Tedious,
			connectionFactory: () =>
				new Tedious.Connection({
					server: options.server,
					authentication: {
						type: "default",
						options: { userName: options.user, password: options.password },
					},
					options: {
						database: options.database,
						port: options.port,
						encrypt: options.encrypt,
						trustServerCertificate: options.trustServerCertificate,
					},
				}),
		},
	});
}
