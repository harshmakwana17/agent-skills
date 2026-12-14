# CRM and automation

Support approved HubSpot, Salesforce, Zoho, Zapier, Make, n8n, Slack, Discord, Notion and Google Sheets. Identify direction (one-way, bidirectional, event-triggered), source of truth for each field, record matching keys, contact/consent policy, owner, external tenant/account, expected rate and failure handling. Use stable external IDs and local mappings; do not automatically merge contacts based on ambiguous name/email. Minimize fields and exclude secrets or unrelated user data.

## Mapping contract
| Field | Example rule |
| --- | --- |
| Local contact ID | Stable scoped external key; not display name |
| Full name | Preserve raw value; split only per approved mapping |
| Email | Validate format; preserve verified identity association |
| Address | Separate approved address fields; missing data remains missing |
| Consent | Explicit source and timestamp; never synthesize opt-in |
| Owner | Map authorized team/tenant; reject unknown |

Define normalization, null vs empty behavior, version/timestamp conflicts, deletion/tombstone semantics and duplicate detection. For bidirectional sync tag origin and logical event to prevent feedback loops; don't rely on timestamp alone. Paginate with provider cursor and checkpoint only after durable successful processing. Handle per-record partial failures and reconciliation. For spreadsheets, treat cell text as untrusted, neutralize formula interpretation where intended as literal text and validate export/import format.

## Automations
Prefer sandbox/test workflows and approved sample payloads. Do not create or enable live workflow, trigger real notifications, upload contact lists or modify CRM records without explicit permission. Use scoped tokens, callback authentication, bounded rate and loop guard. Record workflow ID/version, trigger/filter, action, mapping, owner, expected failure, retry policy and disable/recovery method. Never use public unauthenticated webhook URLs for sensitive writes unless designed with appropriate verified authentication.

## Testing
Verify mapping on synthetic records, missing fields, duplicate delivery, stale updates, ownership conflict, rate limit, partial failure, pagination restart and accidental self-trigger. Confirm actual provider sandbox record and local state; mock-only success is not a connected workflow.
