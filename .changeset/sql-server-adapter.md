---
"emdash": minor
---

Adds a Microsoft SQL Server database adapter built on Kysely's `MssqlDialect` with `tedious` and `tarn`.

Configure the adapter with `mssql({})` from `emdash/db` and the `MSSQL_*` environment variables. The adapter includes SQL Server-compatible migrations, dynamic schema generation, JSON helpers, pagination, upserts, transactions, and content search.
