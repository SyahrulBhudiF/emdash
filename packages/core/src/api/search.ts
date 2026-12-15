import type { Kysely } from "kysely";

import { isMssql, isSqlite } from "../database/dialect-helpers.js";
import type { Database } from "../database/types.js";
import { apiError } from "./error.js";

export function requireSearchSupport(db: Kysely<Database>): Response | null {
	if (isSqlite(db) || isMssql(db)) return null;
	return apiError(
		"SEARCH_UNAVAILABLE",
		"Built-in search is unavailable on PostgreSQL, including Hyperdrive. " +
			"Search requires SQLite, D1, libSQL, or SQL Server support.",
		503,
	);
}
