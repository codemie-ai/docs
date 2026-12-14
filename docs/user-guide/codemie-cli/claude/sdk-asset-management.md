---
id: sdk-cli-reference
title: SDK CLI Reference
sidebar_label: SDK CLI Reference
sidebar_position: 6
pagination_prev: user-guide/codemie-cli/claude/codemie-claude
pagination_next: null
---

# SDK CLI Reference

Reference for `codemie sdk` commands. These commands are invoked automatically by the
[`codemie-sdk` skill](./codemie-claude-skills.md) when you describe what you need in Claude
Code, or you can run them directly in the terminal.

## Common Flags

| Flag                | Description                                                                             |
| ------------------- | --------------------------------------------------------------------------------------- |
| `--json`            | Output as JSON instead of a formatted table (read commands such as `list` and `get`)    |
| `--data '<json>'`   | Pass creation/update payload inline                                                     |
| `--json <file>`     | Pass creation/update payload from a file (input payload, not an output mode)            |
| `--format json`     | Output JSON on stdout (workflows commands only; equivalent to `--json` on `list`/`get`) |
| `--search <text>`   | Filter results by name                                                                  |
| `--projects <name>` | Filter results by project                                                               |
| `--page <n>`        | Page number (0-indexed)                                                                 |
| `--per-page <n>`    | Results per page                                                                        |

:::tip
All asset IDs are UUIDs, e.g. `bc1a4b75-955c-48a5-b26d-bf702c1fee5d`. After creating an
asset, use `list --search` to find its ID.
:::

:::warning
**Update replaces arrays and objects in full.** If you update a field like `context` or
`toolkits`, the value you provide replaces the entire field — it is not merged. To add
items without losing existing ones, fetch the current state first (`get <id> --json`),
merge locally, then send the full updated value.
:::

## Assistants

```bash
codemie sdk assistants list [--scope visible_to_user|marketplace] [--search <text>] [--projects <name>] [--page <n>] [--per-page <n>] [--json]
codemie sdk assistants get <id> [--json]
codemie sdk assistants get-tools [--json]
codemie sdk assistants create --data '<json>' | --json <file>
codemie sdk assistants update <id> --data '<json>' | --json <file>
codemie sdk assistants delete <id>
```

**Required fields on create:** `name`, `project`, `system_prompt`

**Create example:**

```bash
codemie sdk assistants create --data '{
  "name": "Code Reviewer",
  "project": "Engineering",
  "system_prompt": "You are a senior engineer performing code reviews. Focus on correctness, security, and performance.",
  "llm_model_type": "claude-sonnet-5-5",
  "shared_with_project": true
}'
```

:::warning
`skip_integration_validation: true` skips the check of toolkit integration credentials. When
Marketplace management is enabled on the platform (`MARKETPLACE_MANAGEMENT_ENABLED`), only
[Platform Admins](../../getting-started/glossary.md#platform-admin) and Maintainers can use it
(see [Roles and access control](../../../admin/security/roles-rbac.md)). Project Admin rights in
your own project are not enough. For other users, create returns 403 and the CLI
shows the generic message "Authorization error: You do not have permission to create assistant."
Remove the field from the JSON, or create the required integrations in the project first.
:::

**List scopes:**

| Scope                       | Returns                       |
| --------------------------- | ----------------------------- |
| `visible_to_user` (default) | Assistants accessible to you  |
| `marketplace`               | Publicly published assistants |

:::tip
Use `get-tools` to see all available tools and toolkit IDs that can be attached to an
assistant.
:::

### Assistant Categories

Assistant categories are labels for organizing assistants in the marketplace. Creating and
managing them requires admin access.

```bash
codemie sdk assistant-categories list [--paginated] [--page <n>] [--per-page <n>] [--json]
codemie sdk assistant-categories get <id> [--json]
codemie sdk assistant-categories create --data '<json>' | --json <file>
codemie sdk assistant-categories update <id> --data '<json>' | --json <file>
codemie sdk assistant-categories delete <id>
```

**Required fields on create:** `name` (1–255 chars)

**Create example:**

```bash
codemie sdk assistant-categories create --data '{"name":"DevOps","description":"Assistants for CI/CD, deployment, and infrastructure tasks"}'
```

**Assign categories to an assistant:**

```bash
# Get category IDs
codemie sdk assistant-categories list --json | jq -r '.[] | "\(.id) \(.name)"'

# Set categories on an assistant
codemie sdk assistants update <assistant-id> --data '{"categories":["<category-id>"]}'
```

## Workflows

```bash
codemie sdk workflows list [--search <text>] [--projects <name>] [--page <n>] [--per-page <n>] [--json | --format json]
codemie sdk workflows get <id> [--json | --format json]
codemie sdk workflows create (--data '<json>' | --json <file>) [--config path/to/config.yaml] [--format json]
codemie sdk workflows update <id> (--data '<json>' | --json <file>) [--config path/to/config.yaml] [--format json]
codemie sdk workflows validate --config path/to/config.yaml [--project <name>] [--data '<json>' | --json <file>] [--format json]
codemie sdk workflows delete <id>
```

**Required fields on create:** `name`, `project`, and the workflow YAML. Supply the YAML as a file
with `--config` or as a `yaml_config` string inside `--data` / `--json <file>`. `mode` is always
sent as `Sequential`, and `shared` defaults to `false`.

**YAML input precedence:** A non-empty `--config` file takes precedence over `yaml_config` in the
metadata. On `update`, omitting both leaves the stored YAML unchanged. On `validate`, `--config` is
always sent (even if empty) and `yaml_config` in the metadata is ignored.

**JSON output:** `list` and `get` accept either `--json` or `--format json`. On `validate`,
`create`, and `update`, `--json <file>` provides the metadata payload, so use `--format json` for
JSON output.

**Create example:**

```bash
codemie sdk workflows create \
  --data '{"name":"review-pipeline","project":"Engineering","shared":true}' \
  --config path/to/workflow.yaml
```

### Validate a workflow

`validate` runs platform validation against a local workflow YAML file without saving it.

```bash
codemie sdk workflows validate --config workflow.yaml --project Engineering
codemie sdk workflows validate --config workflow.yaml --project Engineering --format json
```

- **Required inputs:** `--config` and a project (passed via `--project` or as `project` in
  `--data` / `--json <file>`; `--project` takes precedence). `name` and `description` are optional.
- **Scope:** Checks the file as a new `Sequential` workflow, so results can differ from `update`.
  It does not run the category, guardrail, autonomous-mode, or access checks performed by `create`.
- **Workflow contracts:** The CLI forwards contract keys in the YAML (`save_validation`,
  `runtime_validation`, `require_input_contracts`, `input_schema`, `output_schema`) directly to the
  platform. For key definitions, validation modes, and coverage rules, see
  [Workflow States — Input contracts](../../workflows/configuration/workflow-states.md#input-contracts-input_schema),
  [Validation modes and required coverage](../../workflows/configuration/workflow-states.md#validation-modes-and-required-coverage),
  and [Contract coverage](../../workflows/configuration/workflow-states.md#contract-coverage).

**Sample output** (running `validate` on the
[workflow contracts example](../../workflows/configuration/examples.md#116-example-workflow-with-input-and-output-contracts)
with contract linking enabled on the platform):

```text
✓ No errors found; 1 warning(s).
WARNING [state analyze-ticket] 'ticket_text' needed by state 'analyze-ticket' is optional or nullable at its source. Produced by 'initial_input'.
  producers: initial_input; sources checked: initial_input
Coverage: 2 of 2 states validated
```

With `--format json`, stdout contains a single JSON object (abridged below; contract warnings may
also include `id` and `config_line`):

```json
{
  "message": "Workflow configuration is valid",
  "warnings": [
    {
      "outcome": "WARNING",
      "state_id": "analyze-ticket",
      "path": "ticket_text",
      "message": "'ticket_text' needed by state 'analyze-ticket' is optional or nullable at its source. Produced by 'initial_input'.",
      "details": "producers: initial_input; sources checked: initial_input",
      "config_path": "task",
      "config_section": "states",
      "kind": "contract_validation"
    }
  ],
  "warnings_truncated": 0,
  "coverage": {
    "validated_states": 2,
    "total_states": 2,
    "uncovered_state_ids": [],
    "analysed": true,
    "cap_reached": false
  }
}
```

- **Text output** prints a status line followed by any `WARNING` / `UNVERIFIED` findings, a
  truncation notice when more than 100 contract warnings are found, and coverage lines
  (`Coverage` and, when applicable, `Uncovered states`). Successful `create` and `update` commands
  print the same warnings and coverage lines after their success message.
- **JSON output** returns `message`, `warnings[]`, `warnings_truncated`, and `coverage` on success.
  On a validation rejection (HTTP 400), it returns `errors[]`, `warnings[]`, `warnings_truncated`,
  and `coverage` (which can be `null`) instead of `message`. Entries in `warnings[]` with `kind`
  `consumer_slot` have no `message` field.

:::info Platform prerequisites and compatibility
Contract warnings and `coverage` require `WORKFLOW_CONTRACT_LINKING_ENABLED` on the platform
(default `false`; see [Platform prerequisite](../../workflows/configuration/workflow-states.md#platform-prerequisite)).
When disabled, `coverage` is omitted (absent coverage is not zero coverage) and the text output
notes that contracts were not checked; malformed `input_schema` definitions are still rejected, and
advisory integration warnings can still appear in `warnings[]`.

On older platforms without the dry-run validation endpoint (HTTP 404 or 405), `validate` exits with
code `1`.
:::

### Exit codes and output streams

Workflow commands exit with `0` on success or `1` on failure.

| Outcome                                                                              | Exit code | Output                                                                           |
| ------------------------------------------------------------------------------------ | --------- | -------------------------------------------------------------------------------- |
| Success (including results with warnings only)                                       | `0`       | Status, warnings, and coverage on stdout (or JSON with `--format json`)          |
| Validation rejection (HTTP 400, including contract and plain validation errors)      | `1`       | Structured report on stderr in text mode, or JSON on stdout with `--format json` |
| Missing or expired sign-in session with `--format json`                              | `1`       | Sign-in error on stderr; stdout empty (never prompts interactively)              |
| Other errors (auth, permissions, 404/405, 5xx, invalid `--format`, network or local) | `1`       | Error message on stderr; stdout empty                                            |

With `--format json`, `validate`, `create`, and `update` never prompt for sign-in—even in an
interactive terminal—so they can run unattended in scripts and CI. Check the exit code before
parsing stdout: `0` returns `message`, a `1` validation rejection returns `errors`, and other `1`
failures leave stdout empty. Invalid `--format` values fail locally before any network call.

## Datasources

Datasources have a **type subcommand** for create and update. The name must match
`^[a-zA-Z0-9][\w-]*$` — no spaces, use hyphens (e.g. `my-wiki`, not `My Wiki`).

```bash
codemie sdk datasources list [--search <text>] [--projects <name>] [--status <status>] [--datasource-types <types>] [--sort-key date|update_date] [--sort-order asc|desc] [--page <n>] [--per-page <n>] [--json]
codemie sdk datasources get <id> [--json]
codemie sdk datasources create <type> --data '<json>' | --json <file>
codemie sdk datasources update <type> <id> --data '<json>' | --json <file>
codemie sdk datasources delete <id>
```

**Supported types:** `confluence`, `jira`, `file`, `code`, `google`, `azure-devops-wiki`,
`azure-devops-work-item`, `xray`, `sharepoint`, `provider`

**Status filter values:** `completed`, `failed`, `fetching`, `in_progress`

**Base fields (required for all types):** `name`, `project_name`

**Type examples:**

```bash
# Confluence — requires a Confluence integration in the project
codemie sdk datasources create confluence --data '{
  "name": "company-wiki",
  "project_name": "Engineering",
  "cql": "space=ENG AND type=page",
  "shared_with_project": true
}'

# Jira — requires a Jira integration in the project
codemie sdk datasources create jira --data '{
  "name": "open-tickets",
  "project_name": "Support",
  "jql": "project=SUP AND status != Done",
  "shared_with_project": true
}'

# Code repository
codemie sdk datasources create code --data '{
  "name": "backend-api",
  "project_name": "Engineering",
  "link": "https://github.com/org/repo",
  "branch": "main",
  "index_type": "code"
}'

# Local files (max 10 files per call)
codemie sdk datasources create file \
  --file ./doc1.pdf --file ./doc2.docx \
  --data '{"name":"team-docs","project_name":"Engineering"}'

# SharePoint — requires a SharePoint integration in the project
codemie sdk datasources create sharepoint --data '{
  "name": "sharepoint-docs",
  "project_name": "Engineering",
  "site_url": "https://company.sharepoint.com/sites/team",
  "include_pages": true,
  "include_documents": true,
  "shared_with_project": true
}'
```

**Update reindex flags** (add to any update payload):

| Flag                  | Description                                        |
| --------------------- | -------------------------------------------------- |
| `skip_reindex`        | Update metadata only — does not trigger reindexing |
| `incremental_reindex` | Only fetch content changed since last run          |
| `full_reindex`        | Discard existing index and re-fetch everything     |
| `resume_indexing`     | Resume a previously interrupted indexing job       |

```bash
# Rename without reindexing
codemie sdk datasources update confluence <id> --data '{
  "name": "new-name",
  "project_name": "Engineering",
  "cql": "space=ENG",
  "skip_reindex": true
}'
```

## Integrations

Integrations store credentials for external services (Jira, Confluence, Git, Azure DevOps,
SharePoint, etc.) used by datasources and assistants.

```bash
codemie sdk integrations list [--setting-type user|project] [--search <text>] [--projects <name>] [--page <n>] [--per-page <n>] [--json]
codemie sdk integrations get <id> [--setting-type user|project] [--json]
codemie sdk integrations get-by-alias <alias> [--setting-type user|project] [--json]
codemie sdk integrations create --data '<json>' | --json <file>
codemie sdk integrations update <id> --data '<json>' | --json <file>
codemie sdk integrations delete <id> [--setting-type user|project]
```

**Required fields on create:** `credential_type`, `project_name`, `credential_values`
(array of `{"key":"...","value":"..."}` pairs — **must include an `alias` key**).

**Setting types:**

| Type             | Scope                                        |
| ---------------- | -------------------------------------------- |
| `user` (default) | Personal — visible only to you               |
| `project`        | Team-shared — visible to all project members |

**Supported `credential_type` values:** `Jira`, `Confluence`, `Git`, `Kubernetes`, `AWS`,
`GCP`, `Azure`, `Keycloak`, `Elastic`, `OpenAPI`, `Plugin`, `FileSystem`, `Scheduler`,
`Webhook`, `Email`, `AzureDevOps`, `Sonar`, `SQL`, `Telegram`, `ZephyrScale`,
`ZephyrSquad`, `ServiceNow`, `DIAL`, `A2A`, `MCP`, `LiteLLM`, `ReportPortal`, `Xray`,
`SharePoint`

**Create example (Jira):**

```bash
codemie sdk integrations create --data '{
  "credential_type": "Jira",
  "project_name": "Engineering",
  "alias": "jira-main",
  "setting_type": "project",
  "credential_values": [
    {"key": "url", "value": "https://company.atlassian.net"},
    {"key": "token", "value": "your-api-token"},
    {"key": "username", "value": "bot@company.com"},
    {"key": "alias", "value": "jira-main"}
  ]
}'
```

:::warning
`credential_values` must always include `{"key": "alias", "value": "<alias>"}`. Omitting
it will cause an API error.

Sensitive credential values are masked as `**********` in all output.
:::

## Skills

```bash
codemie sdk skills list [--scope marketplace|project|project_with_marketplace] [--page <n>] [--per-page <n>] [--json]
codemie sdk skills get <id> [--json]
codemie sdk skills create --data '<json>' | --json <file>
codemie sdk skills update <id> --data '<json>' | --json <file>
codemie sdk skills delete <id>
codemie sdk skills import <file.md> --project <name> [--visibility private|project|public]
codemie sdk skills export <id>
codemie sdk skills attach <assistant-id> <skill-id>
codemie sdk skills detach <assistant-id> <skill-id>
codemie sdk skills list-assistant-skills <assistant-id> [--json]
codemie sdk skills bulk-attach <skill-id> --assistant-ids <id1>,<id2>,...
codemie sdk skills get-assistants <skill-id> [--json]
codemie sdk skills publish <id> [--categories <cat1>,<cat2>]
codemie sdk skills unpublish <id>
codemie sdk skills list-categories [--json]
```

**Required fields on create:** `name` (kebab-case, 3–64 chars), `description`
(10–1000 chars), `content` (markdown, min 100 chars), `project`

**Visibility values:** `private` (default), `project`, `public`

**Create example:**

```bash
codemie sdk skills create --data '{
  "name": "sql-helper",
  "description": "Helps write and optimize SQL queries for common database tasks.",
  "content": "# SQL Helper\n\nYou are an expert in writing SQL queries...",
  "project": "Engineering",
  "visibility": "project"
}'
```

**Import / Export:**

```bash
# Import from a markdown file with YAML front matter
codemie sdk skills import ./my-skill.md --project Engineering --visibility project

# Export a skill to markdown
codemie sdk skills export <id> > my-skill.md
```

The import file must have YAML front matter with `name` and `description`:

```markdown
---
name: my-skill
description: What this skill does
---

# Instructions
...
```

**Publish to marketplace:**

```bash
# Publish with categories (use list-categories to get valid values)
codemie sdk skills list-categories --json
codemie sdk skills publish <id> --categories development,testing
codemie sdk skills unpublish <id>
```

## Hosted Apps

```bash
codemie sdk hosted-apps list [--scope mine|project|marketplace|shared] [--search <text>] [--project <name>] [--json]
codemie sdk hosted-apps get <app-id> [--version <version-id>] [--json]
codemie sdk hosted-apps deploy <path> [--app <app-id>] [--name <name> --description <text> --project <name>] [--spa | --no-spa] [--site-root <dir>] [--entry <file>] [--version <version-id>] [--activate] [--dry-run] [--timeout <seconds>] [--json]
codemie sdk hosted-apps activate <app-id> <version-id>
codemie sdk hosted-apps download <app-id> [--version <version-id>] [--output <path>] [--force]
codemie sdk hosted-apps update <app-id> [--name <name>] [--description <text>] [--etag <etag>]
codemie sdk hosted-apps delete <app-id>
codemie sdk hosted-apps cancel <app-id> <version-id>
codemie sdk hosted-apps uploads [--app <app-id>]
```

**`deploy` path formats**: `.html`/`.htm` file, `.zip` archive, or a local folder (CodeMie Code packs it at the ZIP root). `--name`, `--description`, and `--project` are required when creating a new application; they cannot be passed together with `--app`.

**Validation statuses** (returned under `status` in `--json` output and in `get`):

| Status                    | Meaning                                                                                                                                       |
| ------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------- |
| `accepted`                | Passed. Use `activate` to make the version live.                                                                                              |
| `failed` / `rejected`     | Refused. Run `get <app-id> --version <version-id>` for the full report.                                                                       |
| `awaiting_configuration`  | Multiple roots or entry pages detected. Re-run `deploy` with `--site-root` and `--entry`, passing the same `--version` — no re-upload needed. |
| `upload_failed`           | Upload interrupted. Run `uploads --app <app-id>`, then deploy again with `--app`.                                                             |
| `refused`                 | A platform limit or rule was violated before upload. The output names the limit.                                                              |
| `timeout` / `interrupted` | Outcome unclear. Run `get <app-id>` before deploying again.                                                                                   |

**`list` scopes:**

| Scope         | Returns                                                   |
| ------------- | --------------------------------------------------------- |
| `mine`        | Applications created by the current user                  |
| `project`     | Applications shared with the user's projects              |
| `marketplace` | Applications published for the whole organization         |
| `shared`      | Applications shared with the current user by name or link |

**Deploy example (new application):**

```bash
codemie sdk hosted-apps deploy ./report.html \
  --name "Q3 Summary" \
  --description "Quarterly metrics for the Engineering team" \
  --project "Engineering" \
  --timeout 300 \
  --json
```

**Deploy example (new version, activate immediately):**

```bash
codemie sdk hosted-apps deploy ./report-v2.html --app <app-id> --activate --json
```

**Download example:**

```bash
# Live version
codemie sdk hosted-apps download <app-id>

# Specific version, saved to a named file
codemie sdk hosted-apps download <app-id> --version <version-id> --output ./backup.html --force
```

For a step-by-step deployment workflow, see [Deploy from the Command Line](../../applications/hosted-applications/deploy-from-cli.md).

## LLM Models

List available language and embedding models. Use the `base_name` field when setting
`llm_model_type` on an assistant or `embeddings_model`/`summarization_model` on a
datasource.

```bash
codemie sdk llm list [--json]               # Language models
codemie sdk llm list --embeddings [--json]  # Embedding models
```

## Users

Retrieve your profile and account data, including your user ID, admin status, and the
projects you have access to.

```bash
codemie sdk users me [--json]    # Your profile: user_id, email, is_admin, applications
codemie sdk users data [--json]  # Extended user data
```
