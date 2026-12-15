import { createDirectMigrationExecutor } from "../migrations/direct-executor.js";
import type { MigrationExecutor, MigrationExecutorFactoryContext } from "../migrations/protocol.js";
import { createMigrationTarget, requireMigrationEnvironment } from "../migrations/target.js";
import { createDialect } from "./mssql.js";

export interface MssqlMigrationManifestConfig {
	hostEnv: string;
	portEnv: string;
	databaseEnv: string;
	userEnv: string;
	passwordEnv: string;
	encryptEnv: string;
	trustServerCertificateEnv: string;
}

function optionalEnv(
	env: Readonly<Record<string, string | undefined>>,
	name: string,
): string | undefined {
	const value = env[name];
	return value && value.length > 0 ? value : undefined;
}

export async function createMigrationExecutor(
	manifestConfig: MssqlMigrationManifestConfig,
	context: MigrationExecutorFactoryContext,
): Promise<MigrationExecutor> {
	const server =
		context.overrides?.database ??
		optionalEnv(context.env, manifestConfig.hostEnv) ??
		"127.0.0.1";
	const portText = optionalEnv(context.env, manifestConfig.portEnv) ?? "1433";
	const port = Number(portText);
	if (!Number.isInteger(port) || port < 1 || port > 65535) {
		throw new Error("SQL Server migration port is invalid.");
	}
	const database =
		optionalEnv(context.env, manifestConfig.databaseEnv) ?? "emdash";
	const user = optionalEnv(context.env, manifestConfig.userEnv) ?? "sa";
	const password = requireMigrationEnvironment(manifestConfig.passwordEnv, context.env);
	const encrypt = optionalEnv(context.env, manifestConfig.encryptEnv);
	const trustServerCertificate = optionalEnv(
		context.env,
		manifestConfig.trustServerCertificateEnv,
	);
	const label = `${server}:${port}/${database}`;
	const target = await createMigrationTarget("mssql", label, [
		server,
		String(port),
		database,
	]);
	return createDirectMigrationExecutor({
		target,
		createDialect: () =>
			createDialect({
				server,
				port,
				database,
				user,
				password,
				...(encrypt !== undefined ? { encrypt: encrypt === "true" } : {}),
				...(trustServerCertificate !== undefined
					? { trustServerCertificate: trustServerCertificate === "true" }
					: {}),
				pool: { min: 0, max: 1 },
			}),
	});
}
