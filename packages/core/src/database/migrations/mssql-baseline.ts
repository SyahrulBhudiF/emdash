// Generated from the final SQLite migration schema for EmDash 1.8.0.
// SQL Server uses explicit bounded nvarchar keys for indexed columns and
// nvarchar(max) for unindexed text/JSON payloads.

import { type Kysely, sql } from "kysely";

export interface MssqlColumnSpec {
	name: string;
	type: "text" | "integer" | "real" | "blob";
	notNull: boolean;
	pk: boolean;
	default: { kind: "timestamp" } | { kind: "literal"; value: string | number } | null;
	mssqlType: string;
}

export interface MssqlTableSpec {
	name: string;
	cols: MssqlColumnSpec[];
	pk: { name: string; columns: string[] };
	uniques: { name: string; columns: string[] }[];
	fks: {
		name: string;
		columns: string[];
		targetTable: string;
		targetColumns: string[];
		onDelete?: string;
		onUpdate?: string;
	}[];
}

export interface MssqlIndexSpec {
	name: string;
	table: string;
	columns: string[];
	unique: boolean;
	where?: string;
}

export const MSSQL_BASELINE_TABLES: readonly MssqlTableSpec[] = [
	{
		"name": "_emdash_404_log",
		"cols": [
			{
				"name": "id",
				"type": "text",
				"notNull": false,
				"pk": true,
				"default": null,
				"mssqlType": "nvarchar(100)"
			},
			{
				"name": "path",
				"type": "text",
				"notNull": true,
				"pk": false,
				"default": null,
				"mssqlType": "nvarchar(340)"
			},
			{
				"name": "referrer",
				"type": "text",
				"notNull": false,
				"pk": false,
				"default": null,
				"mssqlType": "nvarchar(max)"
			},
			{
				"name": "user_agent",
				"type": "text",
				"notNull": false,
				"pk": false,
				"default": null,
				"mssqlType": "nvarchar(max)"
			},
			{
				"name": "ip",
				"type": "text",
				"notNull": false,
				"pk": false,
				"default": null,
				"mssqlType": "nvarchar(max)"
			},
			{
				"name": "created_at",
				"type": "text",
				"notNull": false,
				"pk": false,
				"default": {
					"kind": "timestamp"
				},
				"mssqlType": "varchar(34)"
			},
			{
				"name": "hits",
				"type": "integer",
				"notNull": true,
				"pk": false,
				"default": {
					"kind": "literal",
					"value": 1
				},
				"mssqlType": "integer"
			},
			{
				"name": "last_seen_at",
				"type": "text",
				"notNull": false,
				"pk": false,
				"default": null,
				"mssqlType": "varchar(34)"
			}
		],
		"pk": {
			"name": "_emdash_404_log_pk",
			"columns": [
				"id"
			]
		},
		"uniques": [],
		"fks": []
	},
	{
		"name": "users",
		"cols": [
			{
				"name": "id",
				"type": "text",
				"notNull": false,
				"pk": true,
				"default": null,
				"mssqlType": "nvarchar(100)"
			},
			{
				"name": "email",
				"type": "text",
				"notNull": true,
				"pk": false,
				"default": null,
				"mssqlType": "nvarchar(320)"
			},
			{
				"name": "name",
				"type": "text",
				"notNull": false,
				"pk": false,
				"default": null,
				"mssqlType": "nvarchar(max)"
			},
			{
				"name": "avatar_url",
				"type": "text",
				"notNull": false,
				"pk": false,
				"default": null,
				"mssqlType": "nvarchar(max)"
			},
			{
				"name": "role",
				"type": "integer",
				"notNull": true,
				"pk": false,
				"default": {
					"kind": "literal",
					"value": 10
				},
				"mssqlType": "integer"
			},
			{
				"name": "email_verified",
				"type": "integer",
				"notNull": true,
				"pk": false,
				"default": {
					"kind": "literal",
					"value": 0
				},
				"mssqlType": "integer"
			},
			{
				"name": "data",
				"type": "text",
				"notNull": false,
				"pk": false,
				"default": null,
				"mssqlType": "nvarchar(max)"
			},
			{
				"name": "created_at",
				"type": "text",
				"notNull": false,
				"pk": false,
				"default": {
					"kind": "timestamp"
				},
				"mssqlType": "varchar(34)"
			},
			{
				"name": "updated_at",
				"type": "text",
				"notNull": false,
				"pk": false,
				"default": {
					"kind": "timestamp"
				},
				"mssqlType": "varchar(34)"
			},
			{
				"name": "disabled",
				"type": "integer",
				"notNull": true,
				"pk": false,
				"default": {
					"kind": "literal",
					"value": 0
				},
				"mssqlType": "integer"
			},
			{
				"name": "last_login_at",
				"type": "text",
				"notNull": false,
				"pk": false,
				"default": null,
				"mssqlType": "varchar(34)"
			}
		],
		"pk": {
			"name": "users_pk",
			"columns": [
				"id"
			]
		},
		"uniques": [
			{
				"name": "users_email_unique",
				"columns": [
					"email"
				]
			}
		],
		"fks": []
	},
	{
		"name": "_emdash_api_tokens",
		"cols": [
			{
				"name": "id",
				"type": "text",
				"notNull": false,
				"pk": true,
				"default": null,
				"mssqlType": "nvarchar(100)"
			},
			{
				"name": "name",
				"type": "text",
				"notNull": true,
				"pk": false,
				"default": null,
				"mssqlType": "nvarchar(max)"
			},
			{
				"name": "token_hash",
				"type": "text",
				"notNull": true,
				"pk": false,
				"default": null,
				"mssqlType": "nvarchar(100)"
			},
			{
				"name": "prefix",
				"type": "text",
				"notNull": true,
				"pk": false,
				"default": null,
				"mssqlType": "nvarchar(max)"
			},
			{
				"name": "user_id",
				"type": "text",
				"notNull": true,
				"pk": false,
				"default": null,
				"mssqlType": "nvarchar(100)"
			},
			{
				"name": "scopes",
				"type": "text",
				"notNull": true,
				"pk": false,
				"default": null,
				"mssqlType": "nvarchar(max)"
			},
			{
				"name": "expires_at",
				"type": "text",
				"notNull": false,
				"pk": false,
				"default": null,
				"mssqlType": "varchar(34)"
			},
			{
				"name": "last_used_at",
				"type": "text",
				"notNull": false,
				"pk": false,
				"default": null,
				"mssqlType": "varchar(34)"
			},
			{
				"name": "created_at",
				"type": "text",
				"notNull": false,
				"pk": false,
				"default": {
					"kind": "timestamp"
				},
				"mssqlType": "varchar(34)"
			}
		],
		"pk": {
			"name": "_emdash_api_tokens_pk",
			"columns": [
				"id"
			]
		},
		"uniques": [
			{
				"name": "_emdash_api_tokens_token_hash_unique",
				"columns": [
					"token_hash"
				]
			}
		],
		"fks": [
			{
				"name": "api_tokens_user_fk",
				"columns": [
					"user_id"
				],
				"targetTable": "users",
				"targetColumns": [
					"id"
				],
				"onDelete": "cascade"
			}
		]
	},
	{
		"name": "_emdash_authorization_codes",
		"cols": [
			{
				"name": "code_hash",
				"type": "text",
				"notNull": false,
				"pk": true,
				"default": null,
				"mssqlType": "nvarchar(100)"
			},
			{
				"name": "client_id",
				"type": "text",
				"notNull": true,
				"pk": false,
				"default": null,
				"mssqlType": "nvarchar(max)"
			},
			{
				"name": "redirect_uri",
				"type": "text",
				"notNull": true,
				"pk": false,
				"default": null,
				"mssqlType": "nvarchar(max)"
			},
			{
				"name": "user_id",
				"type": "text",
				"notNull": true,
				"pk": false,
				"default": null,
				"mssqlType": "nvarchar(100)"
			},
			{
				"name": "scopes",
				"type": "text",
				"notNull": true,
				"pk": false,
				"default": null,
				"mssqlType": "nvarchar(max)"
			},
			{
				"name": "code_challenge",
				"type": "text",
				"notNull": true,
				"pk": false,
				"default": null,
				"mssqlType": "nvarchar(max)"
			},
			{
				"name": "code_challenge_method",
				"type": "text",
				"notNull": true,
				"pk": false,
				"default": {
					"kind": "literal",
					"value": "S256"
				},
				"mssqlType": "nvarchar(max)"
			},
			{
				"name": "resource",
				"type": "text",
				"notNull": false,
				"pk": false,
				"default": null,
				"mssqlType": "nvarchar(max)"
			},
			{
				"name": "expires_at",
				"type": "text",
				"notNull": true,
				"pk": false,
				"default": null,
				"mssqlType": "varchar(34)"
			},
			{
				"name": "created_at",
				"type": "text",
				"notNull": false,
				"pk": false,
				"default": {
					"kind": "timestamp"
				},
				"mssqlType": "varchar(34)"
			}
		],
		"pk": {
			"name": "_emdash_authorization_codes_pk",
			"columns": [
				"code_hash"
			]
		},
		"uniques": [],
		"fks": [
			{
				"name": "auth_codes_user_fk",
				"columns": [
					"user_id"
				],
				"targetTable": "users",
				"targetColumns": [
					"id"
				],
				"onDelete": "cascade"
			}
		]
	},
	{
		"name": "_emdash_block_types",
		"cols": [
			{
				"name": "id",
				"type": "text",
				"notNull": false,
				"pk": true,
				"default": null,
				"mssqlType": "nvarchar(100)"
			},
			{
				"name": "slug",
				"type": "text",
				"notNull": true,
				"pk": false,
				"default": null,
				"mssqlType": "nvarchar(100)"
			},
			{
				"name": "label",
				"type": "text",
				"notNull": true,
				"pk": false,
				"default": null,
				"mssqlType": "nvarchar(max)"
			},
			{
				"name": "description",
				"type": "text",
				"notNull": false,
				"pk": false,
				"default": null,
				"mssqlType": "nvarchar(max)"
			},
			{
				"name": "icon",
				"type": "text",
				"notNull": false,
				"pk": false,
				"default": null,
				"mssqlType": "nvarchar(max)"
			},
			{
				"name": "category",
				"type": "text",
				"notNull": false,
				"pk": false,
				"default": null,
				"mssqlType": "nvarchar(max)"
			},
			{
				"name": "current_version",
				"type": "integer",
				"notNull": true,
				"pk": false,
				"default": {
					"kind": "literal",
					"value": 1
				},
				"mssqlType": "integer"
			},
			{
				"name": "source",
				"type": "text",
				"notNull": true,
				"pk": false,
				"default": {
					"kind": "literal",
					"value": "user"
				},
				"mssqlType": "nvarchar(max)"
			},
			{
				"name": "created_at",
				"type": "text",
				"notNull": true,
				"pk": false,
				"default": {
					"kind": "timestamp"
				},
				"mssqlType": "varchar(34)"
			},
			{
				"name": "updated_at",
				"type": "text",
				"notNull": true,
				"pk": false,
				"default": {
					"kind": "timestamp"
				},
				"mssqlType": "varchar(34)"
			}
		],
		"pk": {
			"name": "_emdash_block_types_pk",
			"columns": [
				"id"
			]
		},
		"uniques": [
			{
				"name": "_emdash_block_types_slug_unique",
				"columns": [
					"slug"
				]
			}
		],
		"fks": []
	},
	{
		"name": "_emdash_block_type_versions",
		"cols": [
			{
				"name": "id",
				"type": "text",
				"notNull": false,
				"pk": true,
				"default": null,
				"mssqlType": "nvarchar(100)"
			},
			{
				"name": "block_type_id",
				"type": "text",
				"notNull": true,
				"pk": false,
				"default": null,
				"mssqlType": "nvarchar(100)"
			},
			{
				"name": "version",
				"type": "integer",
				"notNull": true,
				"pk": false,
				"default": null,
				"mssqlType": "integer"
			},
			{
				"name": "fields",
				"type": "text",
				"notNull": true,
				"pk": false,
				"default": null,
				"mssqlType": "nvarchar(max)"
			},
			{
				"name": "fingerprint",
				"type": "text",
				"notNull": true,
				"pk": false,
				"default": null,
				"mssqlType": "nvarchar(max)"
			},
			{
				"name": "created_at",
				"type": "text",
				"notNull": true,
				"pk": false,
				"default": {
					"kind": "timestamp"
				},
				"mssqlType": "varchar(34)"
			},
			{
				"name": "updated_at",
				"type": "text",
				"notNull": true,
				"pk": false,
				"default": {
					"kind": "timestamp"
				},
				"mssqlType": "varchar(34)"
			}
		],
		"pk": {
			"name": "_emdash_block_type_versions_pk",
			"columns": [
				"id"
			]
		},
		"uniques": [],
		"fks": [
			{
				"name": "block_type_versions_type_fk",
				"columns": [
					"block_type_id"
				],
				"targetTable": "_emdash_block_types",
				"targetColumns": [
					"id"
				],
				"onDelete": "cascade"
			}
		]
	},
	{
		"name": "_emdash_byline_fields",
		"cols": [
			{
				"name": "id",
				"type": "text",
				"notNull": false,
				"pk": true,
				"default": null,
				"mssqlType": "nvarchar(100)"
			},
			{
				"name": "slug",
				"type": "text",
				"notNull": true,
				"pk": false,
				"default": null,
				"mssqlType": "nvarchar(100)"
			},
			{
				"name": "label",
				"type": "text",
				"notNull": true,
				"pk": false,
				"default": null,
				"mssqlType": "nvarchar(max)"
			},
			{
				"name": "type",
				"type": "text",
				"notNull": true,
				"pk": false,
				"default": null,
				"mssqlType": "nvarchar(max)"
			},
			{
				"name": "required",
				"type": "integer",
				"notNull": true,
				"pk": false,
				"default": {
					"kind": "literal",
					"value": 0
				},
				"mssqlType": "integer"
			},
			{
				"name": "translatable",
				"type": "integer",
				"notNull": true,
				"pk": false,
				"default": {
					"kind": "literal",
					"value": 1
				},
				"mssqlType": "integer"
			},
			{
				"name": "validation",
				"type": "text",
				"notNull": false,
				"pk": false,
				"default": null,
				"mssqlType": "nvarchar(max)"
			},
			{
				"name": "sort_order",
				"type": "integer",
				"notNull": true,
				"pk": false,
				"default": {
					"kind": "literal",
					"value": 0
				},
				"mssqlType": "integer"
			},
			{
				"name": "created_at",
				"type": "text",
				"notNull": false,
				"pk": false,
				"default": {
					"kind": "timestamp"
				},
				"mssqlType": "varchar(34)"
			},
			{
				"name": "updated_at",
				"type": "text",
				"notNull": false,
				"pk": false,
				"default": {
					"kind": "timestamp"
				},
				"mssqlType": "varchar(34)"
			}
		],
		"pk": {
			"name": "_emdash_byline_fields_pk",
			"columns": [
				"id"
			]
		},
		"uniques": [
			{
				"name": "_emdash_byline_fields_slug_unique",
				"columns": [
					"slug"
				]
			}
		],
		"fks": []
	},
	{
		"name": "_emdash_byline_field_group_values",
		"cols": [
			{
				"name": "translation_group",
				"type": "text",
				"notNull": true,
				"pk": true,
				"default": null,
				"mssqlType": "nvarchar(100)"
			},
			{
				"name": "field_id",
				"type": "text",
				"notNull": true,
				"pk": true,
				"default": null,
				"mssqlType": "nvarchar(100)"
			},
			{
				"name": "value",
				"type": "text",
				"notNull": false,
				"pk": false,
				"default": null,
				"mssqlType": "nvarchar(max)"
			},
			{
				"name": "created_at",
				"type": "text",
				"notNull": false,
				"pk": false,
				"default": {
					"kind": "timestamp"
				},
				"mssqlType": "varchar(34)"
			},
			{
				"name": "updated_at",
				"type": "text",
				"notNull": false,
				"pk": false,
				"default": {
					"kind": "timestamp"
				},
				"mssqlType": "varchar(34)"
			}
		],
		"pk": {
			"name": "_emdash_byline_field_group_values_pk",
			"columns": [
				"translation_group",
				"field_id"
			]
		},
		"uniques": [],
		"fks": [
			{
				"name": "_emdash_byline_field_group_values_fk_field_id",
				"columns": [
					"field_id"
				],
				"targetTable": "_emdash_byline_fields",
				"targetColumns": [
					"id"
				],
				"onDelete": "cascade"
			}
		]
	},
	{
		"name": "media_folders",
		"cols": [
			{
				"name": "id",
				"type": "text",
				"notNull": false,
				"pk": true,
				"default": null,
				"mssqlType": "nvarchar(100)"
			},
			{
				"name": "name",
				"type": "text",
				"notNull": true,
				"pk": false,
				"default": null,
				"mssqlType": "nvarchar(max)"
			},
			{
				"name": "name_key",
				"type": "text",
				"notNull": true,
				"pk": false,
				"default": null,
				"mssqlType": "nvarchar(200)"
			}
		],
		"pk": {
			"name": "media_folders_pk",
			"columns": [
				"id"
			]
		},
		"uniques": [
			{
				"name": "media_folders_name_key_unique",
				"columns": [
					"name_key"
				]
			}
		],
		"fks": []
	},
	{
		"name": "media",
		"cols": [
			{
				"name": "id",
				"type": "text",
				"notNull": false,
				"pk": true,
				"default": null,
				"mssqlType": "nvarchar(100)"
			},
			{
				"name": "filename",
				"type": "text",
				"notNull": true,
				"pk": false,
				"default": null,
				"mssqlType": "nvarchar(260)"
			},
			{
				"name": "mime_type",
				"type": "text",
				"notNull": true,
				"pk": false,
				"default": null,
				"mssqlType": "nvarchar(200)"
			},
			{
				"name": "size",
				"type": "integer",
				"notNull": false,
				"pk": false,
				"default": null,
				"mssqlType": "integer"
			},
			{
				"name": "width",
				"type": "integer",
				"notNull": false,
				"pk": false,
				"default": null,
				"mssqlType": "integer"
			},
			{
				"name": "height",
				"type": "integer",
				"notNull": false,
				"pk": false,
				"default": null,
				"mssqlType": "integer"
			},
			{
				"name": "alt",
				"type": "text",
				"notNull": false,
				"pk": false,
				"default": null,
				"mssqlType": "nvarchar(max)"
			},
			{
				"name": "caption",
				"type": "text",
				"notNull": false,
				"pk": false,
				"default": null,
				"mssqlType": "nvarchar(max)"
			},
			{
				"name": "storage_key",
				"type": "text",
				"notNull": true,
				"pk": false,
				"default": null,
				"mssqlType": "nvarchar(450)"
			},
			{
				"name": "content_hash",
				"type": "text",
				"notNull": false,
				"pk": false,
				"default": null,
				"mssqlType": "nvarchar(200)"
			},
			{
				"name": "created_at",
				"type": "text",
				"notNull": false,
				"pk": false,
				"default": {
					"kind": "timestamp"
				},
				"mssqlType": "varchar(34)"
			},
			{
				"name": "author_id",
				"type": "text",
				"notNull": false,
				"pk": false,
				"default": null,
				"mssqlType": "nvarchar(max)"
			},
			{
				"name": "status",
				"type": "text",
				"notNull": true,
				"pk": false,
				"default": {
					"kind": "literal",
					"value": "ready"
				},
				"mssqlType": "nvarchar(64)"
			},
			{
				"name": "blurhash",
				"type": "text",
				"notNull": false,
				"pk": false,
				"default": null,
				"mssqlType": "nvarchar(max)"
			},
			{
				"name": "dominant_color",
				"type": "text",
				"notNull": false,
				"pk": false,
				"default": null,
				"mssqlType": "nvarchar(max)"
			},
			{
				"name": "folder_id",
				"type": "text",
				"notNull": false,
				"pk": false,
				"default": null,
				"mssqlType": "nvarchar(100)"
			},
			{
				"name": "focal_x",
				"type": "real",
				"notNull": false,
				"pk": false,
				"default": null,
				"mssqlType": "real"
			},
			{
				"name": "focal_y",
				"type": "real",
				"notNull": false,
				"pk": false,
				"default": null,
				"mssqlType": "real"
			}
		],
		"pk": {
			"name": "media_pk",
			"columns": [
				"id"
			]
		},
		"uniques": [],
		"fks": [
			{
				"name": "media_fk_folder_id",
				"columns": [
					"folder_id"
				],
				"targetTable": "media_folders",
				"targetColumns": [
					"id"
				]
			}
		]
	},
	{
		"name": "_emdash_bylines",
		"cols": [
			{
				"name": "id",
				"type": "text",
				"notNull": false,
				"pk": true,
				"default": null,
				"mssqlType": "nvarchar(100)"
			},
			{
				"name": "slug",
				"type": "text",
				"notNull": true,
				"pk": false,
				"default": null,
				"mssqlType": "nvarchar(100)"
			},
			{
				"name": "display_name",
				"type": "text",
				"notNull": true,
				"pk": false,
				"default": null,
				"mssqlType": "nvarchar(450)"
			},
			{
				"name": "bio",
				"type": "text",
				"notNull": false,
				"pk": false,
				"default": null,
				"mssqlType": "nvarchar(max)"
			},
			{
				"name": "avatar_media_id",
				"type": "text",
				"notNull": false,
				"pk": false,
				"default": null,
				"mssqlType": "nvarchar(100)"
			},
			{
				"name": "website_url",
				"type": "text",
				"notNull": false,
				"pk": false,
				"default": null,
				"mssqlType": "nvarchar(max)"
			},
			{
				"name": "user_id",
				"type": "text",
				"notNull": false,
				"pk": false,
				"default": null,
				"mssqlType": "nvarchar(100)"
			},
			{
				"name": "is_guest",
				"type": "integer",
				"notNull": true,
				"pk": false,
				"default": {
					"kind": "literal",
					"value": 0
				},
				"mssqlType": "integer"
			},
			{
				"name": "created_at",
				"type": "text",
				"notNull": false,
				"pk": false,
				"default": {
					"kind": "timestamp"
				},
				"mssqlType": "varchar(34)"
			},
			{
				"name": "updated_at",
				"type": "text",
				"notNull": false,
				"pk": false,
				"default": {
					"kind": "timestamp"
				},
				"mssqlType": "varchar(34)"
			},
			{
				"name": "locale",
				"type": "text",
				"notNull": true,
				"pk": false,
				"default": {
					"kind": "literal",
					"value": "en"
				},
				"mssqlType": "nvarchar(16)"
			},
			{
				"name": "translation_group",
				"type": "text",
				"notNull": false,
				"pk": false,
				"default": null,
				"mssqlType": "nvarchar(100)"
			}
		],
		"pk": {
			"name": "_emdash_bylines_pk",
			"columns": [
				"id"
			]
		},
		"uniques": [
			{
				"name": "_emdash_bylines_slug_locale_unique",
				"columns": [
					"slug",
					"locale"
				]
			}
		],
		"fks": [
			{
				"name": "_emdash_bylines_fk_user_id",
				"columns": [
					"user_id"
				],
				"targetTable": "users",
				"targetColumns": [
					"id"
				]
			},
			{
				"name": "_emdash_bylines_fk_avatar_media_id",
				"columns": [
					"avatar_media_id"
				],
				"targetTable": "media",
				"targetColumns": [
					"id"
				]
			}
		]
	},
	{
		"name": "_emdash_byline_field_values",
		"cols": [
			{
				"name": "byline_id",
				"type": "text",
				"notNull": true,
				"pk": true,
				"default": null,
				"mssqlType": "nvarchar(100)"
			},
			{
				"name": "field_id",
				"type": "text",
				"notNull": true,
				"pk": true,
				"default": null,
				"mssqlType": "nvarchar(100)"
			},
			{
				"name": "value",
				"type": "text",
				"notNull": false,
				"pk": false,
				"default": null,
				"mssqlType": "nvarchar(max)"
			},
			{
				"name": "created_at",
				"type": "text",
				"notNull": false,
				"pk": false,
				"default": {
					"kind": "timestamp"
				},
				"mssqlType": "varchar(34)"
			},
			{
				"name": "updated_at",
				"type": "text",
				"notNull": false,
				"pk": false,
				"default": {
					"kind": "timestamp"
				},
				"mssqlType": "varchar(34)"
			}
		],
		"pk": {
			"name": "_emdash_byline_field_values_pk",
			"columns": [
				"byline_id",
				"field_id"
			]
		},
		"uniques": [],
		"fks": [
			{
				"name": "_emdash_byline_field_values_fk_field_id",
				"columns": [
					"field_id"
				],
				"targetTable": "_emdash_byline_fields",
				"targetColumns": [
					"id"
				],
				"onDelete": "cascade"
			},
			{
				"name": "_emdash_byline_field_values_fk_byline_id",
				"columns": [
					"byline_id"
				],
				"targetTable": "_emdash_bylines",
				"targetColumns": [
					"id"
				],
				"onDelete": "cascade"
			}
		]
	},
	{
		"name": "_emdash_collections",
		"cols": [
			{
				"name": "id",
				"type": "text",
				"notNull": false,
				"pk": true,
				"default": null,
				"mssqlType": "nvarchar(100)"
			},
			{
				"name": "slug",
				"type": "text",
				"notNull": true,
				"pk": false,
				"default": null,
				"mssqlType": "nvarchar(100)"
			},
			{
				"name": "label",
				"type": "text",
				"notNull": true,
				"pk": false,
				"default": null,
				"mssqlType": "nvarchar(max)"
			},
			{
				"name": "label_singular",
				"type": "text",
				"notNull": false,
				"pk": false,
				"default": null,
				"mssqlType": "nvarchar(max)"
			},
			{
				"name": "description",
				"type": "text",
				"notNull": false,
				"pk": false,
				"default": null,
				"mssqlType": "nvarchar(max)"
			},
			{
				"name": "icon",
				"type": "text",
				"notNull": false,
				"pk": false,
				"default": null,
				"mssqlType": "nvarchar(max)"
			},
			{
				"name": "supports",
				"type": "text",
				"notNull": false,
				"pk": false,
				"default": null,
				"mssqlType": "nvarchar(max)"
			},
			{
				"name": "source",
				"type": "text",
				"notNull": false,
				"pk": false,
				"default": null,
				"mssqlType": "nvarchar(max)"
			},
			{
				"name": "created_at",
				"type": "text",
				"notNull": false,
				"pk": false,
				"default": {
					"kind": "timestamp"
				},
				"mssqlType": "varchar(34)"
			},
			{
				"name": "updated_at",
				"type": "text",
				"notNull": false,
				"pk": false,
				"default": {
					"kind": "timestamp"
				},
				"mssqlType": "varchar(34)"
			},
			{
				"name": "search_config",
				"type": "text",
				"notNull": false,
				"pk": false,
				"default": null,
				"mssqlType": "nvarchar(max)"
			},
			{
				"name": "has_seo",
				"type": "integer",
				"notNull": true,
				"pk": false,
				"default": {
					"kind": "literal",
					"value": 0
				},
				"mssqlType": "integer"
			},
			{
				"name": "url_pattern",
				"type": "text",
				"notNull": false,
				"pk": false,
				"default": null,
				"mssqlType": "nvarchar(max)"
			},
			{
				"name": "comments_enabled",
				"type": "integer",
				"notNull": false,
				"pk": false,
				"default": {
					"kind": "literal",
					"value": 0
				},
				"mssqlType": "integer"
			},
			{
				"name": "comments_moderation",
				"type": "text",
				"notNull": false,
				"pk": false,
				"default": {
					"kind": "literal",
					"value": "first_time"
				},
				"mssqlType": "nvarchar(max)"
			},
			{
				"name": "comments_closed_after_days",
				"type": "integer",
				"notNull": false,
				"pk": false,
				"default": {
					"kind": "literal",
					"value": 90
				},
				"mssqlType": "integer"
			},
			{
				"name": "comments_auto_approve_users",
				"type": "integer",
				"notNull": false,
				"pk": false,
				"default": {
					"kind": "literal",
					"value": 1
				},
				"mssqlType": "integer"
			},
			{
				"name": "hidden",
				"type": "integer",
				"notNull": true,
				"pk": false,
				"default": {
					"kind": "literal",
					"value": 0
				},
				"mssqlType": "integer"
			},
			{
				"name": "sort_order",
				"type": "integer",
				"notNull": false,
				"pk": false,
				"default": null,
				"mssqlType": "integer"
			},
			{
				"name": "admin_config",
				"type": "text",
				"notNull": false,
				"pk": false,
				"default": null,
				"mssqlType": "nvarchar(max)"
			},
			{
				"name": "title_field",
				"type": "text",
				"notNull": false,
				"pk": false,
				"default": null,
				"mssqlType": "nvarchar(max)"
			},
			{
				"name": "date_field",
				"type": "text",
				"notNull": false,
				"pk": false,
				"default": null,
				"mssqlType": "nvarchar(max)"
			},
			{
				"name": "routable",
				"type": "integer",
				"notNull": true,
				"pk": false,
				"default": {
					"kind": "literal",
					"value": 1
				},
				"mssqlType": "integer"
			},
			{
				"name": "edit_locking",
				"type": "integer",
				"notNull": true,
				"pk": false,
				"default": {
					"kind": "literal",
					"value": 1
				},
				"mssqlType": "integer"
			},
			{
				"name": "nav_group",
				"type": "text",
				"notNull": false,
				"pk": false,
				"default": null,
				"mssqlType": "nvarchar(max)"
			}
		],
		"pk": {
			"name": "_emdash_collections_pk",
			"columns": [
				"id"
			]
		},
		"uniques": [
			{
				"name": "_emdash_collections_slug_unique",
				"columns": [
					"slug"
				]
			}
		],
		"fks": []
	},
	{
		"name": "_emdash_comments",
		"cols": [
			{
				"name": "id",
				"type": "text",
				"notNull": false,
				"pk": true,
				"default": null,
				"mssqlType": "nvarchar(100)"
			},
			{
				"name": "collection",
				"type": "text",
				"notNull": true,
				"pk": false,
				"default": null,
				"mssqlType": "nvarchar(100)"
			},
			{
				"name": "content_id",
				"type": "text",
				"notNull": true,
				"pk": false,
				"default": null,
				"mssqlType": "nvarchar(100)"
			},
			{
				"name": "parent_id",
				"type": "text",
				"notNull": false,
				"pk": false,
				"default": null,
				"mssqlType": "nvarchar(100)"
			},
			{
				"name": "author_name",
				"type": "text",
				"notNull": true,
				"pk": false,
				"default": null,
				"mssqlType": "nvarchar(max)"
			},
			{
				"name": "author_email",
				"type": "text",
				"notNull": true,
				"pk": false,
				"default": null,
				"mssqlType": "nvarchar(320)"
			},
			{
				"name": "author_user_id",
				"type": "text",
				"notNull": false,
				"pk": false,
				"default": null,
				"mssqlType": "nvarchar(100)"
			},
			{
				"name": "body",
				"type": "text",
				"notNull": true,
				"pk": false,
				"default": null,
				"mssqlType": "nvarchar(max)"
			},
			{
				"name": "status",
				"type": "text",
				"notNull": true,
				"pk": false,
				"default": {
					"kind": "literal",
					"value": "pending"
				},
				"mssqlType": "nvarchar(64)"
			},
			{
				"name": "ip_hash",
				"type": "text",
				"notNull": false,
				"pk": false,
				"default": null,
				"mssqlType": "nvarchar(max)"
			},
			{
				"name": "user_agent",
				"type": "text",
				"notNull": false,
				"pk": false,
				"default": null,
				"mssqlType": "nvarchar(max)"
			},
			{
				"name": "moderation_metadata",
				"type": "text",
				"notNull": false,
				"pk": false,
				"default": null,
				"mssqlType": "nvarchar(max)"
			},
			{
				"name": "created_at",
				"type": "text",
				"notNull": false,
				"pk": false,
				"default": {
					"kind": "timestamp"
				},
				"mssqlType": "varchar(34)"
			},
			{
				"name": "updated_at",
				"type": "text",
				"notNull": false,
				"pk": false,
				"default": {
					"kind": "timestamp"
				},
				"mssqlType": "varchar(34)"
			}
		],
		"pk": {
			"name": "_emdash_comments_pk",
			"columns": [
				"id"
			]
		},
		"uniques": [],
		"fks": [
			{
				"name": "_emdash_comments_fk_author_user_id",
				"columns": [
					"author_user_id"
				],
				"targetTable": "users",
				"targetColumns": [
					"id"
				]
			},
			{
				"name": "_emdash_comments_fk_parent_id",
				"columns": [
					"parent_id"
				],
				"targetTable": "_emdash_comments",
				"targetColumns": [
					"id"
				]
			}
		]
	},
	{
		"name": "_emdash_comment_reactions",
		"cols": [
			{
				"name": "id",
				"type": "text",
				"notNull": false,
				"pk": true,
				"default": null,
				"mssqlType": "nvarchar(100)"
			},
			{
				"name": "comment_id",
				"type": "text",
				"notNull": true,
				"pk": false,
				"default": null,
				"mssqlType": "nvarchar(100)"
			},
			{
				"name": "reaction",
				"type": "text",
				"notNull": true,
				"pk": false,
				"default": {
					"kind": "literal",
					"value": "like"
				},
				"mssqlType": "nvarchar(450)"
			},
			{
				"name": "voter_hash",
				"type": "text",
				"notNull": true,
				"pk": false,
				"default": null,
				"mssqlType": "nvarchar(200)"
			},
			{
				"name": "created_at",
				"type": "text",
				"notNull": false,
				"pk": false,
				"default": {
					"kind": "timestamp"
				},
				"mssqlType": "varchar(34)"
			}
		],
		"pk": {
			"name": "_emdash_comment_reactions_pk",
			"columns": [
				"id"
			]
		},
		"uniques": [],
		"fks": [
			{
				"name": "_emdash_comment_reactions_fk_comment_id",
				"columns": [
					"comment_id"
				],
				"targetTable": "_emdash_comments",
				"targetColumns": [
					"id"
				],
				"onDelete": "cascade"
			}
		]
	},
	{
		"name": "_emdash_content_bylines",
		"cols": [
			{
				"name": "id",
				"type": "text",
				"notNull": false,
				"pk": true,
				"default": null,
				"mssqlType": "nvarchar(100)"
			},
			{
				"name": "collection_slug",
				"type": "text",
				"notNull": true,
				"pk": false,
				"default": null,
				"mssqlType": "nvarchar(100)"
			},
			{
				"name": "content_id",
				"type": "text",
				"notNull": true,
				"pk": false,
				"default": null,
				"mssqlType": "nvarchar(100)"
			},
			{
				"name": "byline_id",
				"type": "text",
				"notNull": true,
				"pk": false,
				"default": null,
				"mssqlType": "nvarchar(100)"
			},
			{
				"name": "sort_order",
				"type": "integer",
				"notNull": true,
				"pk": false,
				"default": {
					"kind": "literal",
					"value": 0
				},
				"mssqlType": "integer"
			},
			{
				"name": "role_label",
				"type": "text",
				"notNull": false,
				"pk": false,
				"default": null,
				"mssqlType": "nvarchar(max)"
			},
			{
				"name": "created_at",
				"type": "text",
				"notNull": false,
				"pk": false,
				"default": {
					"kind": "timestamp"
				},
				"mssqlType": "varchar(34)"
			}
		],
		"pk": {
			"name": "_emdash_content_bylines_pk",
			"columns": [
				"id"
			]
		},
		"uniques": [
			{
				"name": "content_bylines_unique",
				"columns": [
					"collection_slug",
					"content_id",
					"byline_id"
				]
			}
		],
		"fks": []
	},
	{
		"name": "_emdash_content_references",
		"cols": [
			{
				"name": "id",
				"type": "text",
				"notNull": false,
				"pk": true,
				"default": null,
				"mssqlType": "nvarchar(100)"
			},
			{
				"name": "relation_id",
				"type": "text",
				"notNull": true,
				"pk": false,
				"default": null,
				"mssqlType": "nvarchar(100)"
			},
			{
				"name": "parent_group",
				"type": "text",
				"notNull": true,
				"pk": false,
				"default": null,
				"mssqlType": "nvarchar(100)"
			},
			{
				"name": "child_group",
				"type": "text",
				"notNull": true,
				"pk": false,
				"default": null,
				"mssqlType": "nvarchar(100)"
			},
			{
				"name": "sort_order",
				"type": "integer",
				"notNull": true,
				"pk": false,
				"default": {
					"kind": "literal",
					"value": 0
				},
				"mssqlType": "integer"
			},
			{
				"name": "created_at",
				"type": "text",
				"notNull": false,
				"pk": false,
				"default": {
					"kind": "timestamp"
				},
				"mssqlType": "varchar(34)"
			}
		],
		"pk": {
			"name": "_emdash_content_references_pk",
			"columns": [
				"id"
			]
		},
		"uniques": [
			{
				"name": "content_references_unique",
				"columns": [
					"relation_id",
					"parent_group",
					"child_group"
				]
			}
		],
		"fks": []
	},
	{
		"name": "_emdash_cron_tasks",
		"cols": [
			{
				"name": "id",
				"type": "text",
				"notNull": false,
				"pk": true,
				"default": null,
				"mssqlType": "nvarchar(100)"
			},
			{
				"name": "plugin_id",
				"type": "text",
				"notNull": true,
				"pk": false,
				"default": null,
				"mssqlType": "nvarchar(100)"
			},
			{
				"name": "task_name",
				"type": "text",
				"notNull": true,
				"pk": false,
				"default": null,
				"mssqlType": "nvarchar(100)"
			},
			{
				"name": "schedule",
				"type": "text",
				"notNull": true,
				"pk": false,
				"default": null,
				"mssqlType": "nvarchar(max)"
			},
			{
				"name": "is_oneshot",
				"type": "integer",
				"notNull": true,
				"pk": false,
				"default": {
					"kind": "literal",
					"value": 0
				},
				"mssqlType": "integer"
			},
			{
				"name": "data",
				"type": "text",
				"notNull": false,
				"pk": false,
				"default": null,
				"mssqlType": "nvarchar(max)"
			},
			{
				"name": "next_run_at",
				"type": "text",
				"notNull": true,
				"pk": false,
				"default": null,
				"mssqlType": "varchar(34)"
			},
			{
				"name": "last_run_at",
				"type": "text",
				"notNull": false,
				"pk": false,
				"default": null,
				"mssqlType": "varchar(34)"
			},
			{
				"name": "status",
				"type": "text",
				"notNull": true,
				"pk": false,
				"default": {
					"kind": "literal",
					"value": "idle"
				},
				"mssqlType": "nvarchar(64)"
			},
			{
				"name": "locked_at",
				"type": "text",
				"notNull": false,
				"pk": false,
				"default": null,
				"mssqlType": "varchar(34)"
			},
			{
				"name": "enabled",
				"type": "integer",
				"notNull": true,
				"pk": false,
				"default": {
					"kind": "literal",
					"value": 1
				},
				"mssqlType": "integer"
			},
			{
				"name": "created_at",
				"type": "text",
				"notNull": false,
				"pk": false,
				"default": {
					"kind": "timestamp"
				},
				"mssqlType": "varchar(34)"
			}
		],
		"pk": {
			"name": "_emdash_cron_tasks_pk",
			"columns": [
				"id"
			]
		},
		"uniques": [
			{
				"name": "uq_cron_tasks_plugin_task",
				"columns": [
					"plugin_id",
					"task_name"
				]
			}
		],
		"fks": []
	},
	{
		"name": "_emdash_device_codes",
		"cols": [
			{
				"name": "device_code",
				"type": "text",
				"notNull": false,
				"pk": true,
				"default": null,
				"mssqlType": "nvarchar(200)"
			},
			{
				"name": "user_code",
				"type": "text",
				"notNull": true,
				"pk": false,
				"default": null,
				"mssqlType": "nvarchar(100)"
			},
			{
				"name": "scopes",
				"type": "text",
				"notNull": true,
				"pk": false,
				"default": null,
				"mssqlType": "nvarchar(max)"
			},
			{
				"name": "user_id",
				"type": "text",
				"notNull": false,
				"pk": false,
				"default": null,
				"mssqlType": "nvarchar(max)"
			},
			{
				"name": "status",
				"type": "text",
				"notNull": true,
				"pk": false,
				"default": {
					"kind": "literal",
					"value": "pending"
				},
				"mssqlType": "nvarchar(max)"
			},
			{
				"name": "expires_at",
				"type": "text",
				"notNull": true,
				"pk": false,
				"default": null,
				"mssqlType": "varchar(34)"
			},
			{
				"name": "interval",
				"type": "integer",
				"notNull": true,
				"pk": false,
				"default": {
					"kind": "literal",
					"value": 5
				},
				"mssqlType": "integer"
			},
			{
				"name": "created_at",
				"type": "text",
				"notNull": false,
				"pk": false,
				"default": {
					"kind": "timestamp"
				},
				"mssqlType": "varchar(34)"
			},
			{
				"name": "last_polled_at",
				"type": "text",
				"notNull": false,
				"pk": false,
				"default": null,
				"mssqlType": "varchar(34)"
			}
		],
		"pk": {
			"name": "_emdash_device_codes_pk",
			"columns": [
				"device_code"
			]
		},
		"uniques": [
			{
				"name": "_emdash_device_codes_user_code_unique",
				"columns": [
					"user_code"
				]
			}
		],
		"fks": []
	},
	{
		"name": "_emdash_editorial_threads",
		"cols": [
			{
				"name": "id",
				"type": "text",
				"notNull": false,
				"pk": true,
				"default": null,
				"mssqlType": "nvarchar(100)"
			},
			{
				"name": "collection",
				"type": "text",
				"notNull": true,
				"pk": false,
				"default": null,
				"mssqlType": "nvarchar(100)"
			},
			{
				"name": "entry_id",
				"type": "text",
				"notNull": true,
				"pk": false,
				"default": null,
				"mssqlType": "nvarchar(100)"
			},
			{
				"name": "anchor",
				"type": "text",
				"notNull": true,
				"pk": false,
				"default": null,
				"mssqlType": "nvarchar(max)"
			},
			{
				"name": "anchor_state",
				"type": "text",
				"notNull": true,
				"pk": false,
				"default": {
					"kind": "literal",
					"value": "attached"
				},
				"mssqlType": "nvarchar(max)"
			},
			{
				"name": "status",
				"type": "text",
				"notNull": true,
				"pk": false,
				"default": {
					"kind": "literal",
					"value": "open"
				},
				"mssqlType": "nvarchar(64)"
			},
			{
				"name": "created_by",
				"type": "text",
				"notNull": false,
				"pk": false,
				"default": null,
				"mssqlType": "nvarchar(100)"
			},
			{
				"name": "resolved_by",
				"type": "text",
				"notNull": false,
				"pk": false,
				"default": null,
				"mssqlType": "nvarchar(100)"
			},
			{
				"name": "resolved_at",
				"type": "text",
				"notNull": false,
				"pk": false,
				"default": null,
				"mssqlType": "varchar(34)"
			},
			{
				"name": "created_at",
				"type": "text",
				"notNull": true,
				"pk": false,
				"default": null,
				"mssqlType": "varchar(34)"
			},
			{
				"name": "updated_at",
				"type": "text",
				"notNull": true,
				"pk": false,
				"default": null,
				"mssqlType": "varchar(34)"
			}
		],
		"pk": {
			"name": "_emdash_editorial_threads_pk",
			"columns": [
				"id"
			]
		},
		"uniques": [],
		"fks": [
			{
				"name": "_emdash_editorial_threads_fk_resolved_by",
				"columns": [
					"resolved_by"
				],
				"targetTable": "users",
				"targetColumns": [
					"id"
				]
			},
			{
				"name": "_emdash_editorial_threads_fk_created_by",
				"columns": [
					"created_by"
				],
				"targetTable": "users",
				"targetColumns": [
					"id"
				]
			}
		]
	},
	{
		"name": "_emdash_editorial_comments",
		"cols": [
			{
				"name": "id",
				"type": "text",
				"notNull": false,
				"pk": true,
				"default": null,
				"mssqlType": "nvarchar(100)"
			},
			{
				"name": "thread_id",
				"type": "text",
				"notNull": true,
				"pk": false,
				"default": null,
				"mssqlType": "nvarchar(100)"
			},
			{
				"name": "author_id",
				"type": "text",
				"notNull": false,
				"pk": false,
				"default": null,
				"mssqlType": "nvarchar(100)"
			},
			{
				"name": "body",
				"type": "text",
				"notNull": true,
				"pk": false,
				"default": null,
				"mssqlType": "nvarchar(max)"
			},
			{
				"name": "created_at",
				"type": "text",
				"notNull": true,
				"pk": false,
				"default": null,
				"mssqlType": "varchar(34)"
			},
			{
				"name": "edited_at",
				"type": "text",
				"notNull": false,
				"pk": false,
				"default": null,
				"mssqlType": "varchar(34)"
			},
			{
				"name": "deleted_at",
				"type": "text",
				"notNull": false,
				"pk": false,
				"default": null,
				"mssqlType": "varchar(34)"
			}
		],
		"pk": {
			"name": "_emdash_editorial_comments_pk",
			"columns": [
				"id"
			]
		},
		"uniques": [],
		"fks": [
			{
				"name": "_emdash_editorial_comments_fk_author_id",
				"columns": [
					"author_id"
				],
				"targetTable": "users",
				"targetColumns": [
					"id"
				]
			},
			{
				"name": "_emdash_editorial_comments_fk_thread_id",
				"columns": [
					"thread_id"
				],
				"targetTable": "_emdash_editorial_threads",
				"targetColumns": [
					"id"
				],
				"onDelete": "cascade"
			}
		]
	},
	{
		"name": "_emdash_entry_locks",
		"cols": [
			{
				"name": "collection",
				"type": "text",
				"notNull": true,
				"pk": true,
				"default": null,
				"mssqlType": "nvarchar(100)"
			},
			{
				"name": "entry_id",
				"type": "text",
				"notNull": true,
				"pk": true,
				"default": null,
				"mssqlType": "nvarchar(100)"
			},
			{
				"name": "user_id",
				"type": "text",
				"notNull": true,
				"pk": false,
				"default": null,
				"mssqlType": "nvarchar(100)"
			},
			{
				"name": "token",
				"type": "text",
				"notNull": true,
				"pk": false,
				"default": null,
				"mssqlType": "nvarchar(max)"
			},
			{
				"name": "acquired_at",
				"type": "text",
				"notNull": true,
				"pk": false,
				"default": null,
				"mssqlType": "varchar(34)"
			},
			{
				"name": "expires_at",
				"type": "text",
				"notNull": true,
				"pk": false,
				"default": null,
				"mssqlType": "varchar(34)"
			}
		],
		"pk": {
			"name": "pk_emdash_entry_locks",
			"columns": [
				"collection",
				"entry_id"
			]
		},
		"uniques": [],
		"fks": [
			{
				"name": "_emdash_entry_locks_fk_user_id",
				"columns": [
					"user_id"
				],
				"targetTable": "users",
				"targetColumns": [
					"id"
				],
				"onDelete": "cascade"
			}
		]
	},
	{
		"name": "_emdash_fields",
		"cols": [
			{
				"name": "id",
				"type": "text",
				"notNull": false,
				"pk": true,
				"default": null,
				"mssqlType": "nvarchar(100)"
			},
			{
				"name": "collection_id",
				"type": "text",
				"notNull": true,
				"pk": false,
				"default": null,
				"mssqlType": "nvarchar(100)"
			},
			{
				"name": "slug",
				"type": "text",
				"notNull": true,
				"pk": false,
				"default": null,
				"mssqlType": "nvarchar(100)"
			},
			{
				"name": "label",
				"type": "text",
				"notNull": true,
				"pk": false,
				"default": null,
				"mssqlType": "nvarchar(max)"
			},
			{
				"name": "type",
				"type": "text",
				"notNull": true,
				"pk": false,
				"default": null,
				"mssqlType": "nvarchar(max)"
			},
			{
				"name": "column_type",
				"type": "text",
				"notNull": true,
				"pk": false,
				"default": null,
				"mssqlType": "nvarchar(max)"
			},
			{
				"name": "required",
				"type": "integer",
				"notNull": false,
				"pk": false,
				"default": {
					"kind": "literal",
					"value": 0
				},
				"mssqlType": "integer"
			},
			{
				"name": "unique",
				"type": "integer",
				"notNull": false,
				"pk": false,
				"default": {
					"kind": "literal",
					"value": 0
				},
				"mssqlType": "integer"
			},
			{
				"name": "default_value",
				"type": "text",
				"notNull": false,
				"pk": false,
				"default": null,
				"mssqlType": "nvarchar(max)"
			},
			{
				"name": "validation",
				"type": "text",
				"notNull": false,
				"pk": false,
				"default": null,
				"mssqlType": "nvarchar(max)"
			},
			{
				"name": "widget",
				"type": "text",
				"notNull": false,
				"pk": false,
				"default": null,
				"mssqlType": "nvarchar(max)"
			},
			{
				"name": "options",
				"type": "text",
				"notNull": false,
				"pk": false,
				"default": null,
				"mssqlType": "nvarchar(max)"
			},
			{
				"name": "sort_order",
				"type": "integer",
				"notNull": false,
				"pk": false,
				"default": {
					"kind": "literal",
					"value": 0
				},
				"mssqlType": "integer"
			},
			{
				"name": "created_at",
				"type": "text",
				"notNull": false,
				"pk": false,
				"default": {
					"kind": "timestamp"
				},
				"mssqlType": "varchar(34)"
			},
			{
				"name": "searchable",
				"type": "integer",
				"notNull": false,
				"pk": false,
				"default": {
					"kind": "literal",
					"value": 0
				},
				"mssqlType": "integer"
			},
			{
				"name": "translatable",
				"type": "integer",
				"notNull": true,
				"pk": false,
				"default": {
					"kind": "literal",
					"value": 1
				},
				"mssqlType": "integer"
			},
			{
				"name": "indexed",
				"type": "integer",
				"notNull": true,
				"pk": false,
				"default": {
					"kind": "literal",
					"value": 0
				},
				"mssqlType": "integer"
			}
		],
		"pk": {
			"name": "_emdash_fields_pk",
			"columns": [
				"id"
			]
		},
		"uniques": [],
		"fks": [
			{
				"name": "fields_collection_fk",
				"columns": [
					"collection_id"
				],
				"targetTable": "_emdash_collections",
				"targetColumns": [
					"id"
				],
				"onDelete": "cascade"
			}
		]
	},
	{
		"name": "_emdash_media_upload_attempts",
		"cols": [
			{
				"name": "storage_key",
				"type": "text",
				"notNull": false,
				"pk": true,
				"default": null,
				"mssqlType": "nvarchar(450)"
			},
			{
				"name": "media_id",
				"type": "text",
				"notNull": true,
				"pk": false,
				"default": null,
				"mssqlType": "nvarchar(100)"
			},
			{
				"name": "status",
				"type": "text",
				"notNull": true,
				"pk": false,
				"default": {
					"kind": "literal",
					"value": "active"
				},
				"mssqlType": "nvarchar(64)"
			},
			{
				"name": "created_at",
				"type": "text",
				"notNull": true,
				"pk": false,
				"default": {
					"kind": "timestamp"
				},
				"mssqlType": "varchar(34)"
			},
			{
				"name": "updated_at",
				"type": "text",
				"notNull": true,
				"pk": false,
				"default": {
					"kind": "timestamp"
				},
				"mssqlType": "varchar(34)"
			}
		],
		"pk": {
			"name": "_emdash_media_upload_attempts_pk",
			"columns": [
				"storage_key"
			]
		},
		"uniques": [],
		"fks": []
	},
	{
		"name": "_emdash_media_usage",
		"cols": [
			{
				"name": "id",
				"type": "text",
				"notNull": false,
				"pk": true,
				"default": null,
				"mssqlType": "nvarchar(100)"
			},
			{
				"name": "source_key",
				"type": "text",
				"notNull": true,
				"pk": false,
				"default": null,
				"mssqlType": "nvarchar(200)"
			},
			{
				"name": "generation",
				"type": "text",
				"notNull": true,
				"pk": false,
				"default": null,
				"mssqlType": "nvarchar(100)"
			},
			{
				"name": "field_slug",
				"type": "text",
				"notNull": true,
				"pk": false,
				"default": null,
				"mssqlType": "nvarchar(max)"
			},
			{
				"name": "field_path",
				"type": "text",
				"notNull": true,
				"pk": false,
				"default": null,
				"mssqlType": "nvarchar(450)"
			},
			{
				"name": "occurrence_index",
				"type": "integer",
				"notNull": true,
				"pk": false,
				"default": {
					"kind": "literal",
					"value": 0
				},
				"mssqlType": "integer"
			},
			{
				"name": "reference_type",
				"type": "text",
				"notNull": true,
				"pk": false,
				"default": null,
				"mssqlType": "nvarchar(max)"
			},
			{
				"name": "media_id",
				"type": "text",
				"notNull": false,
				"pk": false,
				"default": null,
				"mssqlType": "nvarchar(100)"
			},
			{
				"name": "provider",
				"type": "text",
				"notNull": true,
				"pk": false,
				"default": {
					"kind": "literal",
					"value": "local"
				},
				"mssqlType": "nvarchar(64)"
			},
			{
				"name": "provider_asset_id",
				"type": "text",
				"notNull": true,
				"pk": false,
				"default": null,
				"mssqlType": "nvarchar(450)"
			},
			{
				"name": "media_kind",
				"type": "text",
				"notNull": false,
				"pk": false,
				"default": null,
				"mssqlType": "nvarchar(max)"
			},
			{
				"name": "mime_type",
				"type": "text",
				"notNull": false,
				"pk": false,
				"default": null,
				"mssqlType": "nvarchar(max)"
			},
			{
				"name": "created_at",
				"type": "text",
				"notNull": false,
				"pk": false,
				"default": {
					"kind": "timestamp"
				},
				"mssqlType": "varchar(34)"
			},
			{
				"name": "cleanup_lease_token",
				"type": "text",
				"notNull": false,
				"pk": false,
				"default": null,
				"mssqlType": "nvarchar(max)"
			}
		],
		"pk": {
			"name": "_emdash_media_usage_pk",
			"columns": [
				"id"
			]
		},
		"uniques": [],
		"fks": []
	},
	{
		"name": "_emdash_media_usage_activation",
		"cols": [
			{
				"name": "task_key",
				"type": "text",
				"notNull": false,
				"pk": true,
				"default": null,
				"mssqlType": "nvarchar(200)"
			},
			{
				"name": "state",
				"type": "text",
				"notNull": true,
				"pk": false,
				"default": {
					"kind": "literal",
					"value": "expanded"
				},
				"mssqlType": "nvarchar(max)"
			},
			{
				"name": "runtime_generation",
				"type": "integer",
				"notNull": true,
				"pk": false,
				"default": {
					"kind": "literal",
					"value": 1
				},
				"mssqlType": "integer"
			},
			{
				"name": "collection_cursor",
				"type": "text",
				"notNull": false,
				"pk": false,
				"default": null,
				"mssqlType": "nvarchar(max)"
			},
			{
				"name": "drain_confirmed_at",
				"type": "text",
				"notNull": false,
				"pk": false,
				"default": null,
				"mssqlType": "varchar(34)"
			},
			{
				"name": "lease_token",
				"type": "text",
				"notNull": false,
				"pk": false,
				"default": null,
				"mssqlType": "nvarchar(max)"
			},
			{
				"name": "lease_expires_at",
				"type": "text",
				"notNull": false,
				"pk": false,
				"default": null,
				"mssqlType": "varchar(34)"
			},
			{
				"name": "attempt_count",
				"type": "integer",
				"notNull": true,
				"pk": false,
				"default": {
					"kind": "literal",
					"value": 0
				},
				"mssqlType": "integer"
			},
			{
				"name": "last_attempted_at",
				"type": "text",
				"notNull": false,
				"pk": false,
				"default": null,
				"mssqlType": "varchar(34)"
			},
			{
				"name": "last_error_code",
				"type": "text",
				"notNull": false,
				"pk": false,
				"default": null,
				"mssqlType": "nvarchar(max)"
			},
			{
				"name": "activated_at",
				"type": "text",
				"notNull": false,
				"pk": false,
				"default": null,
				"mssqlType": "varchar(34)"
			},
			{
				"name": "created_at",
				"type": "text",
				"notNull": true,
				"pk": false,
				"default": {
					"kind": "timestamp"
				},
				"mssqlType": "varchar(34)"
			},
			{
				"name": "updated_at",
				"type": "text",
				"notNull": true,
				"pk": false,
				"default": {
					"kind": "timestamp"
				},
				"mssqlType": "varchar(34)"
			},
			{
				"name": "media_usage_maintenance_turn",
				"type": "integer",
				"notNull": true,
				"pk": false,
				"default": {
					"kind": "literal",
					"value": 2
				},
				"mssqlType": "integer"
			}
		],
		"pk": {
			"name": "_emdash_media_usage_activation_pk",
			"columns": [
				"task_key"
			]
		},
		"uniques": [],
		"fks": []
	},
	{
		"name": "_emdash_media_usage_cleanup",
		"cols": [
			{
				"name": "task_key",
				"type": "text",
				"notNull": false,
				"pk": true,
				"default": null,
				"mssqlType": "nvarchar(200)"
			},
			{
				"name": "lease_token",
				"type": "text",
				"notNull": false,
				"pk": false,
				"default": null,
				"mssqlType": "nvarchar(max)"
			},
			{
				"name": "lease_expires_at",
				"type": "text",
				"notNull": false,
				"pk": false,
				"default": null,
				"mssqlType": "varchar(34)"
			},
			{
				"name": "next_eligible_at",
				"type": "text",
				"notNull": true,
				"pk": false,
				"default": null,
				"mssqlType": "varchar(34)"
			},
			{
				"name": "cursor_created_at",
				"type": "text",
				"notNull": false,
				"pk": false,
				"default": null,
				"mssqlType": "varchar(34)"
			},
			{
				"name": "cursor_id",
				"type": "text",
				"notNull": false,
				"pk": false,
				"default": null,
				"mssqlType": "nvarchar(max)"
			},
			{
				"name": "scan_before_at",
				"type": "text",
				"notNull": false,
				"pk": false,
				"default": null,
				"mssqlType": "varchar(34)"
			},
			{
				"name": "consecutive_failures",
				"type": "integer",
				"notNull": true,
				"pk": false,
				"default": {
					"kind": "literal",
					"value": 0
				},
				"mssqlType": "integer"
			},
			{
				"name": "last_started_at",
				"type": "text",
				"notNull": false,
				"pk": false,
				"default": null,
				"mssqlType": "varchar(34)"
			},
			{
				"name": "last_completed_at",
				"type": "text",
				"notNull": false,
				"pk": false,
				"default": null,
				"mssqlType": "varchar(34)"
			},
			{
				"name": "last_candidate_count",
				"type": "integer",
				"notNull": true,
				"pk": false,
				"default": {
					"kind": "literal",
					"value": 0
				},
				"mssqlType": "integer"
			},
			{
				"name": "last_deleted_orphans",
				"type": "integer",
				"notNull": true,
				"pk": false,
				"default": {
					"kind": "literal",
					"value": 0
				},
				"mssqlType": "integer"
			},
			{
				"name": "last_deleted_stale",
				"type": "integer",
				"notNull": true,
				"pk": false,
				"default": {
					"kind": "literal",
					"value": 0
				},
				"mssqlType": "integer"
			},
			{
				"name": "last_deleted_abandoned",
				"type": "integer",
				"notNull": true,
				"pk": false,
				"default": {
					"kind": "literal",
					"value": 0
				},
				"mssqlType": "integer"
			},
			{
				"name": "last_deleted_write_leases",
				"type": "integer",
				"notNull": true,
				"pk": false,
				"default": {
					"kind": "literal",
					"value": 0
				},
				"mssqlType": "integer"
			},
			{
				"name": "last_backlog_lower_bound",
				"type": "integer",
				"notNull": true,
				"pk": false,
				"default": {
					"kind": "literal",
					"value": 0
				},
				"mssqlType": "integer"
			},
			{
				"name": "last_scan_has_more",
				"type": "integer",
				"notNull": true,
				"pk": false,
				"default": {
					"kind": "literal",
					"value": 0
				},
				"mssqlType": "integer"
			},
			{
				"name": "last_duration_ms",
				"type": "integer",
				"notNull": true,
				"pk": false,
				"default": {
					"kind": "literal",
					"value": 0
				},
				"mssqlType": "integer"
			},
			{
				"name": "last_error_code",
				"type": "text",
				"notNull": false,
				"pk": false,
				"default": null,
				"mssqlType": "nvarchar(max)"
			},
			{
				"name": "updated_at",
				"type": "text",
				"notNull": true,
				"pk": false,
				"default": {
					"kind": "timestamp"
				},
				"mssqlType": "varchar(34)"
			}
		],
		"pk": {
			"name": "_emdash_media_usage_cleanup_pk",
			"columns": [
				"task_key"
			]
		},
		"uniques": [],
		"fks": []
	},
	{
		"name": "_emdash_media_usage_cleanup_fence",
		"cols": [
			{
				"name": "task_key",
				"type": "text",
				"notNull": false,
				"pk": true,
				"default": null,
				"mssqlType": "nvarchar(200)"
			},
			{
				"name": "generation_floor",
				"type": "text",
				"notNull": true,
				"pk": false,
				"default": null,
				"mssqlType": "nvarchar(max)"
			},
			{
				"name": "updated_at",
				"type": "text",
				"notNull": true,
				"pk": false,
				"default": {
					"kind": "timestamp"
				},
				"mssqlType": "varchar(34)"
			}
		],
		"pk": {
			"name": "_emdash_media_usage_cleanup_fence_pk",
			"columns": [
				"task_key"
			]
		},
		"uniques": [],
		"fks": []
	},
	{
		"name": "_emdash_media_usage_collection_deletions",
		"cols": [
			{
				"name": "collection_id",
				"type": "text",
				"notNull": true,
				"pk": true,
				"default": null,
				"mssqlType": "nvarchar(100)"
			},
			{
				"name": "collection_slug",
				"type": "text",
				"notNull": true,
				"pk": false,
				"default": null,
				"mssqlType": "nvarchar(100)"
			},
			{
				"name": "force_delete",
				"type": "integer",
				"notNull": true,
				"pk": false,
				"default": null,
				"mssqlType": "integer"
			},
			{
				"name": "state",
				"type": "text",
				"notNull": true,
				"pk": false,
				"default": {
					"kind": "literal",
					"value": "pending"
				},
				"mssqlType": "nvarchar(64)"
			},
			{
				"name": "phase",
				"type": "text",
				"notNull": true,
				"pk": false,
				"default": {
					"kind": "literal",
					"value": "fence"
				},
				"mssqlType": "nvarchar(max)"
			},
			{
				"name": "work_cursor",
				"type": "text",
				"notNull": false,
				"pk": false,
				"default": null,
				"mssqlType": "nvarchar(max)"
			},
			{
				"name": "source_key",
				"type": "text",
				"notNull": false,
				"pk": false,
				"default": null,
				"mssqlType": "nvarchar(max)"
			},
			{
				"name": "occurrence_cursor",
				"type": "text",
				"notNull": false,
				"pk": false,
				"default": null,
				"mssqlType": "nvarchar(max)"
			},
			{
				"name": "attempt_count",
				"type": "integer",
				"notNull": true,
				"pk": false,
				"default": {
					"kind": "literal",
					"value": 0
				},
				"mssqlType": "integer"
			},
			{
				"name": "next_attempt_at",
				"type": "text",
				"notNull": true,
				"pk": false,
				"default": null,
				"mssqlType": "varchar(34)"
			},
			{
				"name": "lease_token",
				"type": "text",
				"notNull": false,
				"pk": false,
				"default": null,
				"mssqlType": "nvarchar(max)"
			},
			{
				"name": "lease_expires_at",
				"type": "text",
				"notNull": false,
				"pk": false,
				"default": null,
				"mssqlType": "varchar(34)"
			},
			{
				"name": "last_error_code",
				"type": "text",
				"notNull": false,
				"pk": false,
				"default": null,
				"mssqlType": "nvarchar(max)"
			},
			{
				"name": "created_at",
				"type": "text",
				"notNull": true,
				"pk": false,
				"default": {
					"kind": "timestamp"
				},
				"mssqlType": "varchar(34)"
			},
			{
				"name": "updated_at",
				"type": "text",
				"notNull": true,
				"pk": false,
				"default": {
					"kind": "timestamp"
				},
				"mssqlType": "varchar(34)"
			}
		],
		"pk": {
			"name": "_emdash_media_usage_collection_deletions_pk",
			"columns": [
				"collection_id"
			]
		},
		"uniques": [
			{
				"name": "_emdash_media_usage_collection_deletions_collection_slug_unique",
				"columns": [
					"collection_slug"
				]
			}
		],
		"fks": []
	},
	{
		"name": "_emdash_media_usage_generation_writes",
		"cols": [
			{
				"name": "source_key",
				"type": "text",
				"notNull": true,
				"pk": false,
				"default": null,
				"mssqlType": "nvarchar(200)"
			},
			{
				"name": "generation",
				"type": "text",
				"notNull": true,
				"pk": false,
				"default": null,
				"mssqlType": "nvarchar(100)"
			},
			{
				"name": "lease_token",
				"type": "text",
				"notNull": false,
				"pk": true,
				"default": null,
				"mssqlType": "nvarchar(200)"
			},
			{
				"name": "expires_at",
				"type": "text",
				"notNull": true,
				"pk": false,
				"default": null,
				"mssqlType": "varchar(34)"
			},
			{
				"name": "created_at",
				"type": "text",
				"notNull": true,
				"pk": false,
				"default": {
					"kind": "timestamp"
				},
				"mssqlType": "varchar(34)"
			}
		],
		"pk": {
			"name": "_emdash_media_usage_generation_writes_pk",
			"columns": [
				"lease_token"
			]
		},
		"uniques": [
			{
				"name": "_emdash_media_usage_generation_writes_source_generation",
				"columns": [
					"source_key",
					"generation"
				]
			}
		],
		"fks": []
	},
	{
		"name": "_emdash_media_usage_index_status",
		"cols": [
			{
				"name": "adapter_id",
				"type": "text",
				"notNull": true,
				"pk": true,
				"default": null,
				"mssqlType": "nvarchar(100)"
			},
			{
				"name": "scope_type",
				"type": "text",
				"notNull": true,
				"pk": true,
				"default": null,
				"mssqlType": "nvarchar(64)"
			},
			{
				"name": "scope_key",
				"type": "text",
				"notNull": true,
				"pk": true,
				"default": null,
				"mssqlType": "nvarchar(200)"
			},
			{
				"name": "status",
				"type": "text",
				"notNull": true,
				"pk": false,
				"default": null,
				"mssqlType": "nvarchar(64)"
			},
			{
				"name": "schema_version",
				"type": "integer",
				"notNull": true,
				"pk": false,
				"default": {
					"kind": "literal",
					"value": 1
				},
				"mssqlType": "integer"
			},
			{
				"name": "started_at",
				"type": "text",
				"notNull": false,
				"pk": false,
				"default": null,
				"mssqlType": "varchar(34)"
			},
			{
				"name": "completed_at",
				"type": "text",
				"notNull": false,
				"pk": false,
				"default": null,
				"mssqlType": "varchar(34)"
			},
			{
				"name": "cursor",
				"type": "text",
				"notNull": false,
				"pk": false,
				"default": null,
				"mssqlType": "nvarchar(max)"
			},
			{
				"name": "indexed_source_count",
				"type": "integer",
				"notNull": true,
				"pk": false,
				"default": {
					"kind": "literal",
					"value": 0
				},
				"mssqlType": "integer"
			},
			{
				"name": "failed_source_count",
				"type": "integer",
				"notNull": true,
				"pk": false,
				"default": {
					"kind": "literal",
					"value": 0
				},
				"mssqlType": "integer"
			},
			{
				"name": "last_error_code",
				"type": "text",
				"notNull": false,
				"pk": false,
				"default": null,
				"mssqlType": "nvarchar(max)"
			},
			{
				"name": "updated_at",
				"type": "text",
				"notNull": true,
				"pk": false,
				"default": {
					"kind": "timestamp"
				},
				"mssqlType": "varchar(34)"
			},
			{
				"name": "collection_id",
				"type": "text",
				"notNull": false,
				"pk": false,
				"default": null,
				"mssqlType": "nvarchar(100)"
			},
			{
				"name": "change_epoch",
				"type": "bigint",
				"notNull": true,
				"pk": false,
				"default": {
					"kind": "literal",
					"value": 0
				},
				"mssqlType": "nvarchar(max)"
			},
			{
				"name": "reconciliation_required",
				"type": "integer",
				"notNull": true,
				"pk": false,
				"default": {
					"kind": "literal",
					"value": 0
				},
				"mssqlType": "integer"
			},
			{
				"name": "last_incremental_success_at",
				"type": "text",
				"notNull": false,
				"pk": false,
				"default": null,
				"mssqlType": "varchar(34)"
			},
			{
				"name": "capture_state",
				"type": "text",
				"notNull": false,
				"pk": false,
				"default": null,
				"mssqlType": "nvarchar(64)"
			}
		],
		"pk": {
			"name": "_emdash_media_usage_index_status_pk",
			"columns": [
				"adapter_id",
				"scope_type",
				"scope_key"
			]
		},
		"uniques": [],
		"fks": []
	},
	{
		"name": "_emdash_media_usage_reconciliations",
		"cols": [
			{
				"name": "collection_id",
				"type": "text",
				"notNull": true,
				"pk": true,
				"default": null,
				"mssqlType": "nvarchar(100)"
			},
			{
				"name": "collection_slug",
				"type": "text",
				"notNull": true,
				"pk": false,
				"default": null,
				"mssqlType": "nvarchar(max)"
			},
			{
				"name": "run_token",
				"type": "text",
				"notNull": true,
				"pk": false,
				"default": null,
				"mssqlType": "nvarchar(max)"
			},
			{
				"name": "target_epoch",
				"type": "bigint",
				"notNull": false,
				"pk": false,
				"default": null,
				"mssqlType": "nvarchar(max)"
			},
			{
				"name": "field_fingerprint",
				"type": "text",
				"notNull": false,
				"pk": false,
				"default": null,
				"mssqlType": "nvarchar(max)"
			},
			{
				"name": "state",
				"type": "text",
				"notNull": true,
				"pk": false,
				"default": {
					"kind": "literal",
					"value": "pending"
				},
				"mssqlType": "nvarchar(64)"
			},
			{
				"name": "phase",
				"type": "text",
				"notNull": true,
				"pk": false,
				"default": {
					"kind": "literal",
					"value": "scan"
				},
				"mssqlType": "nvarchar(max)"
			},
			{
				"name": "scan_cursor",
				"type": "text",
				"notNull": false,
				"pk": false,
				"default": null,
				"mssqlType": "nvarchar(max)"
			},
			{
				"name": "scan_upper_id",
				"type": "text",
				"notNull": false,
				"pk": false,
				"default": null,
				"mssqlType": "nvarchar(max)"
			},
			{
				"name": "source_cursor",
				"type": "text",
				"notNull": false,
				"pk": false,
				"default": null,
				"mssqlType": "nvarchar(max)"
			},
			{
				"name": "source_upper_key",
				"type": "text",
				"notNull": false,
				"pk": false,
				"default": null,
				"mssqlType": "nvarchar(max)"
			},
			{
				"name": "attempt_count",
				"type": "integer",
				"notNull": true,
				"pk": false,
				"default": {
					"kind": "literal",
					"value": 0
				},
				"mssqlType": "integer"
			},
			{
				"name": "next_attempt_at",
				"type": "text",
				"notNull": true,
				"pk": false,
				"default": null,
				"mssqlType": "varchar(34)"
			},
			{
				"name": "lease_token",
				"type": "text",
				"notNull": false,
				"pk": false,
				"default": null,
				"mssqlType": "nvarchar(max)"
			},
			{
				"name": "lease_expires_at",
				"type": "text",
				"notNull": false,
				"pk": false,
				"default": null,
				"mssqlType": "varchar(34)"
			},
			{
				"name": "last_error_code",
				"type": "text",
				"notNull": false,
				"pk": false,
				"default": null,
				"mssqlType": "nvarchar(max)"
			},
			{
				"name": "created_at",
				"type": "text",
				"notNull": true,
				"pk": false,
				"default": {
					"kind": "timestamp"
				},
				"mssqlType": "varchar(34)"
			},
			{
				"name": "updated_at",
				"type": "text",
				"notNull": true,
				"pk": false,
				"default": {
					"kind": "timestamp"
				},
				"mssqlType": "varchar(34)"
			}
		],
		"pk": {
			"name": "_emdash_media_usage_reconciliations_pk",
			"columns": [
				"collection_id"
			]
		},
		"uniques": [],
		"fks": []
	},
	{
		"name": "_emdash_media_usage_sources",
		"cols": [
			{
				"name": "source_key",
				"type": "text",
				"notNull": false,
				"pk": true,
				"default": null,
				"mssqlType": "nvarchar(200)"
			},
			{
				"name": "source_type",
				"type": "text",
				"notNull": true,
				"pk": false,
				"default": null,
				"mssqlType": "nvarchar(100)"
			},
			{
				"name": "collection_slug",
				"type": "text",
				"notNull": false,
				"pk": false,
				"default": null,
				"mssqlType": "nvarchar(100)"
			},
			{
				"name": "content_id",
				"type": "text",
				"notNull": false,
				"pk": false,
				"default": null,
				"mssqlType": "nvarchar(100)"
			},
			{
				"name": "source_variant",
				"type": "text",
				"notNull": true,
				"pk": false,
				"default": null,
				"mssqlType": "nvarchar(100)"
			},
			{
				"name": "locale",
				"type": "text",
				"notNull": false,
				"pk": false,
				"default": null,
				"mssqlType": "nvarchar(16)"
			},
			{
				"name": "translation_group",
				"type": "text",
				"notNull": false,
				"pk": false,
				"default": null,
				"mssqlType": "nvarchar(100)"
			},
			{
				"name": "content_slug",
				"type": "text",
				"notNull": false,
				"pk": false,
				"default": null,
				"mssqlType": "nvarchar(max)"
			},
			{
				"name": "content_title",
				"type": "text",
				"notNull": false,
				"pk": false,
				"default": null,
				"mssqlType": "nvarchar(max)"
			},
			{
				"name": "content_status",
				"type": "text",
				"notNull": false,
				"pk": false,
				"default": null,
				"mssqlType": "nvarchar(max)"
			},
			{
				"name": "content_scheduled_at",
				"type": "text",
				"notNull": false,
				"pk": false,
				"default": null,
				"mssqlType": "varchar(34)"
			},
			{
				"name": "content_deleted_at",
				"type": "text",
				"notNull": false,
				"pk": false,
				"default": null,
				"mssqlType": "varchar(34)"
			},
			{
				"name": "revision_id",
				"type": "text",
				"notNull": false,
				"pk": false,
				"default": null,
				"mssqlType": "nvarchar(max)"
			},
			{
				"name": "current_generation",
				"type": "text",
				"notNull": true,
				"pk": false,
				"default": null,
				"mssqlType": "nvarchar(max)"
			},
			{
				"name": "schema_version",
				"type": "integer",
				"notNull": true,
				"pk": false,
				"default": {
					"kind": "literal",
					"value": 1
				},
				"mssqlType": "integer"
			},
			{
				"name": "indexed_at",
				"type": "text",
				"notNull": true,
				"pk": false,
				"default": {
					"kind": "timestamp"
				},
				"mssqlType": "varchar(34)"
			},
			{
				"name": "created_at",
				"type": "text",
				"notNull": false,
				"pk": false,
				"default": {
					"kind": "timestamp"
				},
				"mssqlType": "varchar(34)"
			},
			{
				"name": "updated_at",
				"type": "text",
				"notNull": false,
				"pk": false,
				"default": {
					"kind": "timestamp"
				},
				"mssqlType": "varchar(34)"
			},
			{
				"name": "source_updated_at",
				"type": "text",
				"notNull": false,
				"pk": false,
				"default": null,
				"mssqlType": "varchar(34)"
			},
			{
				"name": "source_version",
				"type": "integer",
				"notNull": false,
				"pk": false,
				"default": null,
				"mssqlType": "integer"
			},
			{
				"name": "source_fingerprint",
				"type": "text",
				"notNull": false,
				"pk": false,
				"default": null,
				"mssqlType": "nvarchar(100)"
			},
			{
				"name": "source_completeness",
				"type": "text",
				"notNull": true,
				"pk": false,
				"default": {
					"kind": "literal",
					"value": "unknown"
				},
				"mssqlType": "nvarchar(450)"
			},
			{
				"name": "last_attempted_at",
				"type": "text",
				"notNull": false,
				"pk": false,
				"default": null,
				"mssqlType": "varchar(34)"
			},
			{
				"name": "last_error_code",
				"type": "text",
				"notNull": false,
				"pk": false,
				"default": null,
				"mssqlType": "nvarchar(max)"
			},
			{
				"name": "collection_id",
				"type": "text",
				"notNull": false,
				"pk": false,
				"default": null,
				"mssqlType": "nvarchar(100)"
			},
			{
				"name": "identity_version",
				"type": "integer",
				"notNull": false,
				"pk": false,
				"default": null,
				"mssqlType": "integer"
			}
		],
		"pk": {
			"name": "_emdash_media_usage_sources_pk",
			"columns": [
				"source_key"
			]
		},
		"uniques": [],
		"fks": []
	},
	{
		"name": "_emdash_media_usage_work",
		"cols": [
			{
				"name": "collection_id",
				"type": "text",
				"notNull": true,
				"pk": true,
				"default": null,
				"mssqlType": "nvarchar(100)"
			},
			{
				"name": "collection_slug",
				"type": "text",
				"notNull": true,
				"pk": false,
				"default": null,
				"mssqlType": "nvarchar(max)"
			},
			{
				"name": "content_id",
				"type": "text",
				"notNull": true,
				"pk": true,
				"default": null,
				"mssqlType": "nvarchar(100)"
			},
			{
				"name": "change_epoch",
				"type": "bigint",
				"notNull": true,
				"pk": false,
				"default": null,
				"mssqlType": "nvarchar(max)"
			},
			{
				"name": "work_version",
				"type": "bigint",
				"notNull": true,
				"pk": false,
				"default": {
					"kind": "literal",
					"value": 1
				},
				"mssqlType": "nvarchar(max)"
			},
			{
				"name": "state",
				"type": "text",
				"notNull": true,
				"pk": false,
				"default": {
					"kind": "literal",
					"value": "pending"
				},
				"mssqlType": "nvarchar(64)"
			},
			{
				"name": "attempt_count",
				"type": "integer",
				"notNull": true,
				"pk": false,
				"default": {
					"kind": "literal",
					"value": 0
				},
				"mssqlType": "integer"
			},
			{
				"name": "next_attempt_at",
				"type": "text",
				"notNull": true,
				"pk": false,
				"default": null,
				"mssqlType": "varchar(34)"
			},
			{
				"name": "lease_token",
				"type": "text",
				"notNull": false,
				"pk": false,
				"default": null,
				"mssqlType": "nvarchar(max)"
			},
			{
				"name": "lease_expires_at",
				"type": "text",
				"notNull": false,
				"pk": false,
				"default": null,
				"mssqlType": "varchar(34)"
			},
			{
				"name": "last_attempted_at",
				"type": "text",
				"notNull": false,
				"pk": false,
				"default": null,
				"mssqlType": "varchar(34)"
			},
			{
				"name": "last_error_code",
				"type": "text",
				"notNull": false,
				"pk": false,
				"default": null,
				"mssqlType": "nvarchar(max)"
			},
			{
				"name": "created_at",
				"type": "text",
				"notNull": true,
				"pk": false,
				"default": {
					"kind": "timestamp"
				},
				"mssqlType": "varchar(34)"
			},
			{
				"name": "updated_at",
				"type": "text",
				"notNull": true,
				"pk": false,
				"default": {
					"kind": "timestamp"
				},
				"mssqlType": "varchar(34)"
			}
		],
		"pk": {
			"name": "_emdash_media_usage_work_pk",
			"columns": [
				"collection_id",
				"content_id"
			]
		},
		"uniques": [],
		"fks": []
	},
	{
		"name": "_emdash_menu_items",
		"cols": [
			{
				"name": "id",
				"type": "text",
				"notNull": false,
				"pk": true,
				"default": null,
				"mssqlType": "nvarchar(100)"
			},
			{
				"name": "menu_id",
				"type": "text",
				"notNull": true,
				"pk": false,
				"default": null,
				"mssqlType": "nvarchar(100)"
			},
			{
				"name": "parent_id",
				"type": "text",
				"notNull": false,
				"pk": false,
				"default": null,
				"mssqlType": "nvarchar(100)"
			},
			{
				"name": "sort_order",
				"type": "integer",
				"notNull": true,
				"pk": false,
				"default": {
					"kind": "literal",
					"value": 0
				},
				"mssqlType": "integer"
			},
			{
				"name": "type",
				"type": "text",
				"notNull": true,
				"pk": false,
				"default": null,
				"mssqlType": "nvarchar(max)"
			},
			{
				"name": "reference_collection",
				"type": "text",
				"notNull": false,
				"pk": false,
				"default": null,
				"mssqlType": "nvarchar(max)"
			},
			{
				"name": "reference_id",
				"type": "text",
				"notNull": false,
				"pk": false,
				"default": null,
				"mssqlType": "nvarchar(max)"
			},
			{
				"name": "custom_url",
				"type": "text",
				"notNull": false,
				"pk": false,
				"default": null,
				"mssqlType": "nvarchar(max)"
			},
			{
				"name": "label",
				"type": "text",
				"notNull": true,
				"pk": false,
				"default": null,
				"mssqlType": "nvarchar(max)"
			},
			{
				"name": "title_attr",
				"type": "text",
				"notNull": false,
				"pk": false,
				"default": null,
				"mssqlType": "nvarchar(max)"
			},
			{
				"name": "target",
				"type": "text",
				"notNull": false,
				"pk": false,
				"default": null,
				"mssqlType": "nvarchar(max)"
			},
			{
				"name": "css_classes",
				"type": "text",
				"notNull": false,
				"pk": false,
				"default": null,
				"mssqlType": "nvarchar(max)"
			},
			{
				"name": "created_at",
				"type": "text",
				"notNull": false,
				"pk": false,
				"default": {
					"kind": "timestamp"
				},
				"mssqlType": "varchar(34)"
			},
			{
				"name": "locale",
				"type": "text",
				"notNull": true,
				"pk": false,
				"default": {
					"kind": "literal",
					"value": "en"
				},
				"mssqlType": "nvarchar(16)"
			},
			{
				"name": "translation_group",
				"type": "text",
				"notNull": false,
				"pk": false,
				"default": null,
				"mssqlType": "nvarchar(100)"
			}
		],
		"pk": {
			"name": "_emdash_menu_items_pk",
			"columns": [
				"id"
			]
		},
		"uniques": [],
		"fks": []
	},
	{
		"name": "_emdash_menus",
		"cols": [
			{
				"name": "id",
				"type": "text",
				"notNull": false,
				"pk": true,
				"default": null,
				"mssqlType": "nvarchar(100)"
			},
			{
				"name": "name",
				"type": "text",
				"notNull": true,
				"pk": false,
				"default": null,
				"mssqlType": "nvarchar(200)"
			},
			{
				"name": "label",
				"type": "text",
				"notNull": true,
				"pk": false,
				"default": null,
				"mssqlType": "nvarchar(max)"
			},
			{
				"name": "created_at",
				"type": "text",
				"notNull": false,
				"pk": false,
				"default": {
					"kind": "timestamp"
				},
				"mssqlType": "varchar(34)"
			},
			{
				"name": "updated_at",
				"type": "text",
				"notNull": false,
				"pk": false,
				"default": {
					"kind": "timestamp"
				},
				"mssqlType": "varchar(34)"
			},
			{
				"name": "locale",
				"type": "text",
				"notNull": true,
				"pk": false,
				"default": {
					"kind": "literal",
					"value": "en"
				},
				"mssqlType": "nvarchar(16)"
			},
			{
				"name": "translation_group",
				"type": "text",
				"notNull": false,
				"pk": false,
				"default": null,
				"mssqlType": "nvarchar(100)"
			}
		],
		"pk": {
			"name": "_emdash_menus_pk",
			"columns": [
				"id"
			]
		},
		"uniques": [
			{
				"name": "_emdash_menus_name_locale_unique",
				"columns": [
					"name",
					"locale"
				]
			}
		],
		"fks": []
	},
	{
		"name": "_emdash_oauth_clients",
		"cols": [
			{
				"name": "id",
				"type": "text",
				"notNull": false,
				"pk": true,
				"default": null,
				"mssqlType": "nvarchar(100)"
			},
			{
				"name": "name",
				"type": "text",
				"notNull": true,
				"pk": false,
				"default": null,
				"mssqlType": "nvarchar(max)"
			},
			{
				"name": "redirect_uris",
				"type": "text",
				"notNull": true,
				"pk": false,
				"default": null,
				"mssqlType": "nvarchar(max)"
			},
			{
				"name": "scopes",
				"type": "text",
				"notNull": false,
				"pk": false,
				"default": null,
				"mssqlType": "nvarchar(max)"
			},
			{
				"name": "created_at",
				"type": "text",
				"notNull": false,
				"pk": false,
				"default": {
					"kind": "timestamp"
				},
				"mssqlType": "varchar(34)"
			},
			{
				"name": "updated_at",
				"type": "text",
				"notNull": false,
				"pk": false,
				"default": {
					"kind": "timestamp"
				},
				"mssqlType": "varchar(34)"
			}
		],
		"pk": {
			"name": "_emdash_oauth_clients_pk",
			"columns": [
				"id"
			]
		},
		"uniques": [],
		"fks": []
	},
	{
		"name": "_emdash_oauth_tokens",
		"cols": [
			{
				"name": "token_hash",
				"type": "text",
				"notNull": false,
				"pk": true,
				"default": null,
				"mssqlType": "nvarchar(100)"
			},
			{
				"name": "token_type",
				"type": "text",
				"notNull": true,
				"pk": false,
				"default": null,
				"mssqlType": "nvarchar(max)"
			},
			{
				"name": "user_id",
				"type": "text",
				"notNull": true,
				"pk": false,
				"default": null,
				"mssqlType": "nvarchar(100)"
			},
			{
				"name": "scopes",
				"type": "text",
				"notNull": true,
				"pk": false,
				"default": null,
				"mssqlType": "nvarchar(max)"
			},
			{
				"name": "client_type",
				"type": "text",
				"notNull": true,
				"pk": false,
				"default": {
					"kind": "literal",
					"value": "cli"
				},
				"mssqlType": "nvarchar(max)"
			},
			{
				"name": "expires_at",
				"type": "text",
				"notNull": true,
				"pk": false,
				"default": null,
				"mssqlType": "varchar(34)"
			},
			{
				"name": "refresh_token_hash",
				"type": "text",
				"notNull": false,
				"pk": false,
				"default": null,
				"mssqlType": "nvarchar(max)"
			},
			{
				"name": "created_at",
				"type": "text",
				"notNull": false,
				"pk": false,
				"default": {
					"kind": "timestamp"
				},
				"mssqlType": "varchar(34)"
			},
			{
				"name": "client_id",
				"type": "text",
				"notNull": false,
				"pk": false,
				"default": null,
				"mssqlType": "nvarchar(max)"
			}
		],
		"pk": {
			"name": "_emdash_oauth_tokens_pk",
			"columns": [
				"token_hash"
			]
		},
		"uniques": [],
		"fks": [
			{
				"name": "oauth_tokens_user_fk",
				"columns": [
					"user_id"
				],
				"targetTable": "users",
				"targetColumns": [
					"id"
				],
				"onDelete": "cascade"
			}
		]
	},
	{
		"name": "_emdash_rate_limits",
		"cols": [
			{
				"name": "key",
				"type": "text",
				"notNull": true,
				"pk": true,
				"default": null,
				"mssqlType": "nvarchar(200)"
			},
			{
				"name": "window",
				"type": "text",
				"notNull": true,
				"pk": true,
				"default": null,
				"mssqlType": "nvarchar(64)"
			},
			{
				"name": "count",
				"type": "integer",
				"notNull": true,
				"pk": false,
				"default": {
					"kind": "literal",
					"value": 1
				},
				"mssqlType": "integer"
			}
		],
		"pk": {
			"name": "pk_rate_limits",
			"columns": [
				"key",
				"window"
			]
		},
		"uniques": [],
		"fks": []
	},
	{
		"name": "_emdash_redirect_artifacts",
		"cols": [
			{
				"name": "digest",
				"type": "text",
				"notNull": false,
				"pk": true,
				"default": null,
				"mssqlType": "nvarchar(100)"
			},
			{
				"name": "kind",
				"type": "text",
				"notNull": true,
				"pk": false,
				"default": null,
				"mssqlType": "nvarchar(max)"
			},
			{
				"name": "payload",
				"type": "text",
				"notNull": true,
				"pk": false,
				"default": null,
				"mssqlType": "nvarchar(max)"
			}
		],
		"pk": {
			"name": "_emdash_redirect_artifacts_pk",
			"columns": [
				"digest"
			]
		},
		"uniques": [],
		"fks": []
	},
	{
		"name": "_emdash_redirect_generation_artifacts",
		"cols": [
			{
				"name": "generation",
				"type": "text",
				"notNull": true,
				"pk": true,
				"default": null,
				"mssqlType": "nvarchar(100)"
			},
			{
				"name": "position",
				"type": "integer",
				"notNull": true,
				"pk": true,
				"default": null,
				"mssqlType": "integer"
			},
			{
				"name": "digest",
				"type": "text",
				"notNull": true,
				"pk": false,
				"default": null,
				"mssqlType": "nvarchar(100)"
			}
		],
		"pk": {
			"name": "pk_emdash_redirect_generation_artifacts",
			"columns": [
				"generation",
				"position"
			]
		},
		"uniques": [],
		"fks": []
	},
	{
		"name": "_emdash_redirect_state",
		"cols": [
			{
				"name": "id",
				"type": "integer",
				"notNull": false,
				"pk": true,
				"default": null,
				"mssqlType": "integer"
			},
			{
				"name": "revision",
				"type": "integer",
				"notNull": true,
				"pk": false,
				"default": {
					"kind": "literal",
					"value": 0
				},
				"mssqlType": "integer"
			},
			{
				"name": "generation",
				"type": "text",
				"notNull": false,
				"pk": false,
				"default": null,
				"mssqlType": "nvarchar(max)"
			},
			{
				"name": "generation_revision",
				"type": "integer",
				"notNull": true,
				"pk": false,
				"default": {
					"kind": "literal",
					"value": -1
				},
				"mssqlType": "integer"
			},
			{
				"name": "repair_expires_at",
				"type": "integer",
				"notNull": true,
				"pk": false,
				"default": {
					"kind": "literal",
					"value": 0
				},
				"mssqlType": "bigint"
			}
		],
		"pk": {
			"name": "_emdash_redirect_state_pk",
			"columns": [
				"id"
			]
		},
		"uniques": [],
		"fks": []
	},
	{
		"name": "_emdash_redirect_write_lock",
		"cols": [
			{
				"name": "id",
				"type": "integer",
				"notNull": false,
				"pk": true,
				"default": null,
				"mssqlType": "integer"
			},
			{
				"name": "token",
				"type": "text",
				"notNull": true,
				"pk": false,
				"default": null,
				"mssqlType": "nvarchar(max)"
			},
			{
				"name": "expires_at",
				"type": "integer",
				"notNull": true,
				"pk": false,
				"default": null,
				"mssqlType": "bigint"
			},
			{
				"name": "generation",
				"type": "integer",
				"notNull": true,
				"pk": false,
				"default": null,
				"mssqlType": "integer"
			}
		],
		"pk": {
			"name": "_emdash_redirect_write_lock_pk",
			"columns": [
				"id"
			]
		},
		"uniques": [],
		"fks": []
	},
	{
		"name": "_emdash_redirects",
		"cols": [
			{
				"name": "id",
				"type": "text",
				"notNull": false,
				"pk": true,
				"default": null,
				"mssqlType": "nvarchar(100)"
			},
			{
				"name": "source",
				"type": "text",
				"notNull": true,
				"pk": false,
				"default": null,
				"mssqlType": "nvarchar(380)"
			},
			{
				"name": "destination",
				"type": "text",
				"notNull": true,
				"pk": false,
				"default": null,
				"mssqlType": "nvarchar(max)"
			},
			{
				"name": "type",
				"type": "integer",
				"notNull": true,
				"pk": false,
				"default": {
					"kind": "literal",
					"value": 301
				},
				"mssqlType": "integer"
			},
			{
				"name": "is_pattern",
				"type": "integer",
				"notNull": true,
				"pk": false,
				"default": {
					"kind": "literal",
					"value": 0
				},
				"mssqlType": "integer"
			},
			{
				"name": "enabled",
				"type": "integer",
				"notNull": true,
				"pk": false,
				"default": {
					"kind": "literal",
					"value": 1
				},
				"mssqlType": "integer"
			},
			{
				"name": "hits",
				"type": "integer",
				"notNull": true,
				"pk": false,
				"default": {
					"kind": "literal",
					"value": 0
				},
				"mssqlType": "integer"
			},
			{
				"name": "last_hit_at",
				"type": "text",
				"notNull": false,
				"pk": false,
				"default": null,
				"mssqlType": "varchar(34)"
			},
			{
				"name": "group_name",
				"type": "text",
				"notNull": false,
				"pk": false,
				"default": null,
				"mssqlType": "nvarchar(200)"
			},
			{
				"name": "auto",
				"type": "integer",
				"notNull": true,
				"pk": false,
				"default": {
					"kind": "literal",
					"value": 0
				},
				"mssqlType": "integer"
			},
			{
				"name": "created_at",
				"type": "text",
				"notNull": false,
				"pk": false,
				"default": {
					"kind": "timestamp"
				},
				"mssqlType": "varchar(34)"
			},
			{
				"name": "updated_at",
				"type": "text",
				"notNull": false,
				"pk": false,
				"default": {
					"kind": "timestamp"
				},
				"mssqlType": "varchar(34)"
			},
			{
				"name": "config_revision",
				"type": "text",
				"notNull": true,
				"pk": false,
				"default": {
					"kind": "literal",
					"value": "0"
				},
				"mssqlType": "nvarchar(max)"
			},
			{
				"name": "source_guard",
				"type": "integer",
				"notNull": true,
				"pk": false,
				"default": {
					"kind": "literal",
					"value": 0
				},
				"mssqlType": "integer"
			},
			{
				"name": "write_generation",
				"type": "integer",
				"notNull": true,
				"pk": false,
				"default": {
					"kind": "literal",
					"value": 0
				},
				"mssqlType": "integer"
			}
		],
		"pk": {
			"name": "_emdash_redirects_pk",
			"columns": [
				"id"
			]
		},
		"uniques": [],
		"fks": []
	},
	{
		"name": "_emdash_relations",
		"cols": [
			{
				"name": "id",
				"type": "text",
				"notNull": false,
				"pk": true,
				"default": null,
				"mssqlType": "nvarchar(100)"
			},
			{
				"name": "slug",
				"type": "text",
				"notNull": true,
				"pk": false,
				"default": null,
				"mssqlType": "nvarchar(100)"
			},
			{
				"name": "parent_collection",
				"type": "text",
				"notNull": true,
				"pk": false,
				"default": null,
				"mssqlType": "nvarchar(100)"
			},
			{
				"name": "child_collection",
				"type": "text",
				"notNull": true,
				"pk": false,
				"default": null,
				"mssqlType": "nvarchar(100)"
			},
			{
				"name": "parent_label",
				"type": "text",
				"notNull": true,
				"pk": false,
				"default": null,
				"mssqlType": "nvarchar(max)"
			},
			{
				"name": "child_label",
				"type": "text",
				"notNull": true,
				"pk": false,
				"default": null,
				"mssqlType": "nvarchar(max)"
			},
			{
				"name": "parent_label_singular",
				"type": "text",
				"notNull": false,
				"pk": false,
				"default": null,
				"mssqlType": "nvarchar(max)"
			},
			{
				"name": "child_label_singular",
				"type": "text",
				"notNull": false,
				"pk": false,
				"default": null,
				"mssqlType": "nvarchar(max)"
			},
			{
				"name": "max_children_per_parent",
				"type": "integer",
				"notNull": false,
				"pk": false,
				"default": null,
				"mssqlType": "integer"
			},
			{
				"name": "max_parents_per_child",
				"type": "integer",
				"notNull": false,
				"pk": false,
				"default": null,
				"mssqlType": "integer"
			},
			{
				"name": "created_at",
				"type": "text",
				"notNull": false,
				"pk": false,
				"default": {
					"kind": "timestamp"
				},
				"mssqlType": "varchar(34)"
			},
			{
				"name": "updated_at",
				"type": "text",
				"notNull": false,
				"pk": false,
				"default": {
					"kind": "timestamp"
				},
				"mssqlType": "varchar(34)"
			}
		],
		"pk": {
			"name": "_emdash_relations_pk",
			"columns": [
				"id"
			]
		},
		"uniques": [
			{
				"name": "_emdash_relations_slug_unique",
				"columns": [
					"slug"
				]
			}
		],
		"fks": []
	},
	{
		"name": "_emdash_revision_prune_queue",
		"cols": [
			{
				"name": "collection",
				"type": "text",
				"notNull": true,
				"pk": true,
				"default": null,
				"mssqlType": "nvarchar(100)"
			},
			{
				"name": "entry_id",
				"type": "text",
				"notNull": true,
				"pk": true,
				"default": null,
				"mssqlType": "nvarchar(100)"
			},
			{
				"name": "revision_id",
				"type": "text",
				"notNull": true,
				"pk": false,
				"default": null,
				"mssqlType": "nvarchar(100)"
			}
		],
		"pk": {
			"name": "revision_prune_queue_pk",
			"columns": [
				"collection",
				"entry_id"
			]
		},
		"uniques": [],
		"fks": []
	},
	{
		"name": "_emdash_room_updates",
		"cols": [
			{
				"name": "room_id",
				"type": "text",
				"notNull": true,
				"pk": true,
				"default": null,
				"mssqlType": "nvarchar(100)"
			},
			{
				"name": "seq",
				"type": "integer",
				"notNull": true,
				"pk": true,
				"default": null,
				"mssqlType": "integer"
			},
			{
				"name": "part",
				"type": "integer",
				"notNull": true,
				"pk": true,
				"default": null,
				"mssqlType": "integer"
			},
			{
				"name": "data",
				"type": "blob",
				"notNull": true,
				"pk": false,
				"default": null,
				"mssqlType": "blob"
			}
		],
		"pk": {
			"name": "pk_emdash_room_updates",
			"columns": [
				"room_id",
				"seq",
				"part"
			]
		},
		"uniques": [],
		"fks": []
	},
	{
		"name": "_emdash_rooms",
		"cols": [
			{
				"name": "room_id",
				"type": "text",
				"notNull": true,
				"pk": true,
				"default": null,
				"mssqlType": "nvarchar(100)"
			},
			{
				"name": "part",
				"type": "integer",
				"notNull": true,
				"pk": true,
				"default": null,
				"mssqlType": "integer"
			},
			{
				"name": "record",
				"type": "text",
				"notNull": false,
				"pk": false,
				"default": null,
				"mssqlType": "nvarchar(max)"
			},
			{
				"name": "host",
				"type": "text",
				"notNull": false,
				"pk": false,
				"default": null,
				"mssqlType": "nvarchar(max)"
			},
			{
				"name": "claimed_at",
				"type": "text",
				"notNull": false,
				"pk": false,
				"default": null,
				"mssqlType": "varchar(34)"
			},
			{
				"name": "updated_at",
				"type": "text",
				"notNull": true,
				"pk": false,
				"default": null,
				"mssqlType": "varchar(34)"
			}
		],
		"pk": {
			"name": "pk_emdash_rooms",
			"columns": [
				"room_id",
				"part"
			]
		},
		"uniques": [],
		"fks": []
	},
	{
		"name": "_emdash_sections",
		"cols": [
			{
				"name": "id",
				"type": "text",
				"notNull": false,
				"pk": true,
				"default": null,
				"mssqlType": "nvarchar(100)"
			},
			{
				"name": "slug",
				"type": "text",
				"notNull": true,
				"pk": false,
				"default": null,
				"mssqlType": "nvarchar(100)"
			},
			{
				"name": "title",
				"type": "text",
				"notNull": true,
				"pk": false,
				"default": null,
				"mssqlType": "nvarchar(max)"
			},
			{
				"name": "description",
				"type": "text",
				"notNull": false,
				"pk": false,
				"default": null,
				"mssqlType": "nvarchar(max)"
			},
			{
				"name": "keywords",
				"type": "text",
				"notNull": false,
				"pk": false,
				"default": null,
				"mssqlType": "nvarchar(max)"
			},
			{
				"name": "content",
				"type": "text",
				"notNull": true,
				"pk": false,
				"default": null,
				"mssqlType": "nvarchar(max)"
			},
			{
				"name": "preview_media_id",
				"type": "text",
				"notNull": false,
				"pk": false,
				"default": null,
				"mssqlType": "nvarchar(max)"
			},
			{
				"name": "source",
				"type": "text",
				"notNull": true,
				"pk": false,
				"default": {
					"kind": "literal",
					"value": "user"
				},
				"mssqlType": "nvarchar(380)"
			},
			{
				"name": "theme_id",
				"type": "text",
				"notNull": false,
				"pk": false,
				"default": null,
				"mssqlType": "nvarchar(max)"
			},
			{
				"name": "created_at",
				"type": "text",
				"notNull": false,
				"pk": false,
				"default": {
					"kind": "timestamp"
				},
				"mssqlType": "varchar(34)"
			},
			{
				"name": "updated_at",
				"type": "text",
				"notNull": false,
				"pk": false,
				"default": {
					"kind": "timestamp"
				},
				"mssqlType": "varchar(34)"
			}
		],
		"pk": {
			"name": "_emdash_sections_pk",
			"columns": [
				"id"
			]
		},
		"uniques": [
			{
				"name": "_emdash_sections_slug_unique",
				"columns": [
					"slug"
				]
			}
		],
		"fks": []
	},
	{
		"name": "_emdash_seo",
		"cols": [
			{
				"name": "collection",
				"type": "text",
				"notNull": true,
				"pk": true,
				"default": null,
				"mssqlType": "nvarchar(100)"
			},
			{
				"name": "content_id",
				"type": "text",
				"notNull": true,
				"pk": true,
				"default": null,
				"mssqlType": "nvarchar(100)"
			},
			{
				"name": "seo_title",
				"type": "text",
				"notNull": false,
				"pk": false,
				"default": null,
				"mssqlType": "nvarchar(max)"
			},
			{
				"name": "seo_description",
				"type": "text",
				"notNull": false,
				"pk": false,
				"default": null,
				"mssqlType": "nvarchar(max)"
			},
			{
				"name": "seo_image",
				"type": "text",
				"notNull": false,
				"pk": false,
				"default": null,
				"mssqlType": "nvarchar(max)"
			},
			{
				"name": "seo_canonical",
				"type": "text",
				"notNull": false,
				"pk": false,
				"default": null,
				"mssqlType": "nvarchar(max)"
			},
			{
				"name": "seo_no_index",
				"type": "integer",
				"notNull": true,
				"pk": false,
				"default": {
					"kind": "literal",
					"value": 0
				},
				"mssqlType": "integer"
			},
			{
				"name": "created_at",
				"type": "text",
				"notNull": true,
				"pk": false,
				"default": {
					"kind": "timestamp"
				},
				"mssqlType": "varchar(34)"
			},
			{
				"name": "updated_at",
				"type": "text",
				"notNull": true,
				"pk": false,
				"default": {
					"kind": "timestamp"
				},
				"mssqlType": "varchar(34)"
			}
		],
		"pk": {
			"name": "_emdash_seo_pk",
			"columns": [
				"collection",
				"content_id"
			]
		},
		"uniques": [],
		"fks": []
	},
	{
		"name": "_emdash_taxonomy_def_groups",
		"cols": [
			{
				"name": "id",
				"type": "text",
				"notNull": false,
				"pk": true,
				"default": null,
				"mssqlType": "nvarchar(100)"
			},
			{
				"name": "name",
				"type": "text",
				"notNull": true,
				"pk": false,
				"default": null,
				"mssqlType": "nvarchar(200)"
			},
			{
				"name": "hierarchical",
				"type": "integer",
				"notNull": true,
				"pk": false,
				"default": {
					"kind": "literal",
					"value": 0
				},
				"mssqlType": "integer"
			},
			{
				"name": "collections",
				"type": "text",
				"notNull": true,
				"pk": false,
				"default": {
					"kind": "literal",
					"value": "[]"
				},
				"mssqlType": "nvarchar(max)"
			},
			{
				"name": "created_at",
				"type": "text",
				"notNull": false,
				"pk": false,
				"default": {
					"kind": "timestamp"
				},
				"mssqlType": "varchar(34)"
			}
		],
		"pk": {
			"name": "_emdash_taxonomy_def_groups_pk",
			"columns": [
				"id"
			]
		},
		"uniques": [
			{
				"name": "_emdash_taxonomy_def_groups_name_unique",
				"columns": [
					"name"
				]
			}
		],
		"fks": []
	},
	{
		"name": "_emdash_taxonomy_defs",
		"cols": [
			{
				"name": "id",
				"type": "text",
				"notNull": false,
				"pk": true,
				"default": null,
				"mssqlType": "nvarchar(100)"
			},
			{
				"name": "name",
				"type": "text",
				"notNull": true,
				"pk": false,
				"default": null,
				"mssqlType": "nvarchar(200)"
			},
			{
				"name": "label",
				"type": "text",
				"notNull": true,
				"pk": false,
				"default": null,
				"mssqlType": "nvarchar(max)"
			},
			{
				"name": "label_singular",
				"type": "text",
				"notNull": false,
				"pk": false,
				"default": null,
				"mssqlType": "nvarchar(max)"
			},
			{
				"name": "hierarchical",
				"type": "integer",
				"notNull": false,
				"pk": false,
				"default": {
					"kind": "literal",
					"value": 0
				},
				"mssqlType": "integer"
			},
			{
				"name": "collections",
				"type": "text",
				"notNull": false,
				"pk": false,
				"default": null,
				"mssqlType": "nvarchar(max)"
			},
			{
				"name": "created_at",
				"type": "text",
				"notNull": false,
				"pk": false,
				"default": {
					"kind": "timestamp"
				},
				"mssqlType": "varchar(34)"
			},
			{
				"name": "locale",
				"type": "text",
				"notNull": true,
				"pk": false,
				"default": {
					"kind": "literal",
					"value": "en"
				},
				"mssqlType": "nvarchar(16)"
			},
			{
				"name": "translation_group",
				"type": "text",
				"notNull": false,
				"pk": false,
				"default": null,
				"mssqlType": "nvarchar(100)"
			}
		],
		"pk": {
			"name": "_emdash_taxonomy_defs_pk",
			"columns": [
				"id"
			]
		},
		"uniques": [
			{
				"name": "_emdash_taxonomy_defs_name_locale_unique",
				"columns": [
					"name",
					"locale"
				]
			}
		],
		"fks": []
	},
	{
		"name": "_emdash_transfer_approvals",
		"cols": [
			{
				"name": "id",
				"type": "text",
				"notNull": false,
				"pk": true,
				"default": null,
				"mssqlType": "nvarchar(100)"
			},
			{
				"name": "status",
				"type": "text",
				"notNull": true,
				"pk": false,
				"default": {
					"kind": "literal",
					"value": "pending"
				},
				"mssqlType": "nvarchar(64)"
			},
			{
				"name": "action",
				"type": "text",
				"notNull": true,
				"pk": false,
				"default": null,
				"mssqlType": "nvarchar(max)"
			},
			{
				"name": "user_id",
				"type": "text",
				"notNull": true,
				"pk": false,
				"default": null,
				"mssqlType": "nvarchar(100)"
			},
			{
				"name": "requested_by_token_id",
				"type": "text",
				"notNull": false,
				"pk": false,
				"default": null,
				"mssqlType": "nvarchar(max)"
			},
			{
				"name": "approved_by",
				"type": "text",
				"notNull": false,
				"pk": false,
				"default": null,
				"mssqlType": "nvarchar(max)"
			},
			{
				"name": "operation_id",
				"type": "text",
				"notNull": false,
				"pk": false,
				"default": null,
				"mssqlType": "nvarchar(100)"
			},
			{
				"name": "params_digest",
				"type": "text",
				"notNull": false,
				"pk": false,
				"default": null,
				"mssqlType": "nvarchar(max)"
			},
			{
				"name": "package_digest",
				"type": "text",
				"notNull": false,
				"pk": false,
				"default": null,
				"mssqlType": "nvarchar(max)"
			},
			{
				"name": "plan_digest",
				"type": "text",
				"notNull": false,
				"pk": false,
				"default": null,
				"mssqlType": "nvarchar(max)"
			},
			{
				"name": "expires_at",
				"type": "text",
				"notNull": true,
				"pk": false,
				"default": null,
				"mssqlType": "varchar(34)"
			},
			{
				"name": "created_at",
				"type": "text",
				"notNull": true,
				"pk": false,
				"default": {
					"kind": "timestamp"
				},
				"mssqlType": "varchar(34)"
			},
			{
				"name": "decided_at",
				"type": "text",
				"notNull": false,
				"pk": false,
				"default": null,
				"mssqlType": "varchar(34)"
			},
			{
				"name": "consumed_at",
				"type": "text",
				"notNull": false,
				"pk": false,
				"default": null,
				"mssqlType": "varchar(34)"
			}
		],
		"pk": {
			"name": "_emdash_transfer_approvals_pk",
			"columns": [
				"id"
			]
		},
		"uniques": [],
		"fks": []
	},
	{
		"name": "_emdash_transfer_identity_map",
		"cols": [
			{
				"name": "origin_site_id",
				"type": "text",
				"notNull": true,
				"pk": false,
				"default": null,
				"mssqlType": "nvarchar(100)"
			},
			{
				"name": "entity_kind",
				"type": "text",
				"notNull": true,
				"pk": true,
				"default": null,
				"mssqlType": "nvarchar(64)"
			},
			{
				"name": "portable_id",
				"type": "text",
				"notNull": true,
				"pk": true,
				"default": null,
				"mssqlType": "nvarchar(200)"
			},
			{
				"name": "target_id",
				"type": "text",
				"notNull": true,
				"pk": false,
				"default": null,
				"mssqlType": "nvarchar(100)"
			},
			{
				"name": "operation_id",
				"type": "text",
				"notNull": true,
				"pk": true,
				"default": null,
				"mssqlType": "nvarchar(100)"
			},
			{
				"name": "created_at",
				"type": "text",
				"notNull": true,
				"pk": false,
				"default": {
					"kind": "timestamp"
				},
				"mssqlType": "varchar(34)"
			}
		],
		"pk": {
			"name": "_emdash_transfer_identity_map_pk",
			"columns": [
				"entity_kind",
				"portable_id",
				"operation_id"
			]
		},
		"uniques": [],
		"fks": []
	},
	{
		"name": "_emdash_transfer_operations",
		"cols": [
			{
				"name": "id",
				"type": "text",
				"notNull": false,
				"pk": true,
				"default": null,
				"mssqlType": "nvarchar(100)"
			},
			{
				"name": "kind",
				"type": "text",
				"notNull": true,
				"pk": false,
				"default": null,
				"mssqlType": "nvarchar(64)"
			},
			{
				"name": "state",
				"type": "text",
				"notNull": true,
				"pk": false,
				"default": null,
				"mssqlType": "nvarchar(64)"
			},
			{
				"name": "stage",
				"type": "text",
				"notNull": false,
				"pk": false,
				"default": null,
				"mssqlType": "nvarchar(max)"
			},
			{
				"name": "cursor",
				"type": "text",
				"notNull": false,
				"pk": false,
				"default": null,
				"mssqlType": "nvarchar(max)"
			},
			{
				"name": "progress",
				"type": "text",
				"notNull": false,
				"pk": false,
				"default": null,
				"mssqlType": "nvarchar(max)"
			},
			{
				"name": "options",
				"type": "text",
				"notNull": false,
				"pk": false,
				"default": null,
				"mssqlType": "nvarchar(max)"
			},
			{
				"name": "idempotency_key",
				"type": "text",
				"notNull": false,
				"pk": false,
				"default": null,
				"mssqlType": "nvarchar(200)"
			},
			{
				"name": "package_digest",
				"type": "text",
				"notNull": false,
				"pk": false,
				"default": null,
				"mssqlType": "nvarchar(max)"
			},
			{
				"name": "plan_digest",
				"type": "text",
				"notNull": false,
				"pk": false,
				"default": null,
				"mssqlType": "nvarchar(max)"
			},
			{
				"name": "origin_site_id",
				"type": "text",
				"notNull": false,
				"pk": false,
				"default": null,
				"mssqlType": "nvarchar(max)"
			},
			{
				"name": "staging_secret",
				"type": "text",
				"notNull": true,
				"pk": false,
				"default": null,
				"mssqlType": "nvarchar(max)"
			},
			{
				"name": "receipt",
				"type": "text",
				"notNull": false,
				"pk": false,
				"default": null,
				"mssqlType": "nvarchar(max)"
			},
			{
				"name": "error_code",
				"type": "text",
				"notNull": false,
				"pk": false,
				"default": null,
				"mssqlType": "nvarchar(max)"
			},
			{
				"name": "error_detail",
				"type": "text",
				"notNull": false,
				"pk": false,
				"default": null,
				"mssqlType": "nvarchar(max)"
			},
			{
				"name": "write_epoch",
				"type": "integer",
				"notNull": true,
				"pk": false,
				"default": {
					"kind": "literal",
					"value": 0
				},
				"mssqlType": "integer"
			},
			{
				"name": "attempt_count",
				"type": "integer",
				"notNull": true,
				"pk": false,
				"default": {
					"kind": "literal",
					"value": 0
				},
				"mssqlType": "integer"
			},
			{
				"name": "lease_token",
				"type": "text",
				"notNull": false,
				"pk": false,
				"default": null,
				"mssqlType": "nvarchar(max)"
			},
			{
				"name": "lease_expires_at",
				"type": "text",
				"notNull": false,
				"pk": false,
				"default": null,
				"mssqlType": "varchar(34)"
			},
			{
				"name": "runtime_generation",
				"type": "integer",
				"notNull": true,
				"pk": false,
				"default": {
					"kind": "literal",
					"value": 1
				},
				"mssqlType": "integer"
			},
			{
				"name": "cancel_requested_at",
				"type": "text",
				"notNull": false,
				"pk": false,
				"default": null,
				"mssqlType": "varchar(34)"
			},
			{
				"name": "mutation_started_at",
				"type": "text",
				"notNull": false,
				"pk": false,
				"default": null,
				"mssqlType": "varchar(34)"
			},
			{
				"name": "created_by",
				"type": "text",
				"notNull": true,
				"pk": false,
				"default": null,
				"mssqlType": "nvarchar(450)"
			},
			{
				"name": "created_at",
				"type": "text",
				"notNull": true,
				"pk": false,
				"default": {
					"kind": "timestamp"
				},
				"mssqlType": "varchar(34)"
			},
			{
				"name": "updated_at",
				"type": "text",
				"notNull": true,
				"pk": false,
				"default": {
					"kind": "timestamp"
				},
				"mssqlType": "varchar(34)"
			},
			{
				"name": "completed_at",
				"type": "text",
				"notNull": false,
				"pk": false,
				"default": null,
				"mssqlType": "varchar(34)"
			},
			{
				"name": "expires_at",
				"type": "text",
				"notNull": false,
				"pk": false,
				"default": null,
				"mssqlType": "varchar(34)"
			},
			{
				"name": "staging_collected_at",
				"type": "text",
				"notNull": false,
				"pk": false,
				"default": null,
				"mssqlType": "varchar(34)"
			}
		],
		"pk": {
			"name": "_emdash_transfer_operations_pk",
			"columns": [
				"id"
			]
		},
		"uniques": [],
		"fks": []
	},
	{
		"name": "_emdash_transfer_media_blobs",
		"cols": [
			{
				"name": "operation_id",
				"type": "text",
				"notNull": true,
				"pk": true,
				"default": null,
				"mssqlType": "nvarchar(100)"
			},
			{
				"name": "media_id",
				"type": "text",
				"notNull": true,
				"pk": true,
				"default": null,
				"mssqlType": "nvarchar(100)"
			},
			{
				"name": "sha256",
				"type": "text",
				"notNull": true,
				"pk": false,
				"default": null,
				"mssqlType": "nvarchar(100)"
			},
			{
				"name": "bytes",
				"type": "bigint",
				"notNull": true,
				"pk": false,
				"default": null,
				"mssqlType": "nvarchar(max)"
			}
		],
		"pk": {
			"name": "_emdash_transfer_media_blobs_pk",
			"columns": [
				"operation_id",
				"media_id"
			]
		},
		"uniques": [],
		"fks": [
			{
				"name": "_emdash_transfer_media_blobs_fk_operation_id",
				"columns": [
					"operation_id"
				],
				"targetTable": "_emdash_transfer_operations",
				"targetColumns": [
					"id"
				],
				"onDelete": "cascade"
			}
		]
	},
	{
		"name": "_emdash_transfer_package_index",
		"cols": [
			{
				"name": "operation_id",
				"type": "text",
				"notNull": true,
				"pk": true,
				"default": null,
				"mssqlType": "nvarchar(100)"
			},
			{
				"name": "kind",
				"type": "text",
				"notNull": true,
				"pk": true,
				"default": null,
				"mssqlType": "nvarchar(64)"
			},
			{
				"name": "id",
				"type": "text",
				"notNull": true,
				"pk": true,
				"default": null,
				"mssqlType": "nvarchar(100)"
			},
			{
				"name": "group_id",
				"type": "text",
				"notNull": false,
				"pk": false,
				"default": null,
				"mssqlType": "nvarchar(100)"
			},
			{
				"name": "parent_id",
				"type": "text",
				"notNull": false,
				"pk": false,
				"default": null,
				"mssqlType": "nvarchar(100)"
			},
			{
				"name": "name_key",
				"type": "text",
				"notNull": false,
				"pk": false,
				"default": null,
				"mssqlType": "nvarchar(200)"
			},
			{
				"name": "depth",
				"type": "integer",
				"notNull": true,
				"pk": false,
				"default": {
					"kind": "literal",
					"value": 0
				},
				"mssqlType": "integer"
			}
		],
		"pk": {
			"name": "_emdash_transfer_package_index_pk",
			"columns": [
				"operation_id",
				"kind",
				"id"
			]
		},
		"uniques": [],
		"fks": [
			{
				"name": "_emdash_transfer_package_index_fk_operation_id",
				"columns": [
					"operation_id"
				],
				"targetTable": "_emdash_transfer_operations",
				"targetColumns": [
					"id"
				],
				"onDelete": "cascade"
			}
		]
	},
	{
		"name": "_emdash_transfer_staged_files",
		"cols": [
			{
				"name": "operation_id",
				"type": "text",
				"notNull": true,
				"pk": true,
				"default": null,
				"mssqlType": "nvarchar(100)"
			},
			{
				"name": "path",
				"type": "text",
				"notNull": true,
				"pk": true,
				"default": null,
				"mssqlType": "nvarchar(340)"
			},
			{
				"name": "bytes",
				"type": "bigint",
				"notNull": true,
				"pk": false,
				"default": null,
				"mssqlType": "nvarchar(max)"
			},
			{
				"name": "sha256",
				"type": "text",
				"notNull": true,
				"pk": false,
				"default": null,
				"mssqlType": "nvarchar(max)"
			},
			{
				"name": "state",
				"type": "text",
				"notNull": true,
				"pk": false,
				"default": {
					"kind": "literal",
					"value": "declared"
				},
				"mssqlType": "nvarchar(64)"
			},
			{
				"name": "verified_at",
				"type": "text",
				"notNull": false,
				"pk": false,
				"default": null,
				"mssqlType": "varchar(34)"
			},
			{
				"name": "logical_sha256",
				"type": "text",
				"notNull": false,
				"pk": false,
				"default": null,
				"mssqlType": "nvarchar(max)"
			}
		],
		"pk": {
			"name": "_emdash_transfer_staged_files_pk",
			"columns": [
				"operation_id",
				"path"
			]
		},
		"uniques": [],
		"fks": [
			{
				"name": "_emdash_transfer_staged_files_fk_operation_id",
				"columns": [
					"operation_id"
				],
				"targetTable": "_emdash_transfer_operations",
				"targetColumns": [
					"id"
				],
				"onDelete": "cascade"
			}
		]
	},
	{
		"name": "_emdash_widget_areas",
		"cols": [
			{
				"name": "id",
				"type": "text",
				"notNull": false,
				"pk": true,
				"default": null,
				"mssqlType": "nvarchar(100)"
			},
			{
				"name": "name",
				"type": "text",
				"notNull": true,
				"pk": false,
				"default": null,
				"mssqlType": "nvarchar(200)"
			},
			{
				"name": "label",
				"type": "text",
				"notNull": true,
				"pk": false,
				"default": null,
				"mssqlType": "nvarchar(max)"
			},
			{
				"name": "description",
				"type": "text",
				"notNull": false,
				"pk": false,
				"default": null,
				"mssqlType": "nvarchar(max)"
			},
			{
				"name": "created_at",
				"type": "text",
				"notNull": false,
				"pk": false,
				"default": {
					"kind": "timestamp"
				},
				"mssqlType": "varchar(34)"
			}
		],
		"pk": {
			"name": "_emdash_widget_areas_pk",
			"columns": [
				"id"
			]
		},
		"uniques": [
			{
				"name": "_emdash_widget_areas_name_unique",
				"columns": [
					"name"
				]
			}
		],
		"fks": []
	},
	{
		"name": "_emdash_widgets",
		"cols": [
			{
				"name": "id",
				"type": "text",
				"notNull": false,
				"pk": true,
				"default": null,
				"mssqlType": "nvarchar(100)"
			},
			{
				"name": "area_id",
				"type": "text",
				"notNull": true,
				"pk": false,
				"default": null,
				"mssqlType": "nvarchar(100)"
			},
			{
				"name": "sort_order",
				"type": "integer",
				"notNull": true,
				"pk": false,
				"default": {
					"kind": "literal",
					"value": 0
				},
				"mssqlType": "integer"
			},
			{
				"name": "type",
				"type": "text",
				"notNull": true,
				"pk": false,
				"default": null,
				"mssqlType": "nvarchar(max)"
			},
			{
				"name": "title",
				"type": "text",
				"notNull": false,
				"pk": false,
				"default": null,
				"mssqlType": "nvarchar(max)"
			},
			{
				"name": "content",
				"type": "text",
				"notNull": false,
				"pk": false,
				"default": null,
				"mssqlType": "nvarchar(max)"
			},
			{
				"name": "menu_name",
				"type": "text",
				"notNull": false,
				"pk": false,
				"default": null,
				"mssqlType": "nvarchar(max)"
			},
			{
				"name": "component_id",
				"type": "text",
				"notNull": false,
				"pk": false,
				"default": null,
				"mssqlType": "nvarchar(max)"
			},
			{
				"name": "component_props",
				"type": "text",
				"notNull": false,
				"pk": false,
				"default": null,
				"mssqlType": "nvarchar(max)"
			},
			{
				"name": "created_at",
				"type": "text",
				"notNull": false,
				"pk": false,
				"default": {
					"kind": "timestamp"
				},
				"mssqlType": "varchar(34)"
			}
		],
		"pk": {
			"name": "_emdash_widgets_pk",
			"columns": [
				"id"
			]
		},
		"uniques": [],
		"fks": [
			{
				"name": "_emdash_widgets_fk_area_id",
				"columns": [
					"area_id"
				],
				"targetTable": "_emdash_widget_areas",
				"targetColumns": [
					"id"
				],
				"onDelete": "cascade"
			}
		]
	},
	{
		"name": "_plugin_indexes",
		"cols": [
			{
				"name": "plugin_id",
				"type": "text",
				"notNull": true,
				"pk": true,
				"default": null,
				"mssqlType": "nvarchar(100)"
			},
			{
				"name": "collection",
				"type": "text",
				"notNull": true,
				"pk": true,
				"default": null,
				"mssqlType": "nvarchar(100)"
			},
			{
				"name": "index_name",
				"type": "text",
				"notNull": true,
				"pk": true,
				"default": null,
				"mssqlType": "nvarchar(100)"
			},
			{
				"name": "fields",
				"type": "text",
				"notNull": true,
				"pk": false,
				"default": null,
				"mssqlType": "nvarchar(max)"
			},
			{
				"name": "created_at",
				"type": "text",
				"notNull": false,
				"pk": false,
				"default": {
					"kind": "timestamp"
				},
				"mssqlType": "varchar(34)"
			}
		],
		"pk": {
			"name": "pk_plugin_indexes",
			"columns": [
				"plugin_id",
				"collection",
				"index_name"
			]
		},
		"uniques": [],
		"fks": []
	},
	{
		"name": "_plugin_state",
		"cols": [
			{
				"name": "plugin_id",
				"type": "text",
				"notNull": false,
				"pk": true,
				"default": null,
				"mssqlType": "nvarchar(100)"
			},
			{
				"name": "version",
				"type": "text",
				"notNull": true,
				"pk": false,
				"default": null,
				"mssqlType": "nvarchar(max)"
			},
			{
				"name": "status",
				"type": "text",
				"notNull": true,
				"pk": false,
				"default": {
					"kind": "literal",
					"value": "installed"
				},
				"mssqlType": "nvarchar(max)"
			},
			{
				"name": "installed_at",
				"type": "text",
				"notNull": false,
				"pk": false,
				"default": {
					"kind": "timestamp"
				},
				"mssqlType": "varchar(34)"
			},
			{
				"name": "activated_at",
				"type": "text",
				"notNull": false,
				"pk": false,
				"default": null,
				"mssqlType": "varchar(34)"
			},
			{
				"name": "deactivated_at",
				"type": "text",
				"notNull": false,
				"pk": false,
				"default": null,
				"mssqlType": "varchar(34)"
			},
			{
				"name": "data",
				"type": "text",
				"notNull": false,
				"pk": false,
				"default": null,
				"mssqlType": "nvarchar(max)"
			},
			{
				"name": "source",
				"type": "text",
				"notNull": true,
				"pk": false,
				"default": {
					"kind": "literal",
					"value": "config"
				},
				"mssqlType": "nvarchar(380)"
			},
			{
				"name": "marketplace_version",
				"type": "text",
				"notNull": false,
				"pk": false,
				"default": null,
				"mssqlType": "nvarchar(max)"
			},
			{
				"name": "display_name",
				"type": "text",
				"notNull": false,
				"pk": false,
				"default": null,
				"mssqlType": "nvarchar(max)"
			},
			{
				"name": "description",
				"type": "text",
				"notNull": false,
				"pk": false,
				"default": null,
				"mssqlType": "nvarchar(max)"
			},
			{
				"name": "registry_publisher_did",
				"type": "text",
				"notNull": false,
				"pk": false,
				"default": null,
				"mssqlType": "nvarchar(max)"
			},
			{
				"name": "registry_slug",
				"type": "text",
				"notNull": false,
				"pk": false,
				"default": null,
				"mssqlType": "nvarchar(max)"
			},
			{
				"name": "mcp_tools_enabled",
				"type": "integer",
				"notNull": true,
				"pk": false,
				"default": {
					"kind": "literal",
					"value": 0
				},
				"mssqlType": "integer"
			},
			{
				"name": "mcp_tools_consent",
				"type": "text",
				"notNull": false,
				"pk": false,
				"default": null,
				"mssqlType": "nvarchar(max)"
			}
		],
		"pk": {
			"name": "_plugin_state_pk",
			"columns": [
				"plugin_id"
			]
		},
		"uniques": [],
		"fks": []
	},
	{
		"name": "_plugin_storage",
		"cols": [
			{
				"name": "plugin_id",
				"type": "text",
				"notNull": true,
				"pk": true,
				"default": null,
				"mssqlType": "nvarchar(100)"
			},
			{
				"name": "collection",
				"type": "text",
				"notNull": true,
				"pk": true,
				"default": null,
				"mssqlType": "nvarchar(100)"
			},
			{
				"name": "id",
				"type": "text",
				"notNull": true,
				"pk": true,
				"default": null,
				"mssqlType": "nvarchar(100)"
			},
			{
				"name": "data",
				"type": "text",
				"notNull": true,
				"pk": false,
				"default": null,
				"mssqlType": "nvarchar(max)"
			},
			{
				"name": "created_at",
				"type": "text",
				"notNull": false,
				"pk": false,
				"default": {
					"kind": "timestamp"
				},
				"mssqlType": "varchar(34)"
			},
			{
				"name": "updated_at",
				"type": "text",
				"notNull": false,
				"pk": false,
				"default": {
					"kind": "timestamp"
				},
				"mssqlType": "varchar(34)"
			},
			{
				"name": "revision",
				"type": "text",
				"notNull": true,
				"pk": false,
				"default": {
					"kind": "literal",
					"value": "0"
				},
				"mssqlType": "nvarchar(max)"
			}
		],
		"pk": {
			"name": "pk_plugin_storage",
			"columns": [
				"plugin_id",
				"collection",
				"id"
			]
		},
		"uniques": [],
		"fks": []
	},
	{
		"name": "allowed_domains",
		"cols": [
			{
				"name": "domain",
				"type": "text",
				"notNull": false,
				"pk": true,
				"default": null,
				"mssqlType": "nvarchar(450)"
			},
			{
				"name": "default_role",
				"type": "integer",
				"notNull": true,
				"pk": false,
				"default": {
					"kind": "literal",
					"value": 20
				},
				"mssqlType": "integer"
			},
			{
				"name": "enabled",
				"type": "integer",
				"notNull": true,
				"pk": false,
				"default": {
					"kind": "literal",
					"value": 1
				},
				"mssqlType": "integer"
			},
			{
				"name": "created_at",
				"type": "text",
				"notNull": false,
				"pk": false,
				"default": {
					"kind": "timestamp"
				},
				"mssqlType": "varchar(34)"
			}
		],
		"pk": {
			"name": "allowed_domains_pk",
			"columns": [
				"domain"
			]
		},
		"uniques": [],
		"fks": []
	},
	{
		"name": "audit_logs",
		"cols": [
			{
				"name": "id",
				"type": "text",
				"notNull": false,
				"pk": true,
				"default": null,
				"mssqlType": "nvarchar(100)"
			},
			{
				"name": "timestamp",
				"type": "text",
				"notNull": false,
				"pk": false,
				"default": {
					"kind": "timestamp"
				},
				"mssqlType": "varchar(34)"
			},
			{
				"name": "actor_id",
				"type": "text",
				"notNull": false,
				"pk": false,
				"default": null,
				"mssqlType": "nvarchar(100)"
			},
			{
				"name": "actor_ip",
				"type": "text",
				"notNull": false,
				"pk": false,
				"default": null,
				"mssqlType": "nvarchar(max)"
			},
			{
				"name": "action",
				"type": "text",
				"notNull": true,
				"pk": false,
				"default": null,
				"mssqlType": "nvarchar(100)"
			},
			{
				"name": "resource_type",
				"type": "text",
				"notNull": false,
				"pk": false,
				"default": null,
				"mssqlType": "nvarchar(100)"
			},
			{
				"name": "resource_id",
				"type": "text",
				"notNull": false,
				"pk": false,
				"default": null,
				"mssqlType": "nvarchar(100)"
			},
			{
				"name": "details",
				"type": "text",
				"notNull": false,
				"pk": false,
				"default": null,
				"mssqlType": "nvarchar(max)"
			},
			{
				"name": "status",
				"type": "text",
				"notNull": false,
				"pk": false,
				"default": null,
				"mssqlType": "nvarchar(max)"
			}
		],
		"pk": {
			"name": "audit_logs_pk",
			"columns": [
				"id"
			]
		},
		"uniques": [],
		"fks": []
	},
	{
		"name": "auth_challenges",
		"cols": [
			{
				"name": "challenge",
				"type": "text",
				"notNull": false,
				"pk": true,
				"default": null,
				"mssqlType": "nvarchar(200)"
			},
			{
				"name": "type",
				"type": "text",
				"notNull": true,
				"pk": false,
				"default": null,
				"mssqlType": "nvarchar(max)"
			},
			{
				"name": "user_id",
				"type": "text",
				"notNull": false,
				"pk": false,
				"default": null,
				"mssqlType": "nvarchar(max)"
			},
			{
				"name": "data",
				"type": "text",
				"notNull": false,
				"pk": false,
				"default": null,
				"mssqlType": "nvarchar(max)"
			},
			{
				"name": "expires_at",
				"type": "text",
				"notNull": true,
				"pk": false,
				"default": null,
				"mssqlType": "varchar(34)"
			},
			{
				"name": "created_at",
				"type": "text",
				"notNull": false,
				"pk": false,
				"default": {
					"kind": "timestamp"
				},
				"mssqlType": "varchar(34)"
			}
		],
		"pk": {
			"name": "auth_challenges_pk",
			"columns": [
				"challenge"
			]
		},
		"uniques": [],
		"fks": []
	},
	{
		"name": "auth_tokens",
		"cols": [
			{
				"name": "hash",
				"type": "text",
				"notNull": false,
				"pk": true,
				"default": null,
				"mssqlType": "nvarchar(100)"
			},
			{
				"name": "user_id",
				"type": "text",
				"notNull": false,
				"pk": false,
				"default": null,
				"mssqlType": "nvarchar(100)"
			},
			{
				"name": "email",
				"type": "text",
				"notNull": false,
				"pk": false,
				"default": null,
				"mssqlType": "nvarchar(320)"
			},
			{
				"name": "type",
				"type": "text",
				"notNull": true,
				"pk": false,
				"default": null,
				"mssqlType": "nvarchar(max)"
			},
			{
				"name": "role",
				"type": "integer",
				"notNull": false,
				"pk": false,
				"default": null,
				"mssqlType": "integer"
			},
			{
				"name": "invited_by",
				"type": "text",
				"notNull": false,
				"pk": false,
				"default": null,
				"mssqlType": "nvarchar(100)"
			},
			{
				"name": "expires_at",
				"type": "text",
				"notNull": true,
				"pk": false,
				"default": null,
				"mssqlType": "varchar(34)"
			},
			{
				"name": "created_at",
				"type": "text",
				"notNull": false,
				"pk": false,
				"default": {
					"kind": "timestamp"
				},
				"mssqlType": "varchar(34)"
			}
		],
		"pk": {
			"name": "auth_tokens_pk",
			"columns": [
				"hash"
			]
		},
		"uniques": [],
		"fks": [
			{
				"name": "auth_tokens_fk_invited_by",
				"columns": [
					"invited_by"
				],
				"targetTable": "users",
				"targetColumns": [
					"id"
				]
			},
			{
				"name": "auth_tokens_user_fk",
				"columns": [
					"user_id"
				],
				"targetTable": "users",
				"targetColumns": [
					"id"
				],
				"onDelete": "cascade"
			}
		]
	},
	{
		"name": "content_taxonomies",
		"cols": [
			{
				"name": "collection",
				"type": "text",
				"notNull": true,
				"pk": true,
				"default": null,
				"mssqlType": "nvarchar(100)"
			},
			{
				"name": "entry_id",
				"type": "text",
				"notNull": true,
				"pk": true,
				"default": null,
				"mssqlType": "nvarchar(100)"
			},
			{
				"name": "taxonomy_id",
				"type": "text",
				"notNull": true,
				"pk": true,
				"default": null,
				"mssqlType": "nvarchar(100)"
			},
			{
				"name": "status",
				"type": "text",
				"notNull": false,
				"pk": false,
				"default": null,
				"mssqlType": "nvarchar(max)"
			},
			{
				"name": "scheduled_at",
				"type": "text",
				"notNull": false,
				"pk": false,
				"default": null,
				"mssqlType": "varchar(34)"
			},
			{
				"name": "deleted_at",
				"type": "text",
				"notNull": false,
				"pk": false,
				"default": null,
				"mssqlType": "varchar(34)"
			},
			{
				"name": "locale",
				"type": "text",
				"notNull": false,
				"pk": false,
				"default": null,
				"mssqlType": "nvarchar(max)"
			},
			{
				"name": "published_at",
				"type": "text",
				"notNull": false,
				"pk": false,
				"default": null,
				"mssqlType": "varchar(34)"
			},
			{
				"name": "created_at",
				"type": "text",
				"notNull": false,
				"pk": false,
				"default": null,
				"mssqlType": "varchar(34)"
			}
		],
		"pk": {
			"name": "content_taxonomies_pk",
			"columns": [
				"collection",
				"entry_id",
				"taxonomy_id"
			]
		},
		"uniques": [],
		"fks": []
	},
	{
		"name": "credentials",
		"cols": [
			{
				"name": "id",
				"type": "text",
				"notNull": false,
				"pk": true,
				"default": null,
				"mssqlType": "nvarchar(100)"
			},
			{
				"name": "user_id",
				"type": "text",
				"notNull": true,
				"pk": false,
				"default": null,
				"mssqlType": "nvarchar(100)"
			},
			{
				"name": "public_key",
				"type": "blob",
				"notNull": true,
				"pk": false,
				"default": null,
				"mssqlType": "blob"
			},
			{
				"name": "counter",
				"type": "integer",
				"notNull": true,
				"pk": false,
				"default": {
					"kind": "literal",
					"value": 0
				},
				"mssqlType": "integer"
			},
			{
				"name": "device_type",
				"type": "text",
				"notNull": true,
				"pk": false,
				"default": null,
				"mssqlType": "nvarchar(max)"
			},
			{
				"name": "backed_up",
				"type": "integer",
				"notNull": true,
				"pk": false,
				"default": {
					"kind": "literal",
					"value": 0
				},
				"mssqlType": "integer"
			},
			{
				"name": "transports",
				"type": "text",
				"notNull": false,
				"pk": false,
				"default": null,
				"mssqlType": "nvarchar(max)"
			},
			{
				"name": "name",
				"type": "text",
				"notNull": false,
				"pk": false,
				"default": null,
				"mssqlType": "nvarchar(max)"
			},
			{
				"name": "created_at",
				"type": "text",
				"notNull": false,
				"pk": false,
				"default": {
					"kind": "timestamp"
				},
				"mssqlType": "varchar(34)"
			},
			{
				"name": "last_used_at",
				"type": "text",
				"notNull": false,
				"pk": false,
				"default": {
					"kind": "timestamp"
				},
				"mssqlType": "varchar(34)"
			},
			{
				"name": "algorithm",
				"type": "integer",
				"notNull": true,
				"pk": false,
				"default": {
					"kind": "literal",
					"value": -7
				},
				"mssqlType": "integer"
			}
		],
		"pk": {
			"name": "credentials_pk",
			"columns": [
				"id"
			]
		},
		"uniques": [],
		"fks": [
			{
				"name": "credentials_user_fk",
				"columns": [
					"user_id"
				],
				"targetTable": "users",
				"targetColumns": [
					"id"
				],
				"onDelete": "cascade"
			}
		]
	},
	{
		"name": "oauth_accounts",
		"cols": [
			{
				"name": "provider",
				"type": "text",
				"notNull": true,
				"pk": true,
				"default": null,
				"mssqlType": "nvarchar(64)"
			},
			{
				"name": "provider_account_id",
				"type": "text",
				"notNull": true,
				"pk": true,
				"default": null,
				"mssqlType": "nvarchar(200)"
			},
			{
				"name": "user_id",
				"type": "text",
				"notNull": true,
				"pk": false,
				"default": null,
				"mssqlType": "nvarchar(100)"
			},
			{
				"name": "created_at",
				"type": "text",
				"notNull": false,
				"pk": false,
				"default": {
					"kind": "timestamp"
				},
				"mssqlType": "varchar(34)"
			}
		],
		"pk": {
			"name": "oauth_accounts_pk",
			"columns": [
				"provider",
				"provider_account_id"
			]
		},
		"uniques": [],
		"fks": [
			{
				"name": "oauth_accounts_user_fk",
				"columns": [
					"user_id"
				],
				"targetTable": "users",
				"targetColumns": [
					"id"
				],
				"onDelete": "cascade"
			}
		]
	},
	{
		"name": "options",
		"cols": [
			{
				"name": "name",
				"type": "text",
				"notNull": false,
				"pk": true,
				"default": null,
				"mssqlType": "nvarchar(200)"
			},
			{
				"name": "value",
				"type": "text",
				"notNull": true,
				"pk": false,
				"default": null,
				"mssqlType": "nvarchar(max)"
			},
			{
				"name": "revision",
				"type": "text",
				"notNull": true,
				"pk": false,
				"default": {
					"kind": "literal",
					"value": "0"
				},
				"mssqlType": "nvarchar(max)"
			}
		],
		"pk": {
			"name": "options_pk",
			"columns": [
				"name"
			]
		},
		"uniques": [],
		"fks": []
	},
	{
		"name": "revisions",
		"cols": [
			{
				"name": "id",
				"type": "text",
				"notNull": false,
				"pk": true,
				"default": null,
				"mssqlType": "nvarchar(100)"
			},
			{
				"name": "collection",
				"type": "text",
				"notNull": true,
				"pk": false,
				"default": null,
				"mssqlType": "nvarchar(100)"
			},
			{
				"name": "entry_id",
				"type": "text",
				"notNull": true,
				"pk": false,
				"default": null,
				"mssqlType": "nvarchar(100)"
			},
			{
				"name": "data",
				"type": "text",
				"notNull": true,
				"pk": false,
				"default": null,
				"mssqlType": "nvarchar(max)"
			},
			{
				"name": "author_id",
				"type": "text",
				"notNull": false,
				"pk": false,
				"default": null,
				"mssqlType": "nvarchar(max)"
			},
			{
				"name": "created_at",
				"type": "text",
				"notNull": false,
				"pk": false,
				"default": {
					"kind": "timestamp"
				},
				"mssqlType": "varchar(34)"
			},
			{
				"name": "kind",
				"type": "text",
				"notNull": false,
				"pk": false,
				"default": null,
				"mssqlType": "nvarchar(max)"
			},
			{
				"name": "edited_by",
				"type": "text",
				"notNull": false,
				"pk": false,
				"default": null,
				"mssqlType": "nvarchar(max)"
			}
		],
		"pk": {
			"name": "revisions_pk",
			"columns": [
				"id"
			]
		},
		"uniques": [],
		"fks": []
	},
	{
		"name": "taxonomies",
		"cols": [
			{
				"name": "id",
				"type": "text",
				"notNull": false,
				"pk": true,
				"default": null,
				"mssqlType": "nvarchar(100)"
			},
			{
				"name": "name",
				"type": "text",
				"notNull": true,
				"pk": false,
				"default": null,
				"mssqlType": "nvarchar(200)"
			},
			{
				"name": "slug",
				"type": "text",
				"notNull": true,
				"pk": false,
				"default": null,
				"mssqlType": "nvarchar(100)"
			},
			{
				"name": "label",
				"type": "text",
				"notNull": true,
				"pk": false,
				"default": null,
				"mssqlType": "nvarchar(max)"
			},
			{
				"name": "parent_id",
				"type": "text",
				"notNull": false,
				"pk": false,
				"default": null,
				"mssqlType": "nvarchar(100)"
			},
			{
				"name": "data",
				"type": "text",
				"notNull": false,
				"pk": false,
				"default": null,
				"mssqlType": "nvarchar(max)"
			},
			{
				"name": "locale",
				"type": "text",
				"notNull": true,
				"pk": false,
				"default": {
					"kind": "literal",
					"value": "en"
				},
				"mssqlType": "nvarchar(16)"
			},
			{
				"name": "translation_group",
				"type": "text",
				"notNull": false,
				"pk": false,
				"default": null,
				"mssqlType": "nvarchar(100)"
			},
			{
				"name": "sort_order",
				"type": "integer",
				"notNull": true,
				"pk": false,
				"default": {
					"kind": "literal",
					"value": 0
				},
				"mssqlType": "integer"
			}
		],
		"pk": {
			"name": "taxonomies_pk",
			"columns": [
				"id"
			]
		},
		"uniques": [
			{
				"name": "taxonomies_name_slug_locale_unique",
				"columns": [
					"name",
					"slug",
					"locale"
				]
			}
		],
		"fks": [
			{
				"name": "taxonomies_parent_fk",
				"columns": [
					"parent_id"
				],
				"targetTable": "taxonomies",
				"targetColumns": [
					"id"
				]
			}
		]
	}
];

export const MSSQL_BASELINE_INDEXES: readonly MssqlIndexSpec[] = [
	{
		"name": "idx_404_log_last_seen",
		"table": "_emdash_404_log",
		"columns": [
			"last_seen_at"
		],
		"unique": false
	},
	{
		"name": "idx_404_log_path_unique",
		"table": "_emdash_404_log",
		"columns": [
			"path"
		],
		"unique": true
	},
	{
		"name": "idx_404_log_created",
		"table": "_emdash_404_log",
		"columns": [
			"created_at"
		],
		"unique": false
	},
	{
		"name": "idx_api_tokens_user_id",
		"table": "_emdash_api_tokens",
		"columns": [
			"user_id"
		],
		"unique": false
	},
	{
		"name": "idx_api_tokens_token_hash",
		"table": "_emdash_api_tokens",
		"columns": [
			"token_hash"
		],
		"unique": false
	},
	{
		"name": "idx_auth_codes_expires",
		"table": "_emdash_authorization_codes",
		"columns": [
			"expires_at"
		],
		"unique": false
	},
	{
		"name": "idx_block_type_versions_type",
		"table": "_emdash_block_type_versions",
		"columns": [
			"block_type_id"
		],
		"unique": false
	},
	{
		"name": "idx_block_type_versions_type_version",
		"table": "_emdash_block_type_versions",
		"columns": [
			"block_type_id",
			"version"
		],
		"unique": true
	},
	{
		"name": "idx__emdash_byline_field_group_values_field",
		"table": "_emdash_byline_field_group_values",
		"columns": [
			"field_id"
		],
		"unique": false
	},
	{
		"name": "idx__emdash_byline_field_group_values_group",
		"table": "_emdash_byline_field_group_values",
		"columns": [
			"translation_group"
		],
		"unique": false
	},
	{
		"name": "idx__emdash_byline_field_values_field",
		"table": "_emdash_byline_field_values",
		"columns": [
			"field_id"
		],
		"unique": false
	},
	{
		"name": "idx__emdash_byline_field_values_byline",
		"table": "_emdash_byline_field_values",
		"columns": [
			"byline_id"
		],
		"unique": false
	},
	{
		"name": "idx__emdash_byline_fields_sort_order",
		"table": "_emdash_byline_fields",
		"columns": [
			"sort_order"
		],
		"unique": false
	},
	{
		"name": "idx_bylines_group_locale_unique",
		"table": "_emdash_bylines",
		"columns": [
			"translation_group",
			"locale"
		],
		"unique": true,
		"where": "translation_group IS NOT NULL"
	},
	{
		"name": "idx__emdash_bylines_translation_group",
		"table": "_emdash_bylines",
		"columns": [
			"translation_group"
		],
		"unique": false
	},
	{
		"name": "idx__emdash_bylines_locale",
		"table": "_emdash_bylines",
		"columns": [
			"locale"
		],
		"unique": false
	},
	{
		"name": "idx_bylines_user_id_locale_unique",
		"table": "_emdash_bylines",
		"columns": [
			"user_id",
			"locale"
		],
		"unique": true,
		"where": "user_id IS NOT NULL"
	},
	{
		"name": "idx_bylines_display_name",
		"table": "_emdash_bylines",
		"columns": [
			"display_name"
		],
		"unique": false
	},
	{
		"name": "idx_bylines_slug",
		"table": "_emdash_bylines",
		"columns": [
			"slug"
		],
		"unique": false
	},
	{
		"name": "idx_comment_reactions_voter",
		"table": "_emdash_comment_reactions",
		"columns": [
			"voter_hash",
			"created_at"
		],
		"unique": false
	},
	{
		"name": "idx_comment_reactions_comment",
		"table": "_emdash_comment_reactions",
		"columns": [
			"comment_id"
		],
		"unique": false
	},
	{
		"name": "idx_comment_reactions_unique",
		"table": "_emdash_comment_reactions",
		"columns": [
			"comment_id",
			"voter_hash",
			"reaction"
		],
		"unique": true
	},
	{
		"name": "idx_comments_content_order",
		"table": "_emdash_comments",
		"columns": [
			"collection",
			"content_id",
			"status",
			"created_at",
			"id"
		],
		"unique": false
	},
	{
		"name": "idx_comments_trash",
		"table": "_emdash_comments",
		"columns": [
			"id"
		],
		"unique": false,
		"where": "status = 'trash'"
	},
	{
		"name": "idx_comments_spam",
		"table": "_emdash_comments",
		"columns": [
			"id"
		],
		"unique": false,
		"where": "status = 'spam'"
	},
	{
		"name": "idx_comments_approved",
		"table": "_emdash_comments",
		"columns": [
			"id"
		],
		"unique": false,
		"where": "status = 'approved'"
	},
	{
		"name": "idx_comments_pending",
		"table": "_emdash_comments",
		"columns": [
			"id"
		],
		"unique": false,
		"where": "status = 'pending'"
	},
	{
		"name": "idx_comments_author_user",
		"table": "_emdash_comments",
		"columns": [
			"author_user_id"
		],
		"unique": false
	},
	{
		"name": "idx_comments_author_email",
		"table": "_emdash_comments",
		"columns": [
			"author_email"
		],
		"unique": false
	},
	{
		"name": "idx_comments_status",
		"table": "_emdash_comments",
		"columns": [
			"status",
			"created_at"
		],
		"unique": false
	},
	{
		"name": "idx_comments_parent",
		"table": "_emdash_comments",
		"columns": [
			"parent_id"
		],
		"unique": false
	},
	{
		"name": "idx_content_bylines_byline",
		"table": "_emdash_content_bylines",
		"columns": [
			"byline_id"
		],
		"unique": false
	},
	{
		"name": "idx_content_bylines_content",
		"table": "_emdash_content_bylines",
		"columns": [
			"collection_slug",
			"content_id",
			"sort_order"
		],
		"unique": false
	},
	{
		"name": "idx__emdash_content_references_relation",
		"table": "_emdash_content_references",
		"columns": [
			"relation_id"
		],
		"unique": false
	},
	{
		"name": "idx__emdash_content_references_child",
		"table": "_emdash_content_references",
		"columns": [
			"child_group",
			"relation_id"
		],
		"unique": false
	},
	{
		"name": "idx__emdash_content_references_parent",
		"table": "_emdash_content_references",
		"columns": [
			"parent_group",
			"relation_id",
			"sort_order"
		],
		"unique": false
	},
	{
		"name": "idx_cron_tasks_plugin",
		"table": "_emdash_cron_tasks",
		"columns": [
			"plugin_id"
		],
		"unique": false
	},
	{
		"name": "idx_cron_tasks_due",
		"table": "_emdash_cron_tasks",
		"columns": [
			"enabled",
			"status",
			"next_run_at"
		],
		"unique": false
	},
	{
		"name": "idx_editorial_comments_author_id",
		"table": "_emdash_editorial_comments",
		"columns": [
			"author_id"
		],
		"unique": false
	},
	{
		"name": "idx_editorial_comments_thread",
		"table": "_emdash_editorial_comments",
		"columns": [
			"thread_id",
			"created_at"
		],
		"unique": false
	},
	{
		"name": "idx_editorial_threads_resolved_by",
		"table": "_emdash_editorial_threads",
		"columns": [
			"resolved_by"
		],
		"unique": false
	},
	{
		"name": "idx_editorial_threads_created_by",
		"table": "_emdash_editorial_threads",
		"columns": [
			"created_by"
		],
		"unique": false
	},
	{
		"name": "idx_editorial_threads_entry",
		"table": "_emdash_editorial_threads",
		"columns": [
			"collection",
			"entry_id",
			"status"
		],
		"unique": false
	},
	{
		"name": "idx_emdash_entry_locks_user_id",
		"table": "_emdash_entry_locks",
		"columns": [
			"user_id"
		],
		"unique": false
	},
	{
		"name": "idx_fields_sort",
		"table": "_emdash_fields",
		"columns": [
			"collection_id",
			"sort_order"
		],
		"unique": false
	},
	{
		"name": "idx_fields_collection",
		"table": "_emdash_fields",
		"columns": [
			"collection_id"
		],
		"unique": false
	},
	{
		"name": "idx_fields_collection_slug",
		"table": "_emdash_fields",
		"columns": [
			"collection_id",
			"slug"
		],
		"unique": true
	},
	{
		"name": "idx_media_upload_attempts_status_created_at",
		"table": "_emdash_media_upload_attempts",
		"columns": [
			"status",
			"created_at"
		],
		"unique": false
	},
	{
		"name": "idx_media_upload_attempts_media_id",
		"table": "_emdash_media_upload_attempts",
		"columns": [
			"media_id"
		],
		"unique": false
	},
	{
		"name": "idx__emdash_media_usage_source_cursor",
		"table": "_emdash_media_usage",
		"columns": [
			"source_key",
			"id"
		],
		"unique": false
	},
	{
		"name": "idx__emdash_media_usage_cleanup_scan",
		"table": "_emdash_media_usage",
		"columns": [
			"created_at",
			"id",
			"source_key",
			"generation"
		],
		"unique": false
	},
	{
		"name": "idx__emdash_media_usage_media_source_generation",
		"table": "_emdash_media_usage",
		"columns": [
			"media_id",
			"source_key",
			"generation"
		],
		"unique": false
	},
	{
		"name": "idx__emdash_media_usage_source_generation",
		"table": "_emdash_media_usage",
		"columns": [
			"source_key",
			"generation"
		],
		"unique": false
	},
	{
		"name": "idx__emdash_media_usage_provider_asset",
		"table": "_emdash_media_usage",
		"columns": [
			"provider",
			"provider_asset_id"
		],
		"unique": false
	},
	{
		"name": "idx__emdash_media_usage_unique_occurrence",
		"table": "_emdash_media_usage",
		"columns": [
			"source_key",
			"generation",
			"field_path",
			"occurrence_index"
		],
		"unique": true
	},
	{
		"name": "idx__emdash_media_usage_collection_deletions_operator",
		"table": "_emdash_media_usage_collection_deletions",
		"columns": [
			"state",
			"updated_at",
			"collection_id"
		],
		"unique": false
	},
	{
		"name": "idx__emdash_media_usage_collection_deletions_lease",
		"table": "_emdash_media_usage_collection_deletions",
		"columns": [
			"state",
			"lease_expires_at",
			"updated_at",
			"collection_id"
		],
		"unique": false
	},
	{
		"name": "idx__emdash_media_usage_collection_deletions_due",
		"table": "_emdash_media_usage_collection_deletions",
		"columns": [
			"state",
			"next_attempt_at",
			"updated_at",
			"collection_id"
		],
		"unique": false
	},
	{
		"name": "idx__emdash_media_usage_generation_writes_expiry",
		"table": "_emdash_media_usage_generation_writes",
		"columns": [
			"expires_at",
			"lease_token"
		],
		"unique": false
	},
	{
		"name": "idx__emdash_media_usage_status_reconciliation",
		"table": "_emdash_media_usage_index_status",
		"columns": [
			"adapter_id",
			"scope_type",
			"capture_state",
			"reconciliation_required",
			"collection_id"
		],
		"unique": false
	},
	{
		"name": "idx__emdash_media_usage_status_collection",
		"table": "_emdash_media_usage_index_status",
		"columns": [
			"adapter_id",
			"scope_type",
			"collection_id"
		],
		"unique": true
	},
	{
		"name": "idx__emdash_media_usage_index_status_status",
		"table": "_emdash_media_usage_index_status",
		"columns": [
			"adapter_id",
			"status"
		],
		"unique": false
	},
	{
		"name": "idx__emdash_media_usage_reconciliations_failed",
		"table": "_emdash_media_usage_reconciliations",
		"columns": [
			"state",
			"updated_at",
			"collection_id"
		],
		"unique": false
	},
	{
		"name": "idx__emdash_media_usage_reconciliations_lease",
		"table": "_emdash_media_usage_reconciliations",
		"columns": [
			"state",
			"lease_expires_at",
			"updated_at",
			"collection_id"
		],
		"unique": false
	},
	{
		"name": "idx__emdash_media_usage_reconciliations_due",
		"table": "_emdash_media_usage_reconciliations",
		"columns": [
			"state",
			"next_attempt_at",
			"updated_at",
			"collection_id"
		],
		"unique": false
	},
	{
		"name": "idx__emdash_media_usage_sources_collection_cursor",
		"table": "_emdash_media_usage_sources",
		"columns": [
			"source_type",
			"collection_id",
			"source_key"
		],
		"unique": false
	},
	{
		"name": "idx__emdash_media_usage_sources_identity",
		"table": "_emdash_media_usage_sources",
		"columns": [
			"source_type",
			"collection_id",
			"content_id",
			"source_variant"
		],
		"unique": false
	},
	{
		"name": "idx__emdash_media_usage_sources_fingerprint",
		"table": "_emdash_media_usage_sources",
		"columns": [
			"source_fingerprint"
		],
		"unique": false
	},
	{
		"name": "idx__emdash_media_usage_sources_completeness",
		"table": "_emdash_media_usage_sources",
		"columns": [
			"source_type",
			"collection_slug",
			"source_completeness"
		],
		"unique": false
	},
	{
		"name": "idx__emdash_media_usage_sources_translation_group",
		"table": "_emdash_media_usage_sources",
		"columns": [
			"collection_slug",
			"translation_group"
		],
		"unique": false
	},
	{
		"name": "idx__emdash_media_usage_sources_deleted",
		"table": "_emdash_media_usage_sources",
		"columns": [
			"content_deleted_at"
		],
		"unique": false
	},
	{
		"name": "idx__emdash_media_usage_sources_locale",
		"table": "_emdash_media_usage_sources",
		"columns": [
			"collection_slug",
			"locale"
		],
		"unique": false
	},
	{
		"name": "idx__emdash_media_usage_sources_variant",
		"table": "_emdash_media_usage_sources",
		"columns": [
			"source_type",
			"source_variant"
		],
		"unique": false
	},
	{
		"name": "idx__emdash_media_usage_sources_content",
		"table": "_emdash_media_usage_sources",
		"columns": [
			"source_type",
			"collection_slug",
			"content_id"
		],
		"unique": false
	},
	{
		"name": "idx__emdash_media_usage_work_operator",
		"table": "_emdash_media_usage_work",
		"columns": [
			"collection_id",
			"state",
			"updated_at",
			"content_id"
		],
		"unique": false
	},
	{
		"name": "idx__emdash_media_usage_work_lease",
		"table": "_emdash_media_usage_work",
		"columns": [
			"state",
			"lease_expires_at",
			"collection_id",
			"content_id"
		],
		"unique": false
	},
	{
		"name": "idx__emdash_media_usage_work_due",
		"table": "_emdash_media_usage_work",
		"columns": [
			"state",
			"next_attempt_at",
			"updated_at",
			"collection_id",
			"content_id"
		],
		"unique": false
	},
	{
		"name": "idx__emdash_menu_items_translation_group",
		"table": "_emdash_menu_items",
		"columns": [
			"translation_group"
		],
		"unique": false
	},
	{
		"name": "idx__emdash_menu_items_locale",
		"table": "_emdash_menu_items",
		"columns": [
			"locale"
		],
		"unique": false
	},
	{
		"name": "idx_menu_items_parent",
		"table": "_emdash_menu_items",
		"columns": [
			"parent_id"
		],
		"unique": false
	},
	{
		"name": "idx_menu_items_menu",
		"table": "_emdash_menu_items",
		"columns": [
			"menu_id",
			"sort_order"
		],
		"unique": false
	},
	{
		"name": "idx__emdash_menus_translation_group",
		"table": "_emdash_menus",
		"columns": [
			"translation_group"
		],
		"unique": false
	},
	{
		"name": "idx__emdash_menus_locale",
		"table": "_emdash_menus",
		"columns": [
			"locale"
		],
		"unique": false
	},
	{
		"name": "idx_oauth_tokens_expires",
		"table": "_emdash_oauth_tokens",
		"columns": [
			"expires_at"
		],
		"unique": false
	},
	{
		"name": "idx_oauth_tokens_user_id",
		"table": "_emdash_oauth_tokens",
		"columns": [
			"user_id"
		],
		"unique": false
	},
	{
		"name": "idx_rate_limits_window",
		"table": "_emdash_rate_limits",
		"columns": [
			"window"
		],
		"unique": false
	},
	{
		"name": "idx_emdash_redirect_generation_artifacts_digest",
		"table": "_emdash_redirect_generation_artifacts",
		"columns": [
			"digest"
		],
		"unique": false
	},
	{
		"name": "idx_redirects_managed_source",
		"table": "_emdash_redirects",
		"columns": [
			"source"
		],
		"unique": true,
		"where": "source_guard = 1"
	},
	{
		"name": "idx_redirects_group",
		"table": "_emdash_redirects",
		"columns": [
			"group_name"
		],
		"unique": false
	},
	{
		"name": "idx_redirects_enabled",
		"table": "_emdash_redirects",
		"columns": [
			"enabled"
		],
		"unique": false
	},
	{
		"name": "idx_redirects_source",
		"table": "_emdash_redirects",
		"columns": [
			"source"
		],
		"unique": false
	},
	{
		"name": "idx__emdash_relations_child_collection",
		"table": "_emdash_relations",
		"columns": [
			"child_collection"
		],
		"unique": false
	},
	{
		"name": "idx__emdash_relations_parent_collection",
		"table": "_emdash_relations",
		"columns": [
			"parent_collection"
		],
		"unique": false
	},
	{
		"name": "idx_revision_prune_queue_revision_id",
		"table": "_emdash_revision_prune_queue",
		"columns": [
			"revision_id"
		],
		"unique": false
	},
	{
		"name": "idx_sections_source",
		"table": "_emdash_sections",
		"columns": [
			"source"
		],
		"unique": false
	},
	{
		"name": "idx_emdash_seo_collection",
		"table": "_emdash_seo",
		"columns": [
			"collection"
		],
		"unique": false
	},
	{
		"name": "idx__emdash_taxonomy_defs_translation_group",
		"table": "_emdash_taxonomy_defs",
		"columns": [
			"translation_group"
		],
		"unique": false
	},
	{
		"name": "idx__emdash_taxonomy_defs_locale",
		"table": "_emdash_taxonomy_defs",
		"columns": [
			"locale"
		],
		"unique": false
	},
	{
		"name": "idx__emdash_transfer_approvals_operation",
		"table": "_emdash_transfer_approvals",
		"columns": [
			"operation_id"
		],
		"unique": false
	},
	{
		"name": "idx__emdash_transfer_approvals_status_created",
		"table": "_emdash_transfer_approvals",
		"columns": [
			"status",
			"created_at",
			"id"
		],
		"unique": false
	},
	{
		"name": "idx__emdash_transfer_approvals_user_status",
		"table": "_emdash_transfer_approvals",
		"columns": [
			"user_id",
			"status",
			"created_at"
		],
		"unique": false
	},
	{
		"name": "idx__emdash_transfer_identity_map_origin",
		"table": "_emdash_transfer_identity_map",
		"columns": [
			"origin_site_id",
			"entity_kind",
			"portable_id"
		],
		"unique": false
	},
	{
		"name": "idx__emdash_transfer_identity_map_target",
		"table": "_emdash_transfer_identity_map",
		"columns": [
			"operation_id",
			"entity_kind",
			"target_id"
		],
		"unique": false
	},
	{
		"name": "idx__emdash_transfer_media_blobs_sha256",
		"table": "_emdash_transfer_media_blobs",
		"columns": [
			"operation_id",
			"sha256"
		],
		"unique": false
	},
	{
		"name": "idx__emdash_transfer_operations_created_by",
		"table": "_emdash_transfer_operations",
		"columns": [
			"created_by"
		],
		"unique": false
	},
	{
		"name": "idx__emdash_transfer_operations_uncollected",
		"table": "_emdash_transfer_operations",
		"columns": [
			"staging_collected_at",
			"state",
			"updated_at"
		],
		"unique": false
	},
	{
		"name": "idx__emdash_transfer_operations_expires",
		"table": "_emdash_transfer_operations",
		"columns": [
			"state",
			"expires_at"
		],
		"unique": false
	},
	{
		"name": "idx__emdash_transfer_operations_kind_state",
		"table": "_emdash_transfer_operations",
		"columns": [
			"kind",
			"state",
			"created_at"
		],
		"unique": false
	},
	{
		"name": "idx__emdash_transfer_operations_idempotency",
		"table": "_emdash_transfer_operations",
		"columns": [
			"created_by",
			"kind",
			"idempotency_key"
		],
		"unique": true
	},
	{
		"name": "idx__emdash_transfer_package_index_parent",
		"table": "_emdash_transfer_package_index",
		"columns": [
			"operation_id",
			"kind",
			"parent_id"
		],
		"unique": false
	},
	{
		"name": "idx__emdash_transfer_package_index_name",
		"table": "_emdash_transfer_package_index",
		"columns": [
			"operation_id",
			"kind",
			"name_key"
		],
		"unique": false
	},
	{
		"name": "idx__emdash_transfer_package_index_group",
		"table": "_emdash_transfer_package_index",
		"columns": [
			"operation_id",
			"kind",
			"group_id"
		],
		"unique": false
	},
	{
		"name": "idx__emdash_transfer_staged_files_state",
		"table": "_emdash_transfer_staged_files",
		"columns": [
			"operation_id",
			"state",
			"path"
		],
		"unique": false
	},
	{
		"name": "idx_widgets_area",
		"table": "_emdash_widgets",
		"columns": [
			"area_id",
			"sort_order"
		],
		"unique": false
	},
	{
		"name": "idx_plugin_state_registry",
		"table": "_plugin_state",
		"columns": [
			"source"
		],
		"unique": false,
		"where": "source = 'registry'"
	},
	{
		"name": "idx_plugin_state_source",
		"table": "_plugin_state",
		"columns": [
			"source"
		],
		"unique": false,
		"where": "source = 'marketplace'"
	},
	{
		"name": "idx_plugin_storage_list",
		"table": "_plugin_storage",
		"columns": [
			"plugin_id",
			"collection",
			"created_at"
		],
		"unique": false
	},
	{
		"name": "idx_audit_resource",
		"table": "audit_logs",
		"columns": [
			"resource_type",
			"resource_id"
		],
		"unique": false
	},
	{
		"name": "idx_audit_timestamp",
		"table": "audit_logs",
		"columns": [
			"timestamp"
		],
		"unique": false
	},
	{
		"name": "idx_audit_action",
		"table": "audit_logs",
		"columns": [
			"action"
		],
		"unique": false
	},
	{
		"name": "idx_audit_actor",
		"table": "audit_logs",
		"columns": [
			"actor_id"
		],
		"unique": false
	},
	{
		"name": "idx_auth_challenges_expires",
		"table": "auth_challenges",
		"columns": [
			"expires_at"
		],
		"unique": false
	},
	{
		"name": "idx_auth_tokens_email",
		"table": "auth_tokens",
		"columns": [
			"email"
		],
		"unique": false
	},
	{
		"name": "idx_content_taxonomies_group_lookup",
		"table": "content_taxonomies",
		"columns": [
			"taxonomy_id",
			"collection",
			"entry_id"
		],
		"unique": false
	},
	{
		"name": "idx_content_taxonomies_term",
		"table": "content_taxonomies",
		"columns": [
			"taxonomy_id"
		],
		"unique": false
	},
	{
		"name": "idx_credentials_user",
		"table": "credentials",
		"columns": [
			"user_id"
		],
		"unique": false
	},
	{
		"name": "idx_media_folder_id",
		"table": "media",
		"columns": [
			"folder_id"
		],
		"unique": false
	},
	{
		"name": "idx_media_storage_key",
		"table": "media",
		"columns": [
			"storage_key"
		],
		"unique": false
	},
	{
		"name": "idx_media_created_at",
		"table": "media",
		"columns": [
			"created_at"
		],
		"unique": false
	},
	{
		"name": "idx_media_filename",
		"table": "media",
		"columns": [
			"filename"
		],
		"unique": false
	},
	{
		"name": "idx_media_mime_type",
		"table": "media",
		"columns": [
			"mime_type"
		],
		"unique": false
	},
	{
		"name": "idx_media_status",
		"table": "media",
		"columns": [
			"status"
		],
		"unique": false
	},
	{
		"name": "idx_media_content_hash",
		"table": "media",
		"columns": [
			"content_hash"
		],
		"unique": false
	},
	{
		"name": "idx_oauth_accounts_user",
		"table": "oauth_accounts",
		"columns": [
			"user_id"
		],
		"unique": false
	},
	{
		"name": "idx_options_name_nocase",
		"table": "options",
		"columns": [
			"name"
		],
		"unique": false
	},
	{
		"name": "idx_revisions_entry",
		"table": "revisions",
		"columns": [
			"collection",
			"entry_id"
		],
		"unique": false
	},
	{
		"name": "idx_taxonomies_translation_group_locale_unique",
		"table": "taxonomies",
		"columns": [
			"translation_group",
			"locale"
		],
		"unique": true,
		"where": "translation_group IS NOT NULL"
	},
	{
		"name": "idx_taxonomies_name_locale",
		"table": "taxonomies",
		"columns": [
			"name",
			"locale"
		],
		"unique": false
	},
	{
		"name": "idx_taxonomies_parent",
		"table": "taxonomies",
		"columns": [
			"parent_id"
		],
		"unique": false
	},
	{
		"name": "idx_taxonomies_translation_group",
		"table": "taxonomies",
		"columns": [
			"translation_group"
		],
		"unique": false
	},
	{
		"name": "idx_taxonomies_locale",
		"table": "taxonomies",
		"columns": [
			"locale"
		],
		"unique": false
	},
	{
		"name": "idx_users_disabled",
		"table": "users",
		"columns": [
			"disabled"
		],
		"unique": false
	},
	{
		"name": "idx_users_email",
		"table": "users",
		"columns": [
			"email"
		],
		"unique": false
	}
];

function columnType(type: string) {
	if (type === "integer") return "integer";
	if (type === "bigint") return "bigint";
	if (type === "real") return "real";
	if (type === "blob") return sql`varbinary(max)`;
	if (type === "nvarchar(max)") return sql`nvarchar(max)`;
	if (type === "varchar(34)") return sql`varchar(34)`;
	return sql.raw(type);
}

export async function createMssqlBaselineSchema(db: Kysely<unknown>): Promise<void> {
	for (const table of MSSQL_BASELINE_TABLES) {
		let builder = db.schema.createTable(table.name);
		for (const column of table.cols) {
			builder = builder.addColumn(column.name, columnType(column.mssqlType), (col) => {
				let result = col;
				if (column.notNull || column.pk) result = result.notNull();
				if (column.default?.kind === "timestamp") {
					result = result.defaultTo(sql`(convert(varchar(33), sysutcdatetime(), 126) + 'Z')`);
				} else if (column.default?.kind === "literal") {
					result = result.defaultTo(column.default.value);
				}
				return result;
			});
		}
		if (table.pk.columns.length > 0) {
			builder = builder.addPrimaryKeyConstraint(table.pk.name, table.pk.columns as never);
		}
		for (const unique of table.uniques) {
			builder = builder.addUniqueConstraint(unique.name, unique.columns as never);
		}
		for (const fk of table.fks) {
			builder = builder.addForeignKeyConstraint(
				fk.name,
				fk.columns as never,
				fk.targetTable,
				fk.targetColumns as never,
				(cb) => {
					let result = cb;
					if (fk.onDelete) result = result.onDelete(fk.onDelete as "cascade" | "set null");
					if (fk.onUpdate) result = result.onUpdate(fk.onUpdate as "cascade" | "set null");
					return result;
				},
			);
		}
		await builder.execute();
	}
	for (const index of MSSQL_BASELINE_INDEXES) {
		let builder = db.schema.createIndex(index.name).on(index.table).columns(index.columns as never);
		if (index.unique) builder = builder.unique();
		if (index.where) builder = builder.where(sql.raw(index.where.replaceAll("COLLATE NOCASE", "")));
		await builder.execute();
	}
	await sql`
		INSERT INTO _emdash_media_usage_activation (task_key, state)
		VALUES (${"incremental_capture"}, ${"expanded"})
	`.execute(db);
	await sql`
		INSERT INTO _emdash_media_usage_cleanup (task_key, next_eligible_at)
		VALUES (${"projection_gc"}, ${"1970-01-01T00:00:00.000Z"})
	`.execute(db);
	await sql`
		INSERT INTO _emdash_redirect_state (id, revision, generation, generation_revision, repair_expires_at)
		VALUES (1, 0, NULL, -1, 0)
	`.execute(db);
	await sql`
		INSERT INTO _emdash_redirect_write_lock (id, token, expires_at, generation)
		VALUES (1, ${""}, 0, 0)
	`.execute(db);
	await sql`
		INSERT INTO _emdash_taxonomy_defs
			(id, name, label, label_singular, hierarchical, collections, locale, translation_group)
		VALUES
			(${"taxdef_category"}, ${"category"}, ${"Categories"}, ${"Category"}, 1, ${JSON.stringify(["posts"])}, ${"en"}, ${"taxdef_category"}),
			(${"taxdef_tag"}, ${"tag"}, ${"Tags"}, ${"Tag"}, 0, ${JSON.stringify(["posts"])}, ${"en"}, ${"taxdef_tag"})
	`.execute(db);
	await sql`
		INSERT INTO _emdash_taxonomy_def_groups (id, name, hierarchical, collections)
		VALUES
			(${"taxdef_category"}, ${"category"}, 1, ${JSON.stringify(["posts"])}),
			(${"taxdef_tag"}, ${"tag"}, 0, ${JSON.stringify(["posts"])})
	`.execute(db);
	await sql`
		INSERT INTO options (name, value, revision)
		VALUES (${"byline_fields_version"}, ${"0"}, ${"0"})
	`.execute(db);
}
