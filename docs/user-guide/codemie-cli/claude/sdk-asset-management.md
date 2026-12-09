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

| Flag                | Description                                                                                                                  |
| ------------------- | ---------------------------------------------------------------------------------------------------------------------------- |
| `--json`            | Bare switch on read commands such as `list`, `get`, `users me` and `users data`: output as JSON instead of a formatted table |
| `--data '<json>'`   | Pass creation/update payload inline                                                                                          |
| `--json <file>`     | Pass creation/update payload from a file (an input file, not an output mode)                                                 |
| `--format json`     | Output mode of workflows commands only: JSON on stdout. Equivalent to bare `--json` on `list` and `get`                      |
| `--search <text>`   | Filter results by name                                                                                                       |
| `--projects <name>` | Filter results by project                                                                                                    |
| `--page <n>`        | Page number (0-indexed)                                                                                                      |
| `--per-page <n>`    | Results per page                                                                                                             |

On workflows `list` and `get`, `--format json` and bare `--json` are equivalent output options. On
workflows `validate`, `create` and `update`, `--json <file>` stays an input file with the
metadata, and JSON output is requested with `--format json`.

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

Pass a YAML file path to `--config`.

`list` and `get` print JSON with either `--format json` or bare `--json`; the output is identical.
On `validate`, `create` and `update`, `--json <file>` is the metadata input, and `--format json`
is the only JSON output option.

**Required fields on create:** `name`, `project`, and the workflow YAML. Supply the YAML in a
file with `--config` or as a `yaml_config` string in the `--data` or `--json <file>` metadata.
`mode` is always sent as `Sequential`, and `shared` defaults to `false`.

**Required on validate:** `--config`, and a project given as `--project` or as `project` in the
`--data` or `--json` metadata. `--project` overrides `project` from the metadata.

**Create example:**

```bash
codemie sdk workflows create \
  --data '{"name":"review-pipeline","project":"Engineering","mode":"Sequential","shared":true}' \
  --config path/to/workflow.yaml
```

### Contract keys in the `--config` YAML

<!-- cspell:words analysed -->

The workflow YAML passed with `--config` can declare input and output contracts. The same keys
apply to `create`, `update` and `validate`. The CLI sends the YAML to the platform as it is and
does not check the keys itself. The platform validates them and returns the result.

**YAML precedence.** The YAML that is sent to the platform is chosen in this order:

1. The file passed with `--config`, when it is not empty.
2. A `yaml_config` field in the `--data` or `--json` metadata.
3. On `update` only, the YAML stored with the workflow.

`update` without `--config` leaves the stored YAML unchanged only when the metadata carries no
`yaml_config`. A `yaml_config` in the metadata replaces the stored YAML. `validate` always sends the
`--config` file, even when it is empty, and ignores a `yaml_config` in the metadata.

| Key                       | Where                        | Values                                                | Meaning                                                                                                                                       |
| ------------------------- | ---------------------------- | ----------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------- |
| `save_validation`         | Workflow level, or per state | `warn` or `strict`. Default at workflow level: `warn` | Save-time contract validation mode. A state value overrides the workflow value for that state. Applies to `create`, `update` and `validate`.  |
| `runtime_validation`      | Workflow level, or per state | `warn` or `strict`. Default at workflow level: `warn` | Runtime contract check mode. A state without the key inherits the workflow value. Takes effect only when platform runtime checks are enabled. |
| `require_input_contracts` | Workflow level only          | Boolean. Default: `false`                             | When `true`, a reachable state without a declared or derived input contract blocks saving. Enforced only while contract linking is on.        |
| `input_schema`            | State level                  | JSON text in a `\|` block scalar                      | Declared input contract of the state: a root object with `"type": "object"` and a `properties` object, plus an optional `required` list.      |
| `output_schema`           | State level                  | JSON text in a `\|` block scalar                      | Declared output contract of the state. Downstream input contracts are verified against it.                                                    |

`input_schema` and `output_schema` are JSON text in a block scalar, not YAML mappings. The
[end-to-end example](#end-to-end-example) shows the notation.

### Validate a workflow

`validate` is a dry run: it sends the YAML to the platform and saves nothing.

```bash
codemie sdk workflows validate --config path/to/workflow.yaml --project Engineering
```

- The mode is always `Sequential`.
- The file is checked as a new workflow, so results can differ from `update`.
- A clean result does not cover the category, guardrail, autonomous-mode and access checks of
  `create`.
- `--project` or a `project` in the `--data` or `--json` metadata is required. `name` and
  `description` are optional.

**Text output.** The first line is `✓ Workflow config is valid.` or
`✓ No errors found; N warning(s).` When the platform returns no coverage, the line ends with
`, but workflow contracts were not checked (the platform reported no coverage).` instead of a full
stop. When `coverage.analysed` is `false`, it ends with
`, but workflow contracts were not checked (the contract analysis did not complete).` On success,
the lines that follow go to stdout. On a rejection, the whole report goes to stderr and stdout is
empty. The lines are:

| Line                                                | Meaning                                                                                    |
| --------------------------------------------------- | ------------------------------------------------------------------------------------------ |
| `WARNING [state <id>] <message>`                    | A finding that does not block saving. Details follow on an indented line.                  |
| `UNVERIFIED [state <id>] <message>`                 | A requirement that could not be confirmed from its source. Informational.                  |
| `<N> more warnings omitted`                         | At most 100 contract warnings are returned. The count of the rest is `warnings_truncated`. |
| `Coverage: <validated> of <total> states validated` | How many reachable states have contract coverage.                                          |
| `Uncovered states: <id>, <id>`                      | Reachable states without coverage. Printed only when there are any.                        |
| `ERROR [state <id>, path <p>, line <n>] <message>`  | A blocking finding. Printed on a rejection, on stderr. Details follow on an indented line. |

**JSON output (`--format json`).** Stdout carries one JSON document:

| Field                | Meaning                                                                                                                                                                                                                            |
| -------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `message`            | Success message of the platform, for example `Workflow configuration is valid`.                                                                                                                                                    |
| `warnings[]`         | Findings. Contract warnings carry `message` and, where available, `id`, `outcome`, `state_id`, `path`, `details`, `config_line`, `config_path`, `config_section` and `kind`. Integration warnings have the shapes described below. |
| `warnings_truncated` | Number of contract warnings left out of `warnings[]`. `0` when none.                                                                                                                                                               |
| `coverage`           | Object described below. Absent when the platform reports no coverage.                                                                                                                                                              |

`coverage` has `validated_states`, `total_states`, `uncovered_state_ids`, `analysed` and
`cap_reached`. Full coverage means every reachable state has an input contract. It does not mean
every requirement was proven to pass.

**Integration warnings.** Besides contract warnings, `warnings[]` can hold advisory integration
warnings. They never block saving and are added on top of the contract warnings. Two shapes exist:

| `kind`                          | Fields                                                         | Text line                                                                                    |
| ------------------------------- | -------------------------------------------------------------- | -------------------------------------------------------------------------------------------- |
| `consumer_slot`                 | `assistant_ref`, `tool_name`, `credential_type`. No `message`. | `WARNING Assistant '<ref>': <tool> (<credential type>) will use each user's own integration` |
| `tool_access_owner_integration` | `step_id`, `tool_name`, `integration_alias`, `message`         | `WARNING <message> (step <step id>)`                                                         |

A `consumer_slot` warning is returned with or without contract linking. A
`tool_access_owner_integration` warning is returned when contract linking is on, or when the stored
workflow is global.

The limit of 100 applies to contract warnings only. Integration warnings do not count toward it, so
`warnings[]` can hold more than 100 entries, and `warnings_truncated` counts only the contract
warnings that were cut.

A rejected save or validation produces a report with exactly `errors[]`, `warnings[]`, `coverage`
and `warnings_truncated`, and no `message`. `coverage` can be `null` in a rejection.

:::info
Contract warnings and `coverage` are returned only when the platform setting
`WORKFLOW_CONTRACT_LINKING_ENABLED` is on (default `false`). With the setting off, coverage is
absent and the text success line says that contracts were not checked. Absent coverage is not zero
coverage. `--format json` still carries `warnings` (empty unless an integration warning applies)
and `warnings_truncated: 0`. A malformed `input_schema` is still rejected, with exit code 1.
:::

**Older platforms.** A platform without the dry-run endpoint answers HTTP 405 or 404, and the
command exits with code 1. For 405, the message is `The platform does not support validation yet
(dry-run endpoint not available). Upgrade the platform or use create/update.` For 404, the message
says that the validation endpoint or a resource was not found, and that the base URL may be wrong
or the platform too old.

### Exit codes and output streams

Only the exit codes 0 and 1 exist.

| Outcome                                                                               | Exit code | Output                                                                   |
| ------------------------------------------------------------------------------------- | --------- | ------------------------------------------------------------------------ |
| Success, including a result with warnings only                                        | 0         | stdout: the success line and report lines, or JSON with `--format json`  |
| Rejection with HTTP 400: a contract validation error or any other validation error    | 1         | Structured report on stderr in text mode, on stdout with `--format json` |
| Missing or expired sign-in session, with `--format json`                              | 1         | Sign-in diagnostic on stderr, stdout empty. No prompt is shown.          |
| Any other failure: API authentication or permissions, 404, 5xx, network, local errors | 1         | Message on stderr, stdout empty                                          |
| A `--format` value other than `json`                                                  | 1         | Message on stderr. The check runs before any network call.               |

In text mode, a successful `create` or `update` prints the success message on the first line of
stdout. Any warnings or coverage returned by the platform follow on subsequent lines, including
for workflows without contract keys.

With `--format json`, `validate`, `create` and `update` never prompt for a sign-in, even in an
interactive terminal. A missing or expired session exits with code 1 and a sign-in diagnostic on
stderr, and stdout stays empty, so a script can run these commands unattended.

In `--format json` mode, check the exit code before parsing stdout. A successful response contains
a `message` field. A validation rejection contains an `errors` array.

A rejection is any HTTP 400 answer, not only a contract validation error. A plain validation error
such as an unknown project is rendered as a report with a single entry in `errors[]`.

### End-to-end example

The example declares an output contract on `analyze-ticket` and input contracts on both states,
then checks the file with `validate`. Each state sets `resolve_dynamic_values_in_prompt: true`, so
the `{{...}}` placeholders in `task` are replaced and also contribute input requirements. The
workflow sets `require_input_contracts: true`, so every reachable state needs an input contract.

Save the following as `workflow.yaml`:

```yaml
save_validation: warn
require_input_contracts: true

assistants:
  - id: ticket-analyzer
    model: gpt-4.1
    system_prompt: Classify support tickets and summarize them.

  - id: reply-writer
    model: gpt-4.1
    system_prompt: Write a short reply to the customer.

states:
  - id: analyze-ticket
    assistant_id: ticket-analyzer
    resolve_dynamic_values_in_prompt: true
    task: |
      Analyze this ticket: {{ticket_text}}
    input_schema: |
      {
        "type": "object",
        "properties": {
          "ticket_text": { "type": "string" }
        }
      }
    output_schema: |
      {
        "type": "object",
        "properties": {
          "severity": { "type": "string", "enum": ["low", "medium", "high"] },
          "summary": { "type": "string" }
        },
        "required": ["severity", "summary"]
      }
    next:
      state_id: write-reply

  - id: write-reply
    assistant_id: reply-writer
    resolve_dynamic_values_in_prompt: true
    task: |
      Write a reply for a {{severity}} severity ticket: {{summary}}
    input_schema: |
      {
        "type": "object",
        "properties": {
          "severity": { "type": "string" },
          "summary": { "type": "string" }
        },
        "required": ["severity", "summary"]
      }
    next:
      state_id: end
```

Run the dry run with JSON output. `my-project` is an example name and is replaced with the name of
a project that the user belongs to:

```bash
codemie sdk workflows validate --config workflow.yaml --project "my-project" --format json
```

The result, with the exit code 0:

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

Without `--format json`, the same result is printed as text:

```text
✓ No errors found; 1 warning(s).
WARNING [state analyze-ticket] 'ticket_text' needed by state 'analyze-ticket' is optional or nullable at its source. Produced by 'initial_input'.
  producers: initial_input; sources checked: initial_input
Coverage: 2 of 2 states validated
```

The workflow is accepted under `save_validation: warn`. The one warning stays on purpose: the
`{{ticket_text}}` placeholder in the `task` of `analyze-ticket` (`config_path` is `task`) makes
`ticket_text` a requirement of that state, and its source, the workflow input `initial_input`,
declares the field as optional. The `input_schema` property `ticket_text` is recorded as a declared
requirement too, but it is not listed in `required`, so that requirement is satisfied and raises no
warning. Adding `"required": ["ticket_text"]` to that schema makes the field required, and the
validation then returns no warnings.

`severity` and `summary` of `write-reply` produce no findings, because the `output_schema` of
`analyze-ticket` supplies them with types and required flags. Coverage is 2 of 2 because both
reachable states have an input contract. Coverage does not prove that every requirement passes,
which is why one warning appears next to full coverage.

:::note
The warning object in the JSON sample is abridged: `id` and `config_line` are omitted. The sample
requires `WORKFLOW_CONTRACT_LINKING_ENABLED` on the platform. With the setting off,
`coverage` is absent and the warning is not returned.
:::

**Rejected output.** To see a rejection, add a third state `log-result` that has no placeholders
and no `input_schema`, and point `next` of `write-reply` to it. Change the `next` of `write-reply`
and append the new state to `states`:

```yaml
  - id: write-reply
    # assistant_id, task and input_schema stay as above
    next:
      state_id: log-result

  - id: log-result
    assistant_id: reply-writer
    task: |
      Log that the reply was written.
    next:
      state_id: end
```

Coverage becomes 2 of 3, `uncovered_state_ids` is `["log-result"]`, and the command exits with
code 1 because `require_input_contracts` is `true`. The report is printed to stdout with
`--format json` and to stderr in text mode.

The rejection requires `WORKFLOW_CONTRACT_LINKING_ENABLED` on the platform. With the setting off,
which is the default, no contract analysis runs, `require_input_contracts` is not enforced, and the
same file is accepted without coverage.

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
