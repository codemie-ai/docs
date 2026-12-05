---
id: model-tracker
title: LiteLLM Model Tracker
sidebar_label: Model Tracker
sidebar_position: 3
pagination_prev: admin/configuration/extensions/litellm-proxy/model-configuration
pagination_next: admin/configuration/extensions/litellm-proxy/spend-logs-retention
---

# LiteLLM Model Tracker

The model tracker is a container job that keeps the LiteLLM model lists of the prod, preview and RC proxies up to date. Once a day it:

1. Reads the LiteLLM new-models feed (`https://models.litellm.ai/new-models.xml`) and the model page of every new Anthropic, Google and OpenAI model.
2. Keeps the models that LiteLLM lists on a provider we use (`bedrock`, `vertex_ai`, `azure`) and that have an entry in the LiteLLM price file (`model_prices_and_context_window.json`).
3. Compares them with the three LiteLLM `values.yaml` files and opens merge requests for the models that are missing.
4. Lists every model in the three files whose `deprecation_date` has passed or falls inside the warning window.
5. Emails an HTML report of the merge requests, the skipped candidates and the deprecations.

The tracker only proposes changes. Every merge request is reviewed and merged by a person, and nothing is ever removed from a model list automatically.

## How It Works

### Candidate Selection

| Step      | Rule                                                                                                                                         | Reported as               |
| --------- | -------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------- |
| Developer | The feed item's model developer is one of `filters.developers`                                                                               | not listed (counted)      |
| Provider  | The LiteLLM key's provider prefix is exactly one of `filters.providers`. `bedrock_mantle` and `azure_ai` do not match `bedrock` and `azure`. | `Provider not configured` |
| Pricing   | The key exists in the LiteLLM price file                                                                                                     | `No price entry`          |
| Inventory | No entry in prod, preview or RC has the same model in `litellm_params.model` or `model_info.base_model`                                      | `Already configured`      |

The inventory match ignores the provider prefix, the cross-region prefixes `eu.`, `us.`, `global.` and `apac.`, an `@version` suffix, the `codemie-` deployment prefix and a date suffix. So `bedrock/us.anthropic.claude-opus-5-5` matches an existing `bedrock/eu.anthropic.claude-opus-5-5` entry.

### Merge Requests

For each new model the tracker opens:

- one merge request that adds the model to the **preview** and **RC** `values.yaml` files,
- a separate merge request that adds it to **prod**.

For an Azure OpenAI model it first opens a merge request in the Azure terraform repository that deploys the model in the regions from `azure.regions`. Both LiteLLM merge requests link to it, and they should be merged only after the deployment exists.

Each merge request uses a branch named from `mr.branch_template` (default `{ticket}-add-{slug}-{provider}-{group}`), so every model, provider and merge request group gets its own branch. If a merge request for that branch is already open, the next daily run skips it instead of opening a duplicate (`skipped_open_mr`). If it was closed without merging, the run records it as `skipped_closed_mr` and never re-creates it. To have the model proposed again, reopen the closed merge request. A closed terraform merge request also skips both LiteLLM merge requests of that model.

The new entries are written by the CodeMie agent with in-repo skills. The agent copies the nearest existing entry of the same provider and model family and changes only the model key, `model_name`, `model_info.id`, `base_model` and `label`. Before anything is pushed, a deterministic check rejects the edit if it removes, changes or reorders an existing line, adds lines outside `model_list`, duplicates a `model_info.id`, or adds a `base_model` that is not in the price file.

### Deprecation Window

A model is reported when its LiteLLM `deprecation_date` is on or before the run date plus `deprecation.window_days` (default 30). Models already past the date are reported too, with a negative number of days left, and are highlighted in the report. The run date is read when the job runs.

The join between our entries and the price file is `model_info.base_model`, falling back to `litellm_params.model`. Entries without `base_model`, such as `auto_router` routers, are never reported.

## Configuration

The image carries a `config.yaml`. Every key can be overridden with an environment variable: the key path in upper case, joined with `_`, prefixed with `MT_`. Lists take a comma-separated value.

| Environment variable                       | Overrides                 |
| ------------------------------------------ | ------------------------- |
| `MT_DEPRECATION_WINDOW_DAYS`               | `deprecation.window_days` |
| `MT_NOTIFY_RECIPIENTS` or `RECEIVER_EMAIL` | `notify.recipients`       |
| `MT_FILTERS_PROVIDERS`                     | `filters.providers`       |
| `MT_CODEMIE_MODEL`                         | `codemie.model`           |
| `MT_AZURE_REGIONS`                         | `azure.regions`           |

```yaml
sources:
  feed_rss: 'https://models.litellm.ai/new-models.xml'
  model_page_base: 'https://models.litellm.ai/models'
  prices_url: 'https://raw.githubusercontent.com/BerriAI/litellm/main/model_prices_and_context_window.json'
  timeout_seconds: 30

filters:
  developers: [Anthropic, Google, OpenAI]
  providers: [bedrock, vertex_ai, azure]

targets:
  litellm:
    repo_url: 'https://gitlab.example.com/platform/cluster-add-ons.git'
    host: 'gitlab.example.com'
    token_env: 'GITLAB_EPAM_TOKEN'
    default_branch: 'main'
    files:
      prod: 'chart/clusters/<cluster>/custom/litellm/values.yaml'
      preview: 'chart/clusters/<cluster>/custom/preview-litellm/values.yaml'
      rc: 'chart/clusters/<cluster>/custom/preview-litellm-rc-version/values.yaml'
    # Groups run in this order. Each group is one merge request; prod always stands alone.
    groups:
      preview: [preview, rc]
      prod: [prod]
  terraform:
    repo_url: 'https://gitlab.example.com/platform/azure-terraform.git'
    host: 'gitlab.example.com'
    token_env: 'GITBUD_TOKEN'
    default_branch: 'main'
    locals_file: 'azure_openai_locals.tf'

azure:
  regions: [eastus2, swedencentral]
  capacity: '999 / 3'
  sku_type: 'GlobalStandard'

deprecation:
  window_days: 30

notify:
  recipients: ['platform-team@example.com']
  sender: 'notifications@example.com'
  subject_prefix: '[MODEL-TRACKER]'
  smtp_host: 'smtp.office365.com'
  smtp_port: 587

mr:
  ticket: 'PROJ-123'
  branch_template: '{ticket}-add-{slug}-{provider}-{group}'

codemie:
  base_url: 'https://codemie.example.com/code-assistant-api'
  token_endpoint: 'https://auth.example.com/realms/<realm>/protocol/openid-connect/token'
  model: 'claude-sonnet-5-5[1m]'
  effort: 'medium'
  project: 'my-project'

timeouts:
  llm_seconds: 1800
  run_seconds: 5400
```

`token_env` names the environment variable that holds the write token for that host. The job sends each token only to its own host.

`codemie.base_url` and `codemie.token_endpoint` set the CodeMie API and the OAuth token endpoint the agent uses. The `CODEMIE_BASE_URL` and `OAUTH_TOKEN_ENDPOINT` environment variables, when set, override them.

## Pipeline

The Tekton resources live in `edp-delivery-custom-pipelines` under `templates/pipelines/codemie/model-tracker/`. The CronJob `codemie-model-tracker-cronjob` starts `codemie-model-tracker-pipeline` on `modelTracker.schedule` (Helm values) and skips the run while another one is active.

| Parameter        | Default                 | Meaning                                                                                  |
| ---------------- | ----------------------- | ---------------------------------------------------------------------------------------- |
| `model`          | empty                   | Empty runs over the feed. A LiteLLM key or a models.litellm.ai slug adds that one model. |
| `image-ref`      | `modelTracker.imageRef` | Image without tag                                                                        |
| `image-tag`      | `modelTracker.imageTag` | Image tag, for example `development` for a local build                                   |
| `receiver-email` | empty                   | Comma-separated recipients; empty uses `notify.recipients`                               |
| `window-days`    | empty                   | Deprecation window; empty uses `deprecation.window_days`                                 |
| `codemie-model`  | empty                   | Model for the agent; empty uses `codemie.model`                                          |
| `effort`         | empty                   | Reasoning effort; empty uses `codemie.effort`                                            |

The `run` task is followed by a `finally` task that sends the email, so a failed run still reports what happened.

## Running It by Hand

### From the TriggerTemplate

The `codemie-model-tracker` TriggerTemplate creates a `codemie-model-tracker-manual-*` PipelineRun. A manual run sets only the parameters it needs, for example:

```yaml
apiVersion: tekton.dev/v1
kind: PipelineRun
metadata:
  generateName: codemie-model-tracker-manual-
spec:
  pipelineRef:
    name: codemie-model-tracker-pipeline
  params:
    - name: model
      value: 'vertex_ai/gemini-4-sapphire'
    - name: receiver-email
      value: 'admin@example.com'
  taskRunTemplate:
    serviceAccountName: tekton-codemie
  workspaces:
    - name: shared-data
      volumeClaimTemplate:
        spec:
          accessModes: [ReadWriteOnce]
          resources:
            requests:
              storage: 2Gi
```

### From the Image

```bash
model-tracker add --model vertex_ai/gemini-4-sapphire   # by LiteLLM key
model-tracker add --model gemini-4-sapphire             # by models.litellm.ai slug
model-tracker report                                    # writes $SCRATCH_DIR/report.html
EMAIL_PREVIEW_FILE=/tmp/mail.html model-tracker email   # renders the email, sends nothing
```

A manual add skips the feed and the developer filter. The provider, pricing and inventory checks still apply.

## Adding a Model by Hand

A model added without the tracker follows the same rules, so the next run recognizes it:

1. **Azure OpenAI models: terraform first.** Add the deployment to the Azure OpenAI locals file for every target region and merge it before the LiteLLM change. Use the region's account count as the capacity divisor.
2. **Copy the nearest sibling entry.** Take the entry of the previous version of the same model on the same provider. Change only `litellm_params.model`, `model_name`, `model_info.id`, `model_info.base_model` and `model_info.label`. Keep the region, `order`, credential, tags and any `switchyard` block.
3. **Keep `model_info.id` unique** in each file, for example `<model_name>-<region>`.
4. **Set `model_info.base_model` to a key from the LiteLLM price file.** It drives cost tracking and the deprecation check.
5. **Add, never rewrite.** Insert the new lines next to the siblings and leave comments and other entries untouched.
6. **Preview and RC together, prod separately.** Open one merge request for the preview and RC files and a separate one for prod.

An Azure entry for one account looks like this, with `api_base` anonymized:

```yaml
- model_name: gpt-6.2-sol
  litellm_params:
    model: azure/gpt-6.2-sol-2026-11-17
    api_base: https://api-base-<region>-0.openai.azure.com/
    litellm_credential_name: default_azure_openai_credential
    tags: ['global']
  model_info:
    id: gpt-6.2-sol-<region>-0
    base_model: azure/gpt-6.2-sol
    label: 'GPT-6.2 Sol'
```

See [LiteLLM Model Configuration](./model-configuration.md) for the entry format of every provider.
