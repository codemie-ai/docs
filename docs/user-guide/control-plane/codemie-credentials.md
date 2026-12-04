---
id: codemie-credentials
title: Source Credentials from CodeMie Integrations
sidebar_label: CodeMie Credentials
sidebar_position: 3
pagination_prev: user-guide/control-plane/control-plane
pagination_next: null
description: Harvest Jira, GitLab, GitHub, SonarQube and Azure DevOps with credentials kept in CodeMie project integrations
---

import EnterpriseFeature from '@site/src/components/EnterpriseFeature';

# Source Credentials from CodeMie Integrations

<EnterpriseFeature />

A Control Plane deployed next to AI/Run CodeMie can take the credentials of its sources from the
integrations of a CodeMie project instead of from environment variables. Tokens stay in CodeMie,
where project administrators already manage them, and the Control Plane stores only the ID of the
integration a source uses.

This page describes how the credential of a source is chosen, how to set the feature up and what
users see in the Control Plane.

## Supported Sources

| Source       | CodeMie mode                | Standalone mode                           |
| ------------ | --------------------------- | ----------------------------------------- |
| Jira         | A Jira integration          | `JIRA_TOKEN` (and `JIRA_EMAIL` on Cloud)  |
| GitLab       | A GitLab integration        | `GITLAB_TOKEN_<HOST>` or the `glab` login |
| GitHub       | A GitHub integration        | `GH_TOKEN` or the `gh` login              |
| SonarQube    | A SonarQube integration     | `SONAR_TOKEN` or the variable it names    |
| Azure DevOps | An Azure DevOps integration | The variable the source names             |

The other sources always read their environment variables, whatever the mode: Bitbucket Cloud
(`BITBUCKET_TOKEN`), the CodeMie analytics database (`CODEMIE_ANALYTICS_PG_URL`), LiteLLM
(`LITELLM_URL`, `LITELLM_KEY`) and the LLM provider keys.

## How the Credential Is Chosen

The Control Plane runs in **CodeMie mode** when `CP_CODEMIE_API_URL` is set, and in **standalone
mode** otherwise. There is no other switch. The settings of each mode are listed in the
[Configuration Reference](./configuration.md#modes).

- **In CodeMie mode**, a supported source must carry a CodeMie integration. A source without one is
  refused and is not harvested.
- **In standalone mode** (`CP_CODEMIE_API_URL` not set), a supported source reads its environment variable or CLI login. A source that
  carries a CodeMie integration is refused and is not harvested.

A refused source does not stop the harvest: the other sources of the project are harvested, and the
refusal is reported as a `credentials` issue of that source in the preflight check and in the
harvest log.

A source with a CodeMie integration never falls back to an environment variable. If the integration
is removed, or the user the harvest runs as can no longer read it, the source reports lost access.

:::warning Upgrading an existing deployment
A deployment that already sets `CP_CODEMIE_API_URL` (for sign-in and administrator roles) is in
CodeMie mode after the upgrade. Sources created with tokens from the environment are refused until
they are recreated with CodeMie integrations, and the server does not start until a private key is
configured as described in [Set Up the Control Plane Key](#step-1-set-up-the-control-plane-key).
:::

## The `codemie_integration_id` Field

The selected integration is saved on the source as `codemie_integration_id`, the ID of the
integration in CodeMie. The field is written by the source editor; it can also be set in the
configuration YAML of a source or a reusable connection:

```yaml
jira-beam:
  type: jira
  base_url: https://jira.example.com
  projects: [BEAM]
  codemie_integration_id: 3f1c9a52-7e0b-4d1a-9a8e-2b6f0c4d1e77
```

The ID is resolved in the CodeMie project linked to the Control Plane project that runs the harvest
(the project's `codemie_project`):

```yaml
project: beam-platform
display_name: Beam Platform
codemie_project: beam-platform
sources:
  jira:
    ref: jira-beam
```

| Rule                    | Behavior                                                                                                                              |
| ----------------------- | ------------------------------------------------------------------------------------------------------------------------------------- |
| Supported source types  | `jira`, `gitlab`, `github`, `sonar` and `ado`. Other source types do not accept the field.                                            |
| Value                   | A non-empty string: the integration ID. An absent field means the source uses environment credentials.                                |
| Reusable connection     | A connection with an integration is harvested once per project that uses it, so every run resolves it in that project's CodeMie link. |
| Credential fields       | A source with an integration stores no token, token variable or password.                                                             |
| Renamed CodeMie project | The link is the CodeMie project name. After the CodeMie project is renamed, the Control Plane project must be linked again.           |

## Set Up CodeMie Credentials

The setup has three parts: a key pair that authenticates the Control Plane to CodeMie, the CodeMie
integrations themselves, and the link between each Control Plane project and a CodeMie project.

### Step 1: Set Up the Control Plane Key

The Control Plane signs every request for an integration with its own RSA private key. CodeMie
verifies the signature with the matching public key, and encrypts the credentials it returns so
that only the Control Plane can read them.

1. Generate the key pair from a Control Plane checkout:

   ```bash
   npm run codemie:integration-keygen -- --out ./codemie-keys
   ```

   The command writes `control-plane-private.pem` (mode `0600`) and `control-plane-public.pem`,
   prints the SHA-256 fingerprint of the key and never overwrites an existing file.

2. Give the public key to CodeMie: place `control-plane-public.pem` where the CodeMie API can read
   it and set `CONTROL_PLANE_PUBLIC_KEY_PATH` to that path in the CodeMie API environment. While
   the variable is unset, CodeMie does not answer the Control Plane's integration requests.

3. Give the private key to the Control Plane, as the PEM text in `CP_CODEMIE_PRIVATE_KEY` or as a
   file named by `CP_CODEMIE_PRIVATE_KEY_FILE`. A key file must be readable by its owner only.
   For production, wrap the key with a key management service first: see
   [Protect the Private Key](#protect-the-private-key).

When the harvester first reads CodeMie, it logs the fingerprint of the key it uses. It must match
the fingerprint printed in step 1.

For the Kubernetes setup, see
[Control Plane on Kubernetes](../../admin/deployment/extensions/control-plane/index.md#configure-source-credentials).

### Step 2: Create the Integrations in CodeMie

In the CodeMie project that holds the team's work, create an integration for each tool the Control
Plane harvests: Jira, GitLab, GitHub, SonarQube or Azure DevOps. Choosing an integration in the Control Plane
also fills the address of the source from the integration's URL.

The Control Plane lists only the integrations that the signed-in user can read in that CodeMie
project.

### Step 3: Link the Project

In the Control Plane, open the project in **Settings → Clients**, select **Edit Project**, and
choose the CodeMie project in the **CodeMie project** field.

While no project of a client is linked, new connections cannot be added in CodeMie mode: a
connection must use an integration of a linked CodeMie project.

### Step 4: Choose the Integration

When a source or a connection is added or edited, the **CodeMie Integration** field lists the
integrations of the selected type from the linked CodeMie project. Choosing one also fills the
address of the source. Save the source to store the integration ID.

| What the field shows                                          | Meaning                                                                                                            |
| ------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------ |
| A list of integrations                                        | The linked CodeMie project has readable integrations of the selected type.                                         |
| No integration found. Create a … integration in the … project | The read succeeded and the project has no integration of that type. Create one in CodeMie, then reopen the editor. |
| The CodeMie integrations could not be read. **Retry**         | CodeMie did not answer the request. See [Troubleshooting](#troubleshooting).                                       |
| No field                                                      | The Control Plane is not in CodeMie mode, or the project is not linked to a CodeMie project.                       |

**Add Source** and **Replace With a Connection** offer only the connections whose integration belongs
to the project's linked CodeMie project.

## Sources on the Wrong Side

A source whose credential does not match the mode shows a warning badge in **Settings → Connections**
and in the project's **Sources** table, instead of its status:

| Badge                     | Cause                                                              | Fix                                                                         |
| ------------------------- | ------------------------------------------------------------------ | --------------------------------------------------------------------------- |
| **Recreate With CodeMie** | CodeMie mode, and the source takes its token from the environment. | Open the source and choose a CodeMie integration, then save.                |
| **Recreate With Token**   | No CodeMie mode, and the source uses a CodeMie integration.        | Open the source, select **Use a Token** to drop the integration, then save. |

While the badge is shown, **Test** and **Save** in the source dialog stay off until the source is
recreated.

## Which Identity a Harvest Uses

CodeMie returns an integration only to a user who can read it. The harvester asks CodeMie on behalf
of:

| Harvest                 | CodeMie identity                                             |
| ----------------------- | ------------------------------------------------------------ |
| Started by a user       | The signed-in user.                                          |
| Scheduled               | The project's service account: `CP_CODEMIE_TOKEN_<PROJECT>`. |
| Unattended, sign-in off | The deployment's service token: `CP_CODEMIE_TOKEN`.          |

A harvest without a usable CodeMie token is refused. The harvest log names, once per source, the
integration (its alias and ID) and the CodeMie project its credential came from, never the
credential itself.

## Protect the Private Key

The private key is stored at rest wrapped by a key management service (KMS), with the same scheme and
variable names that CodeMie uses for its own secrets. The key management key must belong to the
Control Plane, not to CodeMie. The Control Plane unwraps the key once, into memory, when it starts.

| `ENCRYPTION_TYPE` | Key stored as                      | Settings                                                                                             | Identity needs                                                             |
| ----------------- | ---------------------------------- | ---------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------- |
| `plain`           | PEM text (default)                 | -                                                                                                    | -                                                                          |
| `base64`          | Base64-encoded PEM                 | -                                                                                                    | -                                                                          |
| `gcp`             | Wrapped by Google Cloud KMS        | `GOOGLE_KMS_PROJECT_ID`, `GOOGLE_KMS_REGION`, `GOOGLE_KMS_KEY_RING`, `GOOGLE_KMS_CRYPTO_KEY`         | Workload identity with `cloudkms.cryptoKeyEncrypterDecrypter`              |
| `aws`             | Wrapped by AWS KMS                 | `AWS_KMS_KEY_ID`, `AWS_KMS_REGION`                                                                   | IAM Roles for Service Accounts (IRSA) with `kms:Encrypt` and `kms:Decrypt` |
| `azure`           | Wrapped by Azure Key Vault         | `AZURE_KEY_VAULT_URL`, `AZURE_KEY_NAME`                                                              | Managed identity with wrap and unwrap on the key                           |
| `vault`           | Wrapped by HashiCorp Vault transit | `VAULT_URL`, `VAULT_TOKEN`, `VAULT_TRANSIT_KEY_NAME`, `VAULT_TRANSIT_MOUNT_POINT`, `VAULT_NAMESPACE` | A token whose policy covers the transit key                                |

With `CP_CODEMIE_PRODUCTION=true`, the Control Plane refuses a key stored as `plain` or `base64`.
An unknown `ENCRYPTION_TYPE`, or a key that cannot be unwrapped, stops the Control Plane at start:
there is no fallback to an unwrapped key.

To wrap an existing key, run the wrap command with the same `ENCRYPTION_TYPE` and service settings
that the Control Plane uses, and an identity that may encrypt with the key:

```bash
cd harvest
ENCRYPTION_TYPE=gcp \
GOOGLE_KMS_PROJECT_ID=my-project GOOGLE_KMS_REGION=europe-west1 \
GOOGLE_KMS_KEY_RING=control-plane GOOGLE_KMS_CRYPTO_KEY=codemie-key \
python -m cp_harvest.credentials.keywrap.command wrap ../codemie-keys/control-plane-private.pem ../codemie-keys/control-plane-private.wrapped
```

The command writes the wrapped key with mode `0600` and never overwrites a file. Locally, it needs
the cloud client packages: `poetry install --with keywrap`. The container image includes them.

To rotate the key, either re-wrap the same key with a new key management key, or generate a new key
pair and replace the public key in CodeMie at the same time as the private key in the Control
Plane.

## Check at Start

In CodeMie mode the server checks the private key when it starts, the same way a harvest loads it:
the key file or inline key, its permissions, the unwrap and the production rules. If the key is
missing or unusable, the server does not start and logs one line that says what is wrong, without
the key. Every harvester command repeats the check. In standalone mode no key is needed or read.

## Troubleshooting

| Symptom                                                     | Check                                                                                                                                                          |
| ----------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| The server does not start in CodeMie mode                   | The start log line about the CodeMie key: `CP_CODEMIE_PRIVATE_KEY` or `CP_CODEMIE_PRIVATE_KEY_FILE`, the file permissions, `ENCRYPTION_TYPE` and the identity. |
| **The CodeMie integrations could not be read.**             | `CONTROL_PLANE_PUBLIC_KEY_PATH` in CodeMie, a matching key pair, and the clocks of both hosts: a signed request is valid for 30 seconds.                       |
| The integration field is missing                            | `CP_CODEMIE_API_URL` is set, and the project is linked to a CodeMie project.                                                                                   |
| The list is empty                                           | The CodeMie project has an integration of that type, and the signed-in user can read it.                                                                       |
| A scheduled harvest reports lost access, a manual one works | The project's service account (`CP_CODEMIE_TOKEN_<PROJECT>`) can read the integration in the CodeMie project.                                                  |
| Every source of a project is refused after a CodeMie rename | Link the Control Plane project to the renamed CodeMie project again.                                                                                           |

The Control Plane reaches CodeMie at `CP_CODEMIE_INTERNAL_URL` when set, then at
`CP_CODEMIE_API_URL`. Plain HTTP is allowed only to a loopback address. Requests that CodeMie
answers with 429, 502, 503 or 504 are retried; a 500 fails at once.

## See Also

- [Control Plane Configuration Reference](./configuration.md#codemie-integration-credentials)
- [Control Plane on Kubernetes](../../admin/deployment/extensions/control-plane/index.md)
