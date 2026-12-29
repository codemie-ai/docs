---
id: global-model-management
title: Global Model Management
sidebar_label: Global Model Management
sidebar_position: 6
description: Manage platform-wide model availability, statuses, model retirement, and the global default chat model from the administration UI.
pagination_prev: admin/configuration/index
pagination_next: null
---

# Global Model Management

The **Global model management** page lets platform administrators control which AI models are available across the entire platform, set their status (enabled, deprecated, or disabled), retire deprecated models, and choose the global default chat model. Status and default changes are staged in the UI and take effect only after clicking **Apply changes**. Retiring a model is an immediate action.

The model catalog is read from whatever LLM integration is configured for the deployment — LiteLLM Proxy or a native provider. Administrators see all models regardless of their personal project membership.

## Accessing Global Model Management

1. Click the **Profile** icon in the bottom-left corner and select **Settings**.
2. In the left sidebar, navigate to **Administration → Model management**.

The page requires the global `admin` role. It is not visible to users with the maintainer, auditor, or project admin role.

![Global model management page](./images/global-model-management/global-model-management-overview.png)

## Model Catalog

The table on the page lists every chat and embedding model available on the platform.

| Column               | Description                                                                                                              |
| -------------------- | ------------------------------------------------------------------------------------------------------------------------ |
| **Model**            | Display label and internal base name. An **Unsaved Changes** badge appears on rows with pending edits.                   |
| **Provider**         | The cloud or proxy provider (e.g., Azure OpenAI, AWS Bedrock, Google Vertex AI).                                         |
| **Capabilities**     | Capability chips for multimodal input, tool use, and image generation (chat models only).                                |
| **Cost / 1M tokens** | Input and output cost in USD per million tokens, where declared in the model configuration.                              |
| **Status**           | Current model status. See [Model statuses](#model-statuses) below.                                                       |
| **...** (actions)    | Row actions menu. Shown only for deprecated chat models that are not routers. See [Retiring a model](#retiring-a-model). |

Rows with a faint amber background are **premium models**. Their cost is highlighted in amber in the **Cost** column.

Synthetic switchyard routers have a computed, read-only status. Their status reflects the underlying models they route across and cannot be changed directly.

## Model Statuses

Each model carries one of four statuses. Status changes are stored in the platform database as overrides on top of the deployment configuration, so they survive restarts and proxy reloads.

| Status         | Effect on new work                                                                | Effect on existing work                                                                                                                            |
| -------------- | --------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Enabled**    | Available for selection in assistants, workflows, and chat.                       | Continues to work normally.                                                                                                                        |
| **Deprecated** | Cannot be selected for new assistants, new workflows, or as a new global default. | Existing assistants and workflows continue to use the model and can still run.                                                                     |
| **Disabled**   | Cannot be used. Any new request specifying this model is rejected.                | Existing work is redirected to an available replacement model. If no replacement is available, requests fail.                                      |
| **Retired**    | Cannot be used and is hidden from every model list outside this page.             | Assistants and workflows were moved to a replacement model when the model was retired. Any remaining reference is handled as for a disabled model. |

Retired is a final status. It is set only by [retiring a model](#retiring-a-model), and a retired model's status cannot be changed afterwards.

:::warning
Disabling a model that is actively used in production assistants or workflows will redirect those requests to an available replacement. Verify that a suitable replacement exists and that dependent assistants and workflows will continue to function before disabling.

Deprecating a model first is the recommended path: it blocks new selections while letting existing work continue unaffected, giving time to migrate.
:::

![Model status badges — enabled, deprecated, and disabled](./images/global-model-management/model-status-badges.png)

## Filtering the Catalog

Use the filter controls above the table to narrow down the model list:

- **Search**: matches against the model label and base name (case-insensitive).
- **Provider**: filters to a single provider from those present in the catalog.
- **Status**: multi-select filter; leaves all statuses visible when nothing is selected.
- **Premium only**: hides non-premium models.

The status summary line below the section heading reflects the filtered count. Filtering away a row that is currently selected also removes it from the selection automatically.

![Status filter with Deprecated and Disabled selected](./images/global-model-management/filters-applied.png)

## Changing Model Status

### Single Model

1. Locate the model in the table.
2. Use the status selector in the **Status** column to choose **Enabled**, **Deprecated**, or **Disabled**. Retired rows show a read-only **Retired** badge instead of a selector.
3. The row shows an **Unsaved Changes** badge.
4. Click **Apply changes** to persist all pending edits.

### Bulk Update

1. Use the checkboxes to select one or more models. The header checkbox selects all visible and editable models. Switchyard routers and retired models cannot be selected.
2. The **Bulk actions** control appears above the table.
3. Choose the target status from the **Bulk actions** menu.
4. Click **Apply changes** to persist.

![Bulk actions menu with four models selected](./images/global-model-management/model-bulk-actions.png)

## Applying and Discarding Changes

All pending edits — both status changes and global default changes — are saved together.

- **Apply changes**: Saves all pending edits to the platform. The button is disabled when there are no changes or when no enabled model exists for the global default to resolve to.
- **Discard changes**: Reverts all pending edits to the last saved state.

If the page is left with unsaved changes and navigation is attempted, a confirmation prompt appears.

![Rows with pending edits marked by the unsaved-changes indicator](./images/global-model-management/model-unsaved-changes.png)

## Global Default Model

The **Default models** section controls which model is used when an assistant or workflow has no explicit model selection (for example, when the configured model is unavailable or when a new assistant is created without a model preference).

### Options

| Option                     | Behavior                                                                                                                                          |
| -------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Use configured default** | Defers to the deployment-level default from the LiteLLM configuration or native LLM config. This is the initial state for every fresh deployment. |
| **A specific model**       | Uses the selected model as the platform-wide default, overriding whatever the deployment configuration declares.                                  |

Only enabled chat models that are not switchyard routers appear in the default model selector. Deprecated models are excluded.

![Global default model selector open, showing available model options](./images/global-model-management/global-default-selector.png)

### Setting the Default

1. In the **Default models** section, open the selector.
2. Choose **Use configured default** to defer to the deployment configuration, or select a specific model.
3. The selector shows an **Unsaved Changes** badge when the selection differs from the last saved state.
4. Click **Apply changes**.

If the saved default model is later disabled or becomes unavailable, the platform falls back to the next available enabled model automatically. The **Default models** section shows an informational notice when this fallback is active.

### Clearing the Override

Selecting **Use configured default** from the dropdown and then clicking **Apply changes** removes the admin override and returns to the deployment-level default.

## Retiring a Model

Retiring a model moves every assistant and workflow that uses it to a replacement model and marks the model **Retired** in a single step. Either everything succeeds or nothing changes: if any part fails, the model stays deprecated and no assistant or workflow is modified.

:::danger
Retirement cannot be undone. A retired model cannot be enabled, deprecated, or disabled again, and migrated assistants and workflows are not moved back.
:::

### Requirements

- The model is a chat model, is not a router (switchyard or LiteLLM auto-router), and has the **Deprecated** status. Deprecate the model first and apply the change.
- The replacement is an enabled chat model that is not a router (switchyard or LiteLLM auto-router).
- The row has no unsaved edits. While it has a pending status change, **Retire model** is disabled until the change is applied or discarded.

### Steps

1. Locate the deprecated model in the table.
2. Open the **...** menu at the end of the row and select **Retire model**.
3. In the **Replacement model** list, choose the model that assistants and workflows move to. Only enabled chat models that are not routers are listed.
4. Click **Retire model** to confirm.

When the call completes, the dialog shows how many assistants and workflows were migrated and how many workflows were skipped. The table reloads, and the row shows the **Retired** badge. Unsaved edits on other rows are kept.

### What Gets Migrated

| Asset                       | Change                                                                                                                                                                                                                                |
| --------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Assistants**              | References to the retired model, by base name or deployment name, are updated. The chat model moves to the replacement. The image generation model moves to the replacement if it supports image generation and is cleared otherwise. |
| **Assistant configuration** | Only the latest version of each assistant's configuration is updated. Earlier versions in the history are left as they were.                                                                                                          |
| **Workflows**               | Model references in workflow assistants, custom nodes, and the workflow YAML are moved to the replacement. A workflow YAML that references the model is rewritten, which drops its comments and normalizes its formatting.            |

If the retired model supports image generation and the replacement does not, the dialog shows a warning before confirmation. Assistants that use the retired model as their image generation model then fall back to the platform default image model.

A workflow whose YAML cannot be parsed is skipped and keeps referencing the retired model. The dialog reports the number of skipped workflows, and those workflows need to be updated manually.

:::warning
In a deployment with several CodeMie API pods, retire models only after every pod runs a release that supports the **Retired** status. A pod on an earlier release does not recognize the status.
:::

### Rolling Back After a Retirement

A release without the **Retired** status cannot read it: the Global model management page fails to load, and retired models are treated as enabled again. Before rolling back the CodeMie API to such a release, convert retired models to **Disabled**, which keeps them unavailable:

```sql
UPDATE codemie.llm_model_status SET status = 'disabled' WHERE status = 'retired';
```

Then roll back the CodeMie API, and the CodeMie UI if it was updated in the same release. Migrated assistants and workflows stay on their replacement models.

### Retirement API

The same operation is available through the platform API for users with the admin or maintainer role:

```http
POST /v1/admin/llm/{base_name}/retire
```

```json
{
  "target_model": "gpt-5-2025-08-07"
}
```

`{base_name}` is the base name of the deprecated model, and `target_model` is the base name of the replacement. A successful call returns the migration counts:

```json
{
  "message": "Successfully retired model 'gpt-4.1-mini' -> 'gpt-5-2025-08-07'",
  "data": {
    "assistants_updated": 3,
    "assistant_configurations_updated": 3,
    "workflows_updated": 2,
    "workflows_skipped": 1
  }
}
```

| Status code | Cause                                                                                                                              |
| ----------- | ---------------------------------------------------------------------------------------------------------------------------------- |
| `400`       | The source or the replacement is not a chat model or is a router (switchyard or LiteLLM auto-router), or both name the same model. |
| `404`       | The source or the replacement model does not exist in the catalog.                                                                 |
| `409`       | The source model is not deprecated (including a model that is already retired), or the replacement is not enabled.                 |

### Migrating References Without Retiring

The earlier endpoints replace references to a model across assistants, assistant configurations, and workflows without changing any model status. All affected records keep their original update timestamps.

```http
POST /v1/admin/llm/retire
```

| Field                    | Type    | Description                                                                     |
| ------------------------ | ------- | ------------------------------------------------------------------------------- |
| `deprecated_model`       | string  | Base name of the model whose references are replaced.                           |
| `replacement_model`      | string  | Base name of the model that replaces it.                                        |
| `check_models_existence` | boolean | When `true`, validates that both models exist in the catalog before proceeding. |

For several model pairs in a single call:

```http
POST /v1/admin/llm/retire/bulk
```

The bulk endpoint processes each pair independently. A failure on one pair does not affect the others; per-item results are returned in the response.

## Reloading the Model Catalog

When new models are added to or removed from the LiteLLM Proxy configuration without restarting the CodeMie API pod, the catalog can be refreshed:

```
GET /v1/admin/reload
```

This clears the in-memory model cache and re-fetches the model list from the proxy. The catalog on the Global model management page reflects the refreshed list after the next page load.

## Related Configuration

- [AI Models Integration](./ai-models-integration/index.md) — configure model providers and routing at the deployment level.
- [LiteLLM Model Configuration](../extensions/litellm-proxy/model-configuration.md) — add and configure models in the LiteLLM Proxy `config.yaml`.
- [Customer Feature Configuration](./customer-feature-configuration.md) — the `features:projectModelOverride` flag enables a per-project model allow-list and default model selector on project detail pages.
