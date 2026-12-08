---
id: configuration
title: Control Plane Configuration Reference
sidebar_label: Configuration
sidebar_position: 4
pagination_prev: user-guide/control-plane/control-plane
pagination_next: null
---

import EnterpriseFeature from '@site/src/components/EnterpriseFeature';

# Control Plane Configuration Reference

<EnterpriseFeature />

This document lists the configuration parameters of the Control Plane, grouped by the mode they
apply to.

## Modes

The Control Plane runs in one of two modes, chosen by `CP_CODEMIE_API_URL`. Where a project's sources
take their credentials from is decided per project: from CodeMie integrations only when
[CodeMie integrations](#codemie-integrations) are on and the project is linked to a CodeMie project.

| Mode                           | When                         | Credentials of Jira, GitLab, GitHub, Bitbucket Cloud, SonarQube and Azure DevOps                                                                                                                        | Sign-in roles                         |
| ------------------------------ | ---------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------- |
| [Standalone](#standalone-mode) | `CP_CODEMIE_API_URL` not set | [Tokens from environment variables](#source-tokens); GitLab and GitHub can also use the `glab` and `gh` logins                                                                                          | `CP_ADMIN_ROLES`                      |
| [CodeMie](#codemie-mode)       | `CP_CODEMIE_API_URL` set     | Tokens from environment variables, as in standalone mode. With [CodeMie integrations](#codemie-integrations) on, a project linked to a CodeMie project takes them only from that project's integrations | CodeMie, or `CP_ADMIN_ROLES` when set |

A source configured for the other origin is not harvested: in a project that takes its credentials
from CodeMie integrations, a source with a token from the environment is refused; in any other
project, a source with a CodeMie integration is refused.

The [common configuration](#common-configuration) applies in both modes.

## Common Configuration

### Server

| Parameter  | Type    | Default                          | Description                                                                              |
| ---------- | ------- | -------------------------------- | ---------------------------------------------------------------------------------------- |
| `HOST`     | string  | `"0.0.0.0"` (container image)    | Address the server listens on. Outside the container image the default is `"127.0.0.1"`. |
| `PORT`     | integer | `4411`                           | Port of the UI and the API.                                                              |
| `NODE_ENV` | string  | `"production"` (container image) | `production` serves the built UI together with the API.                                  |

### Installation and Storage

| Parameter                | Type   | Default                                          | Description                                                                                                                                                                                                                                                                            |
| ------------------------ | ------ | ------------------------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `CONTROL_PLANE_CONFIG`   | string | `"/app/config/epam"` (container image)           | Configuration folder of the installation: clients, projects, sources and defaults. Empty: an empty installation is created in `config/local` on the first start.                                                                                                                       |
| `CONTROL_PLANE_DB`       | string | `"/app/data/control-plane.db"` (container image) | SQLite database with the harvested data. A database belongs to the installation that first wrote to it.                                                                                                                                                                                |
| `CP_APP_DB`              | string | Folder of `CONTROL_PLANE_DB`                     | SQLite database with the application state, such as the feature switches saved in **Settings → Features** and, in CodeMie mode, the Control Plane's CodeMie key pair. A relative path is read from the Control Plane folder. The server does not start if it cannot open the database. |
| `CONTROL_PLANE_JOBS_DIR` | string | `".work/jobs"`                                   | Folder with the harvest and transform jobs: their state and logs.                                                                                                                                                                                                                      |

### Authentication and Access

By default, the Control Plane expects to run behind an OAuth2 proxy and reads the signed-in user from
the headers the proxy forwards. With authentication on, set `CP_ADMIN_ROLES`, `CP_CODEMIE_API_URL` or
both; otherwise the server does not start.

| Parameter             | Type    | Default                | Description                                                                                                                                                  |
| --------------------- | ------- | ---------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `CP_AUTH_DISABLED`    | boolean | `false`                | `true` turns off sign-in: every caller has full access. Use only on a host that nobody else can reach.                                                       |
| `CP_OPS_ALLOW_REMOTE` | string  | `""`                   | `1` allows configuration changes and harvests from a non-loopback address while authentication is off. Required in a container with `CP_AUTH_DISABLED=true`. |
| `CP_ADMIN_ROLES`      | string  | `""`                   | Comma-separated token roles that make a user an administrator, for example `admin`. Required in standalone mode with authentication on.                      |
| `CP_ROLE_CLAIM`       | string  | `"realm_access.roles"` | Token claim that holds the roles checked against `CP_ADMIN_ROLES`.                                                                                           |

### Data Sources in Both Modes

These sources read their environment variables in both modes.

| Parameter                  | Type   | Default | Description                                                                                                                                                       |
| -------------------------- | ------ | ------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `CODEMIE_ANALYTICS_PG_URL` | string | `""`    | Read-only connection string to the CodeMie analytics database, for example `postgresql://<role>@<host>:5432/<db>`. Needed only to read CLI sessions from CodeMie. |

### LLM Provider

An LLM is optional. It is used by the Chat page and by AI matching, which links AI sessions to
tickets and merge requests. The LiteLLM and OpenAI keys are read from the environment in both modes.

| Parameter         | Type   | Default                       | Description                                                                                                                                          |
| ----------------- | ------ | ----------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------- |
| `LLM_PROVIDER`    | string | `""`                          | `codemie` (CodeMie mode only), `litellm` or `openai`. Empty: chosen automatically, in this order: `CP_CODEMIE_API_URL`, `LITELLM_URL`, `OPENAI_KEY`. |
| `LLM_CHAT_MODEL`  | string | `""`                          | Model for the Chat page. Empty: Chat is off, except on CodeMie, where the user's default model is used.                                              |
| `LLM_MATCH_MODEL` | string | `""`                          | Model for AI matching. Empty: AI matching with a model is off, except on CodeMie, where the CodeMie default model is used.                           |
| `LLM_CHECK_MODEL` | string | `""`                          | Model that checks the AI matching answers. Empty: the check is off, except on CodeMie, where a model of another family is used.                      |
| `LITELLM_URL`     | string | `""`                          | LiteLLM proxy URL. Also used to load model prices from the proxy.                                                                                    |
| `LITELLM_KEY`     | string | `""`                          | LiteLLM proxy key.                                                                                                                                   |
| `OPENAI_KEY`      | string | `""`                          | OpenAI API key.                                                                                                                                      |
| `OPENAI_BASE_URL` | string | `"https://api.openai.com/v1"` | OpenAI-compatible API URL.                                                                                                                           |

### Chat

| Parameter                         | Type    | Default  | Description                                                             |
| --------------------------------- | ------- | -------- | ----------------------------------------------------------------------- |
| `CP_CHAT_TIMEOUT_MS`              | integer | `120000` | Max milliseconds one Chat answer can take.                              |
| `CP_CHAT_HEARTBEAT_MS`            | integer | `15000`  | Interval of keep-alive messages, so a proxy does not cut a long answer. |
| `CP_CHAT_MAX_CONCURRENT`          | integer | `4`      | Max Chat answers in progress at once.                                   |
| `CP_CHAT_MAX_CONCURRENT_PER_USER` | integer | `2`      | Max Chat answers in progress at once for one user.                      |

### Feature Flags

Every feature is on by default. A feature can also be turned off in **Settings → Features**. A value
set in the environment wins and cannot be changed in the UI: `true` turns the feature on, any other
value turns it off.

| Parameter                     | Type    | Default | Description                                                                  |
| ----------------------------- | ------- | ------- | ---------------------------------------------------------------------------- |
| `FEATURE_CHAT`                | boolean | on      | The Chat page.                                                               |
| `FEATURE_AI_MATCH`            | boolean | on      | AI matching in a harvest.                                                    |
| `FEATURE_SCHEDULES`           | boolean | on      | Scheduled harvests.                                                          |
| `FEATURE_CODEMIE_IMPORT`      | boolean | on      | Importing clients, projects and people from CodeMie.                         |
| `FEATURE_DELIVERY_MANAGEMENT` | boolean | on      | Reading sprints from Jira for projects that fill their iterations from them. |

### Harvest

| Parameter            | Type    | Default | Description                                                         |
| -------------------- | ------- | ------- | ------------------------------------------------------------------- |
| `CP_HARVEST_WORKERS` | integer | `8`     | Parallel requests per source during a harvest.                      |
| `CP_DEBUG`           | string  | `""`    | Any value: a failing source prints its full error trace to the log. |

## Standalone Mode

Standalone mode applies while `CP_CODEMIE_API_URL` is not set. Jira, GitLab, GitHub, Bitbucket Cloud,
SonarQube and Azure DevOps sources read their tokens from the environment, and a source that carries a CodeMie
integration (`codemie_integration_id`) is refused.

### Source Tokens

| Parameter                 | Type   | Default | Description                                                                                                                                                                          |
| ------------------------- | ------ | ------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `JIRA_TOKEN`              | string | `""`    | Jira personal access token. For Jira Cloud, an API token.                                                                                                                            |
| `JIRA_EMAIL`              | string | `""`    | Jira Cloud (`*.atlassian.net`) only: the account email that owns the API token.                                                                                                      |
| `GITLAB_TOKEN_<HOST>`     | string | `""`    | GitLab token for one host. The host is upper-cased and every other character than a letter or digit becomes `_`: `gitlab.example.com` is `GITLAB_TOKEN_GITLAB_EXAMPLE_COM`.          |
| `GH_TOKEN`                | string | `""`    | GitHub token. `GITHUB_TOKEN` is also accepted.                                                                                                                                       |
| `SONAR_TOKEN`             | string | `""`    | SonarQube user token, for code quality figures. A SonarQube source can name another variable.                                                                                        |
| `BITBUCKET_TOKEN`         | string | `""`    | Bitbucket Cloud token, one for the installation. Read only for the workspaces `CP_BITBUCKET_WORKSPACES` allows.                                                                      |
| `CP_BITBUCKET_WORKSPACES` | string | `""`    | JSON: each client ID with the Bitbucket workspace IDs its projects may read with `BITBUCKET_TOKEN`, for example `{"acme":["acme-code"]}`. A workspace that is not listed is refused. |

An Azure DevOps source names the variable that holds its token.

Without a token variable, a GitLab or GitHub source uses the `glab` or `gh` login of the host, where
the CLI is installed.

## CodeMie Mode

CodeMie mode applies while `CP_CODEMIE_API_URL` is set. CodeMie signs users in, decides their roles
and is the LLM provider. Sources keep reading the [source tokens](#source-tokens) of standalone mode
unless [CodeMie integrations](#codemie-integrations) are on.

### CodeMie Connection

| Parameter                    | Type   | Default | Description                                                                                                                                                                   |
| ---------------------------- | ------ | ------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `CP_CODEMIE_API_URL`         | string | `""`    | CodeMie API URL. Turns on CodeMie mode. CodeMie decides who is an administrator (while `CP_ADMIN_ROLES` is empty), auditor or project administrator, and is the LLM provider. |
| `CP_CODEMIE_TOKEN`           | string | `""`    | CodeMie service token, used only with sign-in off. It never grants the administrator or auditor role.                                                                         |
| `CP_CODEMIE_TOKEN_<PROJECT>` | string | `""`    | CodeMie service account token for scheduled harvests of one project. The project ID is converted like the GitLab host: `epm-cdme` is `CP_CODEMIE_TOKEN_EPM_CDME`.             |

### CodeMie Integrations

CodeMie integrations are on while `CODEMIE_INTEGRATIONS_INTERNAL_URL` is set in CodeMie mode. Then a
project linked to a CodeMie project (**Edit Project → CodeMie project**) takes the credentials of its
Jira, GitLab, GitHub, Bitbucket Cloud, SonarQube and Azure DevOps sources only from the integrations
of that CodeMie project, and a source with a token from the environment is refused. A project with
no link keeps the [source tokens](#source-tokens). Without the variable no project uses
integrations, no key pair is created, and the key routes below do not exist.

| Parameter                           | Type   | Default | Description                                                                                                                                                                                                                                                                                                                                                                         |
| ----------------------------------- | ------ | ------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `CODEMIE_INTEGRATIONS_INTERNAL_URL` | string | `""`    | Base address of the CodeMie API for the integrations call, without `/v1`, for example `http://codemie-api.<codemie-namespace>.svc.cluster.local:8080`. Set, it turns CodeMie integrations on. It must reach the CodeMie API with no sign-in proxy in front, because the call carries no user token: CodeMie checks the Control Plane's signature instead. Plain `http` is accepted. |

The signed-in user of a harvest is still checked at `CP_CODEMIE_API_URL`.

### CodeMie Integration Credentials

The Control Plane signs its requests for integrations with its own RSA-4096 private key. With CodeMie
integrations on, the server creates the key pair at start when none exists and keeps it in the app-state database
(`CP_APP_DB`), never in a file or an environment variable. The public key is registered in CodeMie
with `CONTROL_PLANE_PUBLIC_KEY_PATH`. Installation administrators manage the pair with two routes,
which exist only while CodeMie integrations are on:

| Action              | Request                              | Answer                                                                                    |
| ------------------- | ------------------------------------ | ----------------------------------------------------------------------------------------- |
| View the public key | `GET /api/admin/codemie-key`         | The public key, its fingerprint and its creation time. Creates the pair if there is none. |
| Rotate the key pair | `POST /api/admin/codemie-key/rotate` | The new public key. Takes no request body.                                                |

If the key cannot be created or read at start, for example because the key management service is
unreachable, the server starts anyway and logs a warning that says why. Harvests that read CodeMie
fail with the same reason until an administrator fixes the cause or rotates the key.

### Private Key Encryption

The private key is stored in the app-state database wrapped by a key management service (KMS), with
the same scheme and variable names that CodeMie uses for its own secrets. The key management key
wraps only the Control Plane's private key and must belong to the Control Plane, not to CodeMie. The
Control Plane wraps the key when it creates or rotates the pair and unwraps it in memory when a
harvest reads CodeMie. A key that cannot be unwrapped makes those harvests fail, with no fallback to
an unwrapped key.

| Parameter         | Type   | Default   | Description                                                                                                                                                                                                                                                                        |
| ----------------- | ------ | --------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `ENCRYPTION_TYPE` | string | `"plain"` | How the private key is stored at rest: `plain`, `base64`, `gcp`, `aws`, `azure` or `vault`. With CodeMie integrations on an unknown value is refused; without them no key is used and the value is ignored. A change of value needs a key rotation. Each provider is listed below. |

<details>
<summary>Google Cloud KMS (<code>ENCRYPTION_TYPE=gcp</code>)</summary>

The pod's workload identity needs the `cloudkms.cryptoKeyEncrypterDecrypter` role on the key.

| Parameter               | Type   | Default | Description                          |
| ----------------------- | ------ | ------- | ------------------------------------ |
| `GOOGLE_KMS_PROJECT_ID` | string | `""`    | Google Cloud project of the KMS key. |
| `GOOGLE_KMS_REGION`     | string | `""`    | Region of the key ring.              |
| `GOOGLE_KMS_KEY_RING`   | string | `""`    | Key ring name.                       |
| `GOOGLE_KMS_CRYPTO_KEY` | string | `""`    | Crypto key name.                     |

</details>

<details>
<summary>AWS KMS (<code>ENCRYPTION_TYPE=aws</code>)</summary>

The pod's IAM Roles for Service Accounts (IRSA) role needs `kms:Encrypt` and `kms:Decrypt` on the key.

| Parameter        | Type   | Default | Description                                                  |
| ---------------- | ------ | ------- | ------------------------------------------------------------ |
| `AWS_KMS_KEY_ID` | string | `""`    | KMS key ID, ARN or alias, for example `alias/control-plane`. |
| `AWS_KMS_REGION` | string | `""`    | Region of the KMS key.                                       |

</details>

<details>
<summary>Azure Key Vault (<code>ENCRYPTION_TYPE=azure</code>)</summary>

The pod's managed identity needs the wrap key and unwrap key permissions on the key.

| Parameter             | Type   | Default | Description                                                         |
| --------------------- | ------ | ------- | ------------------------------------------------------------------- |
| `AZURE_KEY_VAULT_URL` | string | `""`    | Key Vault URL, for example `https://control-plane.vault.azure.net`. |
| `AZURE_KEY_NAME`      | string | `""`    | Name of the key in the vault.                                       |

</details>

<details>
<summary>HashiCorp Vault transit (<code>ENCRYPTION_TYPE=vault</code>)</summary>

The token's policy must cover encrypt and decrypt on the transit key.

| Parameter                   | Type   | Default     | Description                                                                             |
| --------------------------- | ------ | ----------- | --------------------------------------------------------------------------------------- |
| `VAULT_URL`                 | string | `""`        | HashiCorp Vault URL.                                                                    |
| `VAULT_TOKEN`               | string | `""`        | Vault token. Keep it in a Kubernetes secret. Removed from the environment on first use. |
| `VAULT_TRANSIT_KEY_NAME`    | string | `""`        | Transit key name.                                                                       |
| `VAULT_TRANSIT_MOUNT_POINT` | string | `"transit"` | Mount point of the transit engine.                                                      |
| `VAULT_NAMESPACE`           | string | `""`        | Vault namespace, if any.                                                                |

</details>

<details>
<summary>No key management service (<code>ENCRYPTION_TYPE=plain</code> or <code>base64</code>)</summary>

`plain` stores the key as PEM text and `base64` as base64-encoded PEM. Neither protects the key and
neither needs further settings. Use them for local setups only.

</details>

After a rotation, and after a change of `ENCRYPTION_TYPE`, which needs one, the new public key
must replace the file at `CONTROL_PLANE_PUBLIC_KEY_PATH`. Until then CodeMie refuses the Control
Plane's integration requests.
