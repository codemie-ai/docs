---
id: model-configuration
title: LiteLLM Model Configuration
sidebar_label: Model Configuration
sidebar_position: 2
pagination_prev: admin/configuration/extensions/litellm-proxy/budget-configuration
pagination_next: admin/configuration/extensions/litellm-proxy/spend-logs-retention
---

# LiteLLM Model Configuration

## Overview

This guide explains how to add and configure AI models in LiteLLM Proxy for AI/Run CodeMie. LiteLLM acts as a unified gateway to multiple LLM providers.

See the official LiteLLM documentation for [supported providers and models](https://docs.litellm.ai/docs/providers).

## LiteLLM Proxy Config Structure

LiteLLM Proxy uses a `config.yaml` file to define model configurations and other settings.

:::note
In AI/Run CodeMie, this configuration is managed through Helm chart values that generate the underlying LiteLLM config.
:::

The `config.yaml` file contains five main sections:

- **`model_list`**: Array of model routing configurations
- **`litellm_settings`**: Module-level LiteLLM settings
- **`general_settings`**: Global proxy settings (authentication, alerting, etc.)
- **`router_settings`**: Load balancing and routing behavior
- **`credential_list`**: Authentication credentials for different providers

<details>
<summary><strong>Example: Config Structure</strong></summary>

```yaml
// highlight-next-line
model_list:
  - model_name: fake-model-endpoint
    litellm_params:
      model: fake-model-name
    model_info:
      id: fake-model-unique-id
      base_model: fake-base-model-id
      label: "Fake Model Name for Testing"

// highlight-next-line
litellm_settings:
  # ... additional configuration fields

// highlight-next-line
general_settings:
  master_key: sk-1234

// highlight-next-line
router_settings:
  # ... additional configuration fields

// highlight-next-line
credential_list:
  - credential_name: default_aws_credential
    aws_access_key_id: os.environ/AWS_ACCESS_KEY_ID
    aws_secret_access_key: os.environ/AWS_SECRET_ACCESS_KEY
```

</details>

## Model Configuration Structure

Each model entry in the `model_list` array consists of three main sections:

**`model_name`**

- The model name that users specify when making API calls to LiteLLM

  <details>
  <summary><strong>Example: Basic Configuration</strong></summary>

  ```yaml
  model_list:
    // highlight-next-line
    - model_name: claude-sonnet-4-5-20250929
      # ... additional configuration fields

    // highlight-next-line
    - model_name: claude-sonnet-4-6
    # ... additional configuration fields
  ```

  </details>

- Multiple entries can share the same `model_name` for load balancing

  <details>
  <summary><strong>Example: Load Balancing Configuration</strong></summary>

  ```yaml
  model_list:
    // highlight-next-line
    - model_name: claude-sonnet-4-5-20250929
      model_info:
        // highlight-next-line
        id: claude-sonnet-4-5-20250929-unique-id-0
      # ... additional configuration fields

    // highlight-next-line
    - model_name: claude-sonnet-4-5-20250929
      model_info:
        // highlight-next-line
        id: claude-sonnet-4-5-20250929-unique-id-1
      # ... additional configuration fields
  ```

  </details>

**`litellm_params`**

- **`model`**: Backend provider model identifier

  <details>
  <summary><strong>Example: Model Identifiers</strong></summary>

  ```yaml
  model_list:
    - model_name: claude-sonnet-4-5-20250929
      litellm_params:
        // highlight-next-line
        model: bedrock/us.anthropic.claude-sonnet-4-5-20250929-v1:0
      # ... additional configuration fields

    - model_name: gpt-5-2025-08-07
      litellm_params:
        // highlight-next-line
        model: azure/gpt-5-2025-08-07
      # ... additional configuration fields

    - model_name: gemini-3.1-pro
      litellm_params:
        // highlight-next-line
        model: vertex_ai/gemini-3.1-pro-preview
      # ... additional configuration fields
  ```

  </details>

- **`api_base`**: Backend provider API base URL. Required for Azure OpenAI.

  <details>
  <summary><strong>Example: API Base URL</strong></summary>

  ```yaml
  model_list:
    - model_name: claude-sonnet-4-5-20250929
      litellm_params:
        model: bedrock/us.anthropic.claude-sonnet-4-5-20250929-v1:0
      # ... additional configuration fields

    - model_name: gpt-5-2025-08-07
      litellm_params:
        model: azure/gpt-5-2025-08-07
        // highlight-next-line
        api_base: https://your-resource.openai.azure.com/
      # ... additional configuration fields

    - model_name: gemini-3.1-pro
      litellm_params:
        model: vertex_ai/gemini-3.1-pro-preview
      # ... additional configuration fields
  ```

  </details>

- **`api_version`**: Backend provider API version. Applicable for Azure OpenAI.

  <details>
  <summary><strong>Example: API Version</strong></summary>

  ```yaml
  model_list:
    - model_name: claude-sonnet-4-5-20250929
      litellm_params:
        model: bedrock/us.anthropic.claude-sonnet-4-5-20250929-v1:0
      # ... additional configuration fields

    - model_name: gpt-5-2025-08-07
      litellm_params:
        model: azure/gpt-5-2025-08-07
        // highlight-next-line
        api_version: "2025-04-01-preview"
      # ... additional configuration fields

    - model_name: gemini-3.1-pro
      litellm_params:
        model: vertex_ai/gemini-3.1-pro-preview
      # ... additional configuration fields
  ```

  </details>

- **`litellm_credential_name`**: Reference to authentication credentials configured in secrets

  <details>
  <summary><strong>Example: Credentials Configuration</strong></summary>

  ```yaml
  model_list:
    - model_name: claude-sonnet-4-5-20250929
      litellm_params:
        model: bedrock/us.anthropic.claude-sonnet-4-5-20250929-v1:0
        // highlight-next-line
        litellm_credential_name: default_aws_bedrock_credential
      # ... additional configuration fields

    - model_name: gpt-5-2025-08-07
      litellm_params:
        model: azure/gpt-5-2025-08-07
        // highlight-next-line
        litellm_credential_name: default_azure_openai_credential
      # ... additional configuration fields

  credential_list:
    - credential_name: default_aws_bedrock_credential
      credential_values:
        aws_access_key_id: os.environ/AWS_ACCESS_KEY_ID
        aws_secret_access_key: os.environ/AWS_SECRET_ACCESS_KEY

    - credential_name: default_azure_openai_credential
      credential_values:
        tenant_id: os.environ/AZURE_TENANT_ID
        client_id: os.environ/AZURE_CLIENT_ID
        client_secret: os.environ/AZURE_CLIENT_SECRET
  ```

  </details>

- **`additional_drop_params`**: (Optional) Array of parameter names to strip from the request before it reaches the backend provider

  :::warning `user` parameter causes upstream errors
  If a model returns an upstream `string_above_max_length` error for the `user` field (the CodeMie user identifier exceeds the provider's 64-character maximum), surfaced by the CodeMie API as an HTTP 500, drop the `user` parameter before it reaches the provider by adding `additional_drop_params: ["user"]` to the model's `litellm_params`.
  :::

  <details>
  <summary><strong>Example: Dropping the `user` Parameter</strong></summary>

  ```yaml
  model_list:
    - model_name: claude-opus-4-6-vertex
      litellm_params:
        model: vertex_ai/claude-opus-4-6
        // highlight-next-line
        additional_drop_params: ["user"]
      # ... additional configuration fields
  ```

  </details>

**`model_info`**

- **`id`**: Unique identifier for the specific model instance
- **`base_model`**: Base model identifier used to retrieve defaults and pricing from [LiteLLM models database](https://models.litellm.ai/).

  :::info
  Set `base_model` accurately – the same model across different providers or regions may have different costs and capabilities.
  :::

- **`label`**: Human-readable display name shown in CodeMie UI
- **`forbidden_for_web`**: (Optional) Set to `true` to hide this model from CodeMie UI
- **`supports_image_generation`**: (Optional) Set to `true` to include this model in the image generation model selector. Typically combined with `forbidden_for_web: true` since image generation models are not intended for general chat.
- **Effort and temperature flags**: (Optional) CodeMie reads these LiteLLM capability flags to
  decide which **Effort** levels a model offers and whether it accepts `temperature`. They are
  usually filled from the LiteLLM models database; set them in `model_info` only to override it.

  | Flag                              | Effect in CodeMie                                                                                     |
  | --------------------------------- | ----------------------------------------------------------------------------------------------------- |
  | `supports_reasoning`              | Enables `low`, `medium`, `high` for non-Claude models                                                 |
  | `supports_output_config`          | Enables `low`, `medium`, `high` for Claude models (Claude models need this or one of the flags below) |
  | `supports_xhigh_reasoning_effort` | Adds `xhigh`                                                                                          |
  | `supports_max_reasoning_effort`   | Adds `max`                                                                                            |
  | `supports_sampling_params: false` | `temperature` is not sent to the model                                                                |

  Gemini models are limited to `low`, `medium`, `high`. The selected level is sent to the proxy as
  `reasoning_effort`.

- **`default_for_categories`**: Array of categories for default model selection.

  Available categories:

  | Category | Description                     |
  | -------- | ------------------------------- |
  | `global` | Default model for all tasks     |
  | `code`   | Default model for code tasks    |
  | `chat`   | Default model for conversations |

  :::warning Required defaults
  At least one **chat** model and one **embedding** model must have the `global` category assigned.
  :::

  <details>
  <summary><strong>Examples: Default Models</strong></summary>

  ```yaml
  # Note: When using load balancing with multiple entries of the same model_name,
  # all entries must have the default_for_categories field

  # Default chat model
  - model_name: gpt-4.1
    model_info:
      // highlight-next-line
      default_for_categories: [global]
    # ... additional configuration fields

  # Model without default_for_categories - not selected as default for any category
  - model_name: gpt-5-2-2025-12-11
    # ... additional configuration fields

  # Default code model
  - model_name: claude-4-5-sonnet
    model_info:
      // highlight-next-line
      default_for_categories: [code]
    # ... additional configuration fields

  # Model without default_for_categories - not selected as default for any category
  - model_name: claude-sonnet-4-6
    # ... additional configuration fields

  # Default embedding model
  - model_name: codemie-text-embedding-ada-002
    model_info:
      // highlight-next-line
      default_for_categories: [global]
    # ... additional configuration fields
  ```

  </details>

- **`switchyard`**: (Optional) List of Switchyard auto-routing router declarations for this
  model. Only meaningful on a capable model's entry. See
  [Switchyard Auto-Routing](../../codemie/ai-models-integration/switchyard-model-routing.md)
  for the field schema and a worked example.
- **`litellm_router`**: (Optional) Declares that this `model_name` is itself a LiteLLM native
  auto-router rather than a concrete deployment — required for CodeMie to recognize it as
  such and avoid treating it as a normal deployable model. See
  [LiteLLM Native Auto-Routing](../../codemie/ai-models-integration/litellm-native-auto-routing.md)
  for the field schema and a worked example.
- **`mode`**: (Optional) Set to `audio_transcription` to make the model a speech-to-text (STT)
  model. CodeMie lists it in the STT model list and not in the chat model list.
- **`stt_config`**: (Optional) Per-model STT settings: `default_language`,
  `forward_request_headers`, `response_headers`, `response_body_fields` and
  `request_timeout_seconds`. See
  [Speech-to-Text Configuration](../../codemie/speech-to-text-configuration.md).

## Model Configuration Examples

This guide provides tested and verified model configurations currently used in AI/Run CodeMie production. While not all steps for adding new models are covered (refer to the [official LiteLLM documentation](https://docs.litellm.ai/) for comprehensive setup instructions), working examples from the production environment are shared and can be adapted for any deployment.

:::tip
All configuration examples below have been validated and are actively used in CodeMie. They can be used as templates when adding similar models to the environment.
:::

## Models Reference

Configuration examples for these models can be found in the provider-specific sections below.

### AWS Bedrock Models

| Model Name                                      | Description                    |
| ----------------------------------------------- | ------------------------------ |
| [`claude-4-5-sonnet`](#claude-sonnet-45)        | Claude 4.5 Sonnet              |
| [`claude-sonnet-4-6`](#claude-sonnet-46)        | Claude Sonnet 4.6              |
| [`claude-sonnet-5`](#claude-sonnet-5)           | Claude Sonnet 5                |
| [`claude-sonnet-5-5`](#claude-sonnet-55)        | Claude Sonnet 5.5              |
| [`claude-sonnet-5-6`](#claude-sonnet-56)        | Claude Sonnet 5.6              |
| [`claude-fable-5`](#claude-fable-5)             | Claude Fable 5                 |
| [`claude-fable-5-1`](#claude-fable-51)          | Claude Fable 5.1               |
| [`claude-opus-4-5-20251101`](#claude-opus-45)   | Claude Opus 4.5                |
| [`claude-opus-4-6-20260205`](#claude-opus-46)   | Claude Opus 4.6                |
| [`claude-opus-4-7`](#claude-opus-47)            | Claude Opus 4.7                |
| [`claude-opus-4-8`](#claude-opus-48)            | Claude Opus 4.8                |
| [`claude-opus-5-5`](#claude-opus-55)            | Claude Opus 5.5                |
| [`claude-opus-5-6`](#claude-opus-56)            | Claude Opus 5.6                |
| [`claude-haiku-4-5-20251001`](#claude-haiku-45) | Claude Haiku 4.5               |
| [`claude-haiku-5-5`](#claude-haiku-55)          | Claude Haiku 5.5               |
| [`amazon.titan-embed-text-v2:0`](#amazon-titan) | Amazon Titan Embeddings        |
| [`grok-4.6`](#grok-46)                          | Grok 4.6                       |
| [`moonshotai.kimi-k3`](#moonshotai-kimi-k3)     | MoonshotAI Kimi K3             |
| [`gpt-5.4-2026-03-05`](#gpt-54-bedrock-mantle)  | GPT-5.4 (Bedrock Mantle)       |
| [`gpt-5.5-2026-04-24`](#gpt-55-bedrock-mantle)  | GPT-5.5 (Bedrock Mantle)       |
| [`gpt-5.6-luna-2026-07-09`](#gpt-56-luna)       | GPT-5.6 Luna (Bedrock Mantle)  |
| [`gpt-5.6-sol-2026-07-09`](#gpt-56-sol)         | GPT-5.6 Sol (Bedrock Mantle)   |
| [`gpt-5.6-terra-2026-07-09`](#gpt-56-terra)     | GPT-5.6 Terra (Bedrock Mantle) |

### Azure OpenAI Models

| Model Name                                                  | Description            |
| ----------------------------------------------------------- | ---------------------- |
| [`gpt-4.1`](#gpt-41)                                        | GPT-4.1                |
| [`gpt-4.1-mini`](#gpt-41-mini)                              | GPT-4.1 mini           |
| [`gpt-5-2025-08-07`](#gpt-5)                                | GPT-5                  |
| [`gpt-5-mini-2025-08-07`](#gpt-5-mini)                      | GPT-5 mini             |
| [`gpt-5-nano-2025-08-07`](#gpt-5-nano)                      | GPT-5 nano             |
| [`gpt-5-1-codex-2025-11-13`](#gpt-51-codex)                 | GPT-5.1 Codex          |
| [`gpt-5-2-2025-12-11`](#gpt-52)                             | GPT-5.2                |
| [`gpt-5.3-codex-2026-02-24`](#gpt-53-codex)                 | GPT-5.3 Codex          |
| [`gpt-5.4-2026-03-05`](#gpt-54)                             | GPT-5.4                |
| [`gpt-5.5-2026-04-24`](#gpt-55)                             | GPT-5.5                |
| [`gpt-6-luna`](#gpt-6-luna)                                 | GPT-6 Luna             |
| [`gpt-6-sol`](#gpt-6-sol)                                   | GPT-6 Sol              |
| [`gpt-6.1-sol`](#gpt-61-sol)                                | GPT-6.1 Sol            |
| [`gpt-6.1-terra-2026-10-26`](#gpt-61-terra)                 | GPT-6.1 Terra          |
| [`gpt-6.2-sol`](#gpt-62-sol)                                | GPT-6.2 Sol            |
| [`gpt-audio-1.5`](#gpt-audio-15)                            | GPT Audio 1.5          |
| [`codemie-text-embedding-ada-002`](#text-embedding-ada-002) | Text Embedding Ada-002 |
| [`codemie-text-embedding-3-small`](#text-embedding-3-small) | Text Embedding 3 Small |
| [`codemie-text-embedding-3-large`](#text-embedding-3-large) | Text Embedding 3 Large |

### Azure AI Models

| Model Name                            | Description     |
| ------------------------------------- | --------------- |
| [`deepseek-v4-pro`](#deepseek-v4-pro) | DeepSeek V4 Pro |

### Vertex AI Models

| Model Name                                                          | Description                            |
| ------------------------------------------------------------------- | -------------------------------------- |
| [`gemini-3-flash`](#gemini-3-flash)                                 | Gemini 3 Flash                         |
| [`gemini-3.1-pro`](#gemini-31-pro)                                  | Gemini 3.1 Pro                         |
| [`gemini-3.1-flash-image`](#gemini-31-flash-image)                  | Gemini 3.1 Flash Image (Nano Banana 2) |
| [`gemini-nano-banana-2.1`](#gemini-nano-banana-21)                  | Gemini Nano Banana 2.1                 |
| [`gemini-nano-banana-3`](#gemini-nano-banana-3)                     | Gemini Nano Banana 3                   |
| [`gemini-3.5-flash`](#gemini-35-flash)                              | Gemini 3.5 Flash                       |
| [`gemini-3.7-flash`](#gemini-37-flash)                              | Gemini 3.7 Flash                       |
| [`gemini-3.8-flash`](#gemini-38-flash)                              | Gemini 3.8 Flash                       |
| [`gemini-4-argon`](#gemini-4-argon)                                 | Gemini 4 Argon                         |
| [`gemini-4-carbon`](#gemini-4-carbon)                               | Gemini 4 Carbon                        |
| [`gemini-4-hydrogen`](#gemini-4-hydrogen)                           | Gemini 4 Hydrogen                      |
| [`gemini-4-neon`](#gemini-4-neon)                                   | Gemini 4 Neon                          |
| [`gemini-helium-cyber-permissive`](#gemini-helium-cyber-permissive) | Gemini Helium Cyber Permissive         |
| [`text-embedding-005`](#embeddings-for-text)                        | Text Embedding                         |

### GitHub Copilot Models

| Model Name                                                             | Description       |
| ---------------------------------------------------------------------- | ----------------- |
| [`github-copilot-gpt-5`](#github-copilot-gpt-5)                        | GPT-5             |
| [`github-copilot-gpt-5-mini`](#github-copilot-gpt-5-mini)              | GPT-5 Mini        |
| [`github-copilot-gpt-5-1`](#github-copilot-gpt-51)                     | GPT-5.1           |
| [`github-copilot-gpt-5-1-codex-max`](#github-copilot-gpt-51-codex-max) | GPT-5.1 Codex Max |
| [`github-copilot-gpt-5-2`](#github-copilot-gpt-52)                     | GPT-5.2           |
| [`github-copilot-claude-haiku-4.5`](#github-copilot-claude-haiku)      | Claude Haiku 4.5  |
| [`github-copilot-claude-sonnet-4.5`](#github-copilot-claude-sonnet)    | Claude Sonnet 4.5 |
| [`github-copilot-claude-opus-4-5`](#github-copilot-claude-opus)        | Claude Opus 4.5   |

## AWS Bedrock Provider Examples

:::info AWS Bedrock Region Configuration
To use a different AWS region, modify the `aws_region_name` parameter in the model's configuration.

```yaml
model_list:
  - model_name: claude-sonnet-4-6
    litellm_params:
      // highlight-next-line
      aws_region_name: us-west-2
```

:::

### Claude Sonnet

#### Claude Sonnet 4.5

<details>
<summary><strong>Claude 4.5 Sonnet</strong></summary>

```yaml
# US Region
- model_name: claude-4-5-sonnet
  litellm_params:
    model: bedrock/us.anthropic.claude-sonnet-4-5-20250929-v1:0
    litellm_credential_name: default_aws_bedrock_credential
    aws_region_name: us-west-2
  model_info:
    id: claude-4-5-sonnet-us-west-2
    base_model: us.anthropic.claude-sonnet-4-5-20250929-v1:0
    label: "Bedrock Claude 4.5 Sonnet"

# EU Region
- model_name: claude-4-5-sonnet
  litellm_params:
    model: bedrock/eu.anthropic.claude-sonnet-4-5-20250929-v1:0
    litellm_credential_name: default_aws_bedrock_credential
    aws_region_name: eu-central-1
  model_info:
    id: claude-4-5-sonnet-eu-central-1
    base_model: eu.anthropic.claude-sonnet-4-5-20250929-v1:0
    label: "Bedrock Claude 4.5 Sonnet"

# Global routing
- model_name: claude-4-5-sonnet
  litellm_params:
    model: bedrock/global.anthropic.claude-sonnet-4-5-20250929-v1:0
    litellm_credential_name: default_aws_bedrock_credential
    aws_region_name: us-west-2
  model_info:
    id: claude-4-5-sonnet-global-us-west-2
    base_model: global.anthropic.claude-sonnet-4-5-20250929-v1:0
    label: "Bedrock Claude 4.5 Sonnet"
```

</details>

#### Claude Sonnet 4.6

<details>
<summary><strong>Claude Sonnet 4.6</strong></summary>

```yaml
# US Region
- model_name: claude-sonnet-4-6
  litellm_params:
    model: bedrock/us.anthropic.claude-sonnet-4-6
    litellm_credential_name: default_aws_bedrock_credential
    aws_region_name: us-east-1
  model_info:
    id: claude-sonnet-4-6-us-east-1
    base_model: us.anthropic.claude-sonnet-4-6
    label: "Bedrock Claude Sonnet 4.6"
```

</details>

#### Claude Sonnet 5

<details>
<summary><strong>Claude Sonnet 5</strong></summary>

```yaml
# US Region
- model_name: claude-sonnet-5
  litellm_params:
    model: bedrock/us.anthropic.claude-sonnet-5
    litellm_credential_name: default_aws_bedrock_credential
    aws_region_name: us-east-1
  model_info:
    id: claude-sonnet-5-us-east-1
    base_model: us.anthropic.claude-sonnet-5
    label: "Bedrock Claude Sonnet 5"
```

</details>

#### Claude Sonnet 5.5

<details>
<summary><strong>Claude Sonnet 5.5</strong></summary>

```yaml
# Global routing
- model_name: claude-sonnet-5-5
  litellm_params:
    model: bedrock/global.anthropic.claude-sonnet-5-5
    litellm_credential_name: default_aws_bedrock_credential
    aws_region_name: eu-central-1
  model_info:
    id: claude-sonnet-5-5-eu-central-1
    base_model: global.anthropic.claude-sonnet-5-5
    label: "Bedrock Claude Sonnet 5.5"
```

</details>

#### Claude Sonnet 5.6

<details>
<summary><strong>Claude Sonnet 5.6</strong></summary>

```yaml
# US Region
- model_name: claude-sonnet-5-6
  litellm_params:
    model: bedrock/us.anthropic.claude-sonnet-5-6
    litellm_credential_name: default_aws_bedrock_credential
    aws_region_name: us-east-1
  model_info:
    id: claude-sonnet-5-6-us-east-1
    base_model: us.anthropic.claude-sonnet-5-6
    label: "Bedrock Claude Sonnet 5.6"

# US Region
- model_name: claude-sonnet-5-6
  litellm_params:
    model: bedrock/us.anthropic.claude-sonnet-5-6
    litellm_credential_name: default_aws_bedrock_credential
    aws_region_name: us-west-2
  model_info:
    id: claude-sonnet-5-6-us-west-2
    base_model: us.anthropic.claude-sonnet-5-6
    label: "Bedrock Claude Sonnet 5.6"
```

</details>

### Claude Fable

:::warning AWS data retention requirement
Every Claude Fable model on Amazon Bedrock is only available when the AWS account's data retention mode is set to `aws_review` (this mode replaces the legacy `provider_data_share` mode). With this mode, your prompts and completions may be retained for human review carried out by AWS within the AWS boundary — Anthropic does not review your content, and your content is **not** shared with Anthropic. Some model providers require Amazon to conduct this review as a condition of access to their models, and the Claude Fable family requires it. Enabling this mode is an account/region-level AWS setting (configured through AWS's Data Retention API or console), not a LiteLLM configuration option. Review your organization's data-sovereignty and compliance requirements before enabling it. Without this setting, requests fail with `data retention mode 'default' is not available for this model`. See [Amazon Bedrock data retention](https://docs.aws.amazon.com/bedrock/latest/userguide/data-retention.html) for the full mode reference.
:::

#### Claude Fable 5

<details>
<summary><strong>Claude Fable 5</strong></summary>

```yaml
# US Region
- model_name: claude-fable-5
  litellm_params:
    model: bedrock/us.anthropic.claude-fable-5
    litellm_credential_name: default_aws_bedrock_credential
    aws_region_name: us-west-2
  model_info:
    id: claude-fable-5-us-west-2
    base_model: us.anthropic.claude-fable-5
    label: "Bedrock Claude Fable 5"

# Global routing
- model_name: claude-fable-5
  litellm_params:
    model: bedrock/global.anthropic.claude-fable-5
    litellm_credential_name: default_aws_bedrock_credential
    aws_region_name: eu-central-1
  model_info:
    id: claude-fable-5-eu-central-1
    base_model: global.anthropic.claude-fable-5
    label: "Bedrock Claude Fable 5"
```

</details>

#### Claude Fable 5.1

See the [AWS data retention requirement](#claude-fable) above — it applies to Claude Fable 5.1 as well.

<details>
<summary><strong>Claude Fable 5.1</strong></summary>

```yaml
# US Region
- model_name: claude-fable-5-1
  litellm_params:
    model: bedrock/us.anthropic.claude-fable-5-1
    litellm_credential_name: default_aws_bedrock_credential
    aws_region_name: us-west-2
  model_info:
    id: claude-fable-5-1-us-west-2
    base_model: us.anthropic.claude-fable-5-1
    label: "Bedrock Claude Fable 5.1"

# Global routing
- model_name: claude-fable-5-1
  litellm_params:
    model: bedrock/global.anthropic.claude-fable-5-1
    litellm_credential_name: default_aws_bedrock_credential
    aws_region_name: eu-central-1
  model_info:
    id: claude-fable-5-1-eu-central-1
    base_model: global.anthropic.claude-fable-5-1
    label: "Bedrock Claude Fable 5.1"
```

</details>

### Claude Haiku

#### Claude Haiku 4.5

<details>
<summary><strong>Claude Haiku 4.5</strong></summary>

```yaml
# US Region
- model_name: claude-haiku-4-5-20251001
  litellm_params:
    model: bedrock/us.anthropic.claude-haiku-4-5-20251001-v1:0
    litellm_credential_name: default_aws_bedrock_credential
    aws_region_name: us-west-2
  model_info:
    id: claude-4-5-haiku-us-west-2
    base_model: us.anthropic.claude-haiku-4-5-20251001-v1:0
    label: "Bedrock Claude Haiku 4.5"

# EU Region
- model_name: claude-haiku-4-5-20251001
  litellm_params:
    model: bedrock/eu.anthropic.claude-haiku-4-5-20251001-v1:0
    litellm_credential_name: default_aws_bedrock_credential
    aws_region_name: eu-central-1
  model_info:
    id: claude-4-5-haiku-eu-central-1
    base_model: eu.anthropic.claude-haiku-4-5-20251001-v1:0
    label: "Bedrock Claude Haiku 4.5"
```

</details>

#### Claude Haiku 5.5

<details>
<summary><strong>Claude Haiku 5.5</strong></summary>

```yaml
# EU Region
- model_name: claude-haiku-5-5
  litellm_params:
    model: bedrock/eu.anthropic.claude-haiku-5-5
    litellm_credential_name: default_aws_bedrock_credential
    aws_region_name: eu-central-1
  model_info:
    id: claude-haiku-5-5-eu-central-1
    base_model: eu.anthropic.claude-haiku-5-5
    label: "Bedrock Claude Haiku 5.5"
```

</details>

### Claude Opus

#### Claude Opus 4.5

<details>
<summary><strong>Claude Opus 4.5</strong></summary>

```yaml
# US Region
- model_name: claude-opus-4-5-20251101
  litellm_params:
    model: bedrock/us.anthropic.claude-opus-4-5-20251101-v1:0
    litellm_credential_name: default_aws_bedrock_credential
    aws_region_name: us-west-2
  model_info:
    id: claude-opus-4-5-20251101-us-west-2
    base_model: us.anthropic.claude-opus-4-5-20251101-v1:0
    label: "Bedrock Claude Opus 4.5"

# EU Region
- model_name: claude-opus-4-5-20251101
  litellm_params:
    model: bedrock/eu.anthropic.claude-opus-4-5-20251101-v1:0
    litellm_credential_name: default_aws_bedrock_credential
    aws_region_name: eu-central-1
  model_info:
    id: claude-opus-4-5-20251101-eu-central-1
    base_model: anthropic.claude-opus-4-5-20251101-v1:0
    label: "Bedrock Claude Opus 4.5"
```

</details>

#### Claude Opus 4.6

<details>
<summary><strong>Claude Opus 4.6</strong></summary>

```yaml
# US Region
- model_name: claude-opus-4-6-20260205
  litellm_params:
    model: bedrock/us.anthropic.claude-opus-4-6-v1
    litellm_credential_name: default_aws_bedrock_credential
    aws_region_name: us-west-2
  model_info:
    id: claude-opus-4-6-20260205-us-west-2
    base_model: us.anthropic.claude-opus-4-6-v1
    label: "Bedrock Claude Opus 4.6"

# EU Region
- model_name: claude-opus-4-6-20260205
  litellm_params:
    model: bedrock/eu.anthropic.claude-opus-4-6-v1
    litellm_credential_name: default_aws_bedrock_credential
    aws_region_name: eu-central-1
  model_info:
    id: claude-opus-4-6-20260205-eu-central-1
    base_model: eu.anthropic.claude-opus-4-6-v1
    label: "Bedrock Claude Opus 4.6"
```

</details>

#### Claude Opus 4.7

<details>
<summary><strong>Claude Opus 4.7</strong></summary>

```yaml
# US Region
- model_name: claude-opus-4-7
  litellm_params:
    model: bedrock/us.anthropic.claude-opus-4-7
    litellm_credential_name: default_aws_bedrock_credential
    aws_region_name: us-west-2
  model_info:
    id: claude-opus-4-7-us-west-2
    base_model: us.anthropic.claude-opus-4-7
    label: "Bedrock Claude Opus 4.7"

# EU Region
- model_name: claude-opus-4-7
  litellm_params:
    model: bedrock/eu.anthropic.claude-opus-4-7
    litellm_credential_name: default_aws_bedrock_credential
    aws_region_name: eu-central-1
  model_info:
    id: claude-opus-4-7-eu-central-1
    base_model: eu.anthropic.claude-opus-4-7
    label: "Bedrock Claude Opus 4.7"
```

</details>

#### Claude Opus 4.8 {#claude-opus-48}

<details>
<summary><strong>Claude Opus 4.8</strong></summary>

```yaml
# US Region
- model_name: claude-opus-4-8
  litellm_params:
    model: bedrock/us.anthropic.claude-opus-4-8
    litellm_credential_name: default_aws_bedrock_credential
    aws_region_name: us-west-2
  model_info:
    id: claude-opus-4-8-us-west-2
    base_model: us.anthropic.claude-opus-4-8
    label: "Bedrock Claude Opus 4.8"

# EU Region
- model_name: claude-opus-4-8
  litellm_params:
    model: bedrock/eu.anthropic.claude-opus-4-8
    litellm_credential_name: default_aws_bedrock_credential
    aws_region_name: eu-central-1
  model_info:
    id: claude-opus-4-8-eu-central-1
    base_model: eu.anthropic.claude-opus-4-8
    label: "Bedrock Claude Opus 4.8"
```

</details>

#### Claude Opus 5.5

<details>
<summary><strong>Claude Opus 5.5</strong></summary>

```yaml
# EU Region
- model_name: claude-opus-5-5
  litellm_params:
    model: bedrock/eu.anthropic.claude-opus-5-5
    litellm_credential_name: default_aws_bedrock_credential
    aws_region_name: eu-central-1
  model_info:
    id: claude-opus-5-5-eu-central-1
    base_model: eu.anthropic.claude-opus-5-5
    label: "Bedrock Claude Opus 5.5"

# US Region
- model_name: claude-opus-5-5
  litellm_params:
    model: bedrock/us.anthropic.claude-opus-5-5
    litellm_credential_name: default_aws_bedrock_credential
    aws_region_name: us-west-2
  model_info:
    id: claude-opus-5-5-us-west-2
    base_model: us.anthropic.claude-opus-5-5
    label: "Bedrock Claude Opus 5.5"
```

</details>

#### Claude Opus 5.6

<details>
<summary><strong>Claude Opus 5.6</strong></summary>

```yaml
# Global routing
- model_name: claude-opus-5-6
  litellm_params:
    model: bedrock/global.anthropic.claude-opus-5-6
    litellm_credential_name: default_aws_bedrock_credential
    aws_region_name: eu-central-1
  model_info:
    id: claude-opus-5-6-eu-central-1
    base_model: global.anthropic.claude-opus-5-6
    label: "Bedrock Claude Opus 5.6"

# US Region
- model_name: claude-opus-5-6
  litellm_params:
    model: bedrock/us.anthropic.claude-opus-5-6
    litellm_credential_name: default_aws_bedrock_credential
    aws_region_name: us-west-2
  model_info:
    id: claude-opus-5-6-us-west-2
    base_model: us.anthropic.claude-opus-5-6
    label: "Bedrock Claude Opus 5.6"
```

</details>

### Grok

#### Grok 4.6

<details>
<summary><strong>Grok 4.6</strong></summary>

```yaml
# US Region
- model_name: grok-4.6
  litellm_params:
    model: bedrock/us.xai.grok-4.6
    litellm_credential_name: default_aws_bedrock_credential
    aws_region_name: us-east-1
  model_info:
    id: grok-4.6-us-east-1
    base_model: us.xai.grok-4.6
    label: "Grok 4.6"
```

</details>

### MoonshotAI

#### MoonshotAI Kimi K3

<details>
<summary><strong>MoonshotAI Kimi K3</strong></summary>

```yaml
# Global routing
- model_name: moonshotai.kimi-k3
  litellm_params:
    model: bedrock/global.moonshotai.kimi-k3
    litellm_credential_name: default_aws_bedrock_credential
    aws_region_name: us-east-1
    additional_drop_params: ["temperature", "top_p", "topP"]
  model_info:
    id: moonshotai-kimi-k3-global-us-east-1
    base_model: bedrock/global.moonshotai.kimi-k3
    label: "Bedrock MoonshotAI Kimi K3"
```

</details>

### GPT (Bedrock Mantle)

:::info Bedrock Mantle Configuration
GPT models hosted through Amazon Bedrock's Mantle offering use the `bedrock_mantle/openai.*` model identifier instead of the standard `bedrock/` prefix, and require an `aws_bedrock_project_id` in addition to `litellm_credential_name` and `aws_region_name`.
:::

#### GPT-5.4 (Bedrock Mantle) {#gpt-54-bedrock-mantle}

<details>
<summary><strong>GPT-5.4 (Bedrock Mantle)</strong></summary>

```yaml
# US Region (us-east-1)
- model_name: gpt-5.4-2026-03-05
  litellm_params:
    model: bedrock_mantle/openai.gpt-5.4
    litellm_credential_name: default_aws_bedrock_credential
    aws_region_name: us-east-1
    aws_bedrock_project_id: os.environ/BEDROCK_MANTLE_PROJECT_ID_US_EAST-1
    // highlight-next-line
    additional_drop_params: ["user"]
  model_info:
    id: gpt-5.4-us-east-1
    base_model: bedrock_mantle/openai.gpt-5.4
    label: "GPT-5.4"
```

</details>

#### GPT-5.5 (Bedrock Mantle) {#gpt-55-bedrock-mantle}

<details>
<summary><strong>GPT-5.5 (Bedrock Mantle)</strong></summary>

```yaml
# US Region (us-east-1)
- model_name: gpt-5.5-2026-04-24
  litellm_params:
    model: bedrock_mantle/openai.gpt-5.5
    litellm_credential_name: default_aws_bedrock_credential
    aws_region_name: us-east-1
    aws_bedrock_project_id: os.environ/BEDROCK_MANTLE_PROJECT_ID_US_EAST-1
    // highlight-next-line
    additional_drop_params: ["user", "top_p"]
  model_info:
    id: gpt-5.5-us-east-1
    base_model: bedrock_mantle/openai.gpt-5.5
    label: "GPT-5.5"
```

</details>

#### GPT-5.6 Luna {#gpt-56-luna}

<details>
<summary><strong>GPT-5.6 Luna</strong></summary>

```yaml
# US Region (us-east-1)
- model_name: gpt-5.6-luna-2026-07-09
  litellm_params:
    model: bedrock_mantle/openai.gpt-5.6-luna
    litellm_credential_name: default_aws_bedrock_credential
    aws_region_name: us-east-1
    aws_bedrock_project_id: os.environ/BEDROCK_MANTLE_PROJECT_ID_US_EAST-1
    // highlight-next-line
    additional_drop_params: ["user", "top_p"]
  model_info:
    id: gpt-5.6-luna-2026-07-09-us-east-1
    base_model: bedrock_mantle/openai.gpt-5.6-luna
    label: "GPT-5.6 Luna"
```

</details>

#### GPT-5.6 Sol {#gpt-56-sol}

<details>
<summary><strong>GPT-5.6 Sol</strong></summary>

```yaml
# US Region (us-east-1)
- model_name: gpt-5.6-sol-2026-07-09
  litellm_params:
    model: bedrock_mantle/openai.gpt-5.6-sol
    litellm_credential_name: default_aws_bedrock_credential
    aws_region_name: us-east-1
    aws_bedrock_project_id: os.environ/BEDROCK_MANTLE_PROJECT_ID_US_EAST-1
    // highlight-next-line
    additional_drop_params: ["user"]
  model_info:
    id: gpt-5.6-sol-2026-07-09-us-east-1
    base_model: bedrock_mantle/openai.gpt-5.6-sol
    label: "GPT-5.6 Sol"
```

</details>

#### GPT-5.6 Terra {#gpt-56-terra}

<details>
<summary><strong>GPT-5.6 Terra</strong></summary>

```yaml
# US Region (us-east-1)
- model_name: gpt-5.6-terra-2026-07-09
  litellm_params:
    model: bedrock_mantle/openai.gpt-5.6-terra
    litellm_credential_name: default_aws_bedrock_credential
    aws_region_name: us-east-1
    aws_bedrock_project_id: os.environ/BEDROCK_MANTLE_PROJECT_ID_US_EAST-1
    // highlight-next-line
    additional_drop_params: ["user", "top_p"]
  model_info:
    id: gpt-5.6-terra-2026-07-09-us-east-1
    base_model: bedrock_mantle/openai.gpt-5.6-terra
    label: "GPT-5.6 Terra"
```

</details>

### Amazon Titan

<details>
<summary><strong>Amazon Titan</strong></summary>

```yaml
# US Region
- model_name: amazon.titan-embed-text-v2:0
  litellm_params:
    model: bedrock/amazon.titan-embed-text-v2:0
    litellm_credential_name: default_aws_bedrock_credential
    aws_region_name: us-west-2
  model_info:
    id: titan-us-west-2
    base_model: amazon.titan-embed-text-v2:0
    label: "Titan Embed Text v2.0"

# EU Region
- model_name: amazon.titan-embed-text-v2:0
  litellm_params:
    model: bedrock/amazon.titan-embed-text-v2:0
    litellm_credential_name: default_aws_bedrock_credential
    aws_region_name: eu-central-1
  model_info:
    id: titan-eu-central-1
    base_model: amazon.titan-embed-text-v2:0
    label: "Titan Embed Text v2.0"
```

</details>

## Azure OpenAI Provider Examples

:::info Azure OpenAI Region Configuration
The region for model deployment is configured at OpenAI/Foundry account level which provides endpoint URL to be configured as `api_base` parameter.

Azure process inference data differently depending on Deployment type of a particular model.
Combining Account's region with model Deployment type gives possibility to restrict data processing within required region.
Consult with [Microsoft documentation](https://learn.microsoft.com/en-us/azure/foundry/foundry-models/concepts/deployment-types#choose-the-right-deployment-type) to select correct deployment type for your models.

```yaml
model_list:
  - model_name: gpt-5-2-2025-12-11
    litellm_params:
      model: azure/gpt-5.2-2025-12-11
      // highlight-next-line
      api_base: https://your-resource.openai.azure.com/
      litellm_credential_name: default_azure_openai_credential
```

:::

:::info Azure OpenAI API version configuration
The very new models may require a particular version of Azure API. For example, gpt-5.3-codex models require API version `2025-03-01-preview` or newer.
Therefore, if your CLI client doesn't add compatible `api-version` to the request or CodeMie instance is configured to use older API version, the model may not work.
To fix the issue, set `api_version` parameter to the `litellm_params` as shown [below](#gpt-53-codex-with-chat-compatibility-mode).

Otherwise, if client explicitly set `api-version` in request LiteLLM uses it instead of configured value.

```yaml
model_list:
  - model_name: gpt-5.3-codex
    litellm_params:
      model: azure/gpt-5.3-codex
      api_base: https://your-resource.openai.azure.com/
      // highlight-next-line
      api_version: 2025-03-01-preview
      litellm_credential_name: default_azure_openai_credential
```

:::

### GPT-4.1 series

#### GPT-4.1

<details>
<summary><strong>GPT-4.1</strong></summary>

```yaml
# US Region
- model_name: gpt-4.1
  litellm_params:
    model: azure/gpt-4.1-2025-04-14
    api_base: https://api-base-eastus-0.openai.azure.com/
    litellm_credential_name: default_azure_openai_credential
  model_info:
    id: gpt-4.1-eastus-0
    base_model: azure/gpt-4.1-2025-04-14
    label: "GPT-4.1 2025-04-14"

# EU Region
- model_name: gpt-4.1
  litellm_params:
    model: azure/gpt-4.1-2025-04-14
    api_base: https://api-base-eastus-0.openai.azure.com/
    litellm_credential_name: default_azure_openai_credential
  model_info:
    id: gpt-4.1-swedencentral-0
    base_model: azure/gpt-4.1-2025-04-14
    label: "GPT-4.1 2025-04-14"
```

</details>

#### GPT-4.1 Mini

<details>
<summary><strong>GPT-4.1 Mini</strong></summary>

```yaml
- model_name: gpt-4.1-mini
  litellm_params:
    model: azure/gpt-4.1-mini-2025-04-14
    api_base: https://api-base-swedencentral-0.openai.azure.com/
    litellm_credential_name: default_azure_openai_credential
  model_info:
    id: gpt-4.1-mini-swedencentral-0
    base_model: azure/gpt-4.1-mini-2025-04-14
    label: "GPT-4.1 mini 2025-04-14"
```

</details>

### GPT-5 series

#### GPT-5

<details>
<summary><strong>GPT-5</strong></summary>

```yaml
# US Region
- model_name: gpt-5-2025-08-07
  litellm_params:
    model: azure/gpt-5-2025-08-07
    api_base: https://api-base-eastus-0.openai.azure.com/
    litellm_credential_name: default_azure_openai_credential
  model_info:
    id: gpt-5-2025-08-07-eastus-0
    base_model: azure/gpt-5-2025-08-07
    label: "GPT-5 2025-08-07"
    top_p: false

# EU Region
- model_name: gpt-5-2025-08-07
  litellm_params:
    model: azure/gpt-5-2025-08-07
    api_base: https://api-base-swedencentral-0.openai.azure.com/
    litellm_credential_name: default_azure_openai_credential
  model_info:
    id: gpt-5-2025-08-07-swedencentral-0
    base_model: azure/gpt-5-2025-08-07
    label: "GPT-5 2025-08-07"
    top_p: false
```

</details>

#### GPT-5 Mini

<details>
<summary><strong>GPT-5 Mini</strong></summary>

```yaml
# US Region
- model_name: gpt-5-mini-2025-08-07
  litellm_params:
    model: azure/gpt-5-mini-2025-08-07
    api_base: https://api-base-eastus2-0.openai.azure.com/
    litellm_credential_name: default_azure_openai_credential
  model_info:
    id: gpt-5-mini-2025-08-07-eastus2-0
    base_model: azure/gpt-5-mini-2025-08-07
    label: "GPT-5 Mini 2025-08-07"
    top_p: false

# EU Region
- model_name: gpt-5-mini-2025-08-07
  litellm_params:
    model: azure/gpt-5-mini-2025-08-07
    api_base: https://api-base-swedencentral-0.openai.azure.com/
    litellm_credential_name: default_azure_openai_credential
  model_info:
    id: gpt-5-mini-2025-08-07-swedencentral-0
    base_model: azure/gpt-5-mini-2025-08-07
    label: "GPT-5 Mini 2025-08-07"
    top_p: false
```

</details>

#### GPT-5 Nano

<details>
<summary><strong>GPT-5 Nano</strong></summary>

```yaml
# US Region
- model_name: gpt-5-nano-2025-08-07
  litellm_params:
    model: azure/gpt-5-nano-2025-08-07
    api_base: https://api-base-eastus2-0.openai.azure.com/
    litellm_credential_name: default_azure_openai_credential
  model_info:
    id: gpt-5-nano-2025-08-07-eastus2-0
    base_model: azure/gpt-5-nano-2025-08-07
    label: "GPT-5 Nano 2025-08-07"
    top_p: false

# EU Region
- model_name: gpt-5-nano-2025-08-07
  litellm_params:
    model: azure/gpt-5-nano-2025-08-07
    api_base: https://api-base-swedencentral-0.openai.azure.com/
    litellm_credential_name: default_azure_openai_credential
  model_info:
    id: gpt-5-nano-2025-08-07-swedencentral-0
    base_model: azure/gpt-5-nano-2025-08-07
    label: "GPT-5 Nano 2025-08-07"
    top_p: false
```

</details>

### GPT-5.1 series

#### GPT-5.1 Codex

<details>
<summary><strong>GPT-5.1 Codex</strong></summary>

```yaml
# US Region
- model_name: gpt-5-1-codex-2025-11-13
  litellm_params:
    model: azure/gpt-5.1-codex-2025-11-13
    api_base: https://api-base-eastus2-0.openai.azure.com/
    litellm_credential_name: default_azure_openai_credential
  model_info:
    id: gpt-5-1-codex-2025-11-13-eastus2-0
    base_model: azure/gpt-5.1-codex-2025-11-13
    label: "GPT-5.1 Codex 2025-11-13"
    forbidden_for_web: true

# EU Region
- model_name: gpt-5-1-codex-2025-11-13
  litellm_params:
    model: azure/gpt-5.1-codex-2025-11-13
    api_base: https://api-base-swedencentral-0.openai.azure.com/
    litellm_credential_name: default_azure_openai_credential
  model_info:
    id: gpt-5-1-codex-2025-11-13-swedencentral-0
    base_model: azure/gpt-5.1-codex-2025-11-13
    label: "GPT-5.1 Codex 2025-11-13"
    forbidden_for_web: true
```

</details>

### GPT-5.2 series

#### GPT-5.2

<details>
<summary><strong>GPT-5.2</strong></summary>

```yaml
# US Region
- model_name: gpt-5-2-2025-12-11
  litellm_params:
    model: azure/gpt-5.2-2025-12-11
    api_base: https://api-base-eastus2-0.openai.azure.com/
    litellm_credential_name: default_azure_openai_credential
  model_info:
    id: gpt-5-2-2025-12-11-eastus2-0
    base_model: azure/gpt-5.2-2025-12-11
    label: "GPT-5.2 2025-12-11"

# EU Region
- model_name: gpt-5-2-2025-12-11
  litellm_params:
    model: azure/gpt-5.2-2025-12-11
    api_base: https://api-base-swedencentral-0.openai.azure.com/
    litellm_credential_name: default_azure_openai_credential
  model_info:
    id: gpt-5-2-2025-12-11-swedencentral-0
    base_model: azure/gpt-5.2-2025-12-11
    label: "GPT-5.2 2025-12-11"
```

</details>

### GPT-5.3 series

<details>
<summary><strong>GPT-5.3-Chat</strong></summary>

```yaml
# US Region
- model_name: gpt-5.3-chat-2026-03-03
  litellm_params:
    model: azure/gpt-5.3-chat-2026-03-03
    api_base: https://api-base-eastus2-0.openai.azure.com/
    litellm_credential_name: default_azure_openai_credential
  model_info:
    id: gpt-5.3-chat-2026-03-03-eastus2-0
    base_model: azure/gpt-5.3-chat
    label: "GPT-5.3 Chat 2026-03-03"

# EU Region
- model_name: gpt-5.3-chat-2026-03-03
  litellm_params:
    model: azure/gpt-5.3-chat-2026-03-03
    api_base: https://api-base-swedencentral-0.openai.azure.com/
    litellm_credential_name: default_azure_openai_credential
  model_info:
    id: gpt-5.3-chat-2026-03-03-swedencentral-0
    base_model: azure/gpt-5.3-chat
    label: "GPT-5.3 Chat 2026-03-03"
```

</details>

### GPT-5.4 series

#### GPT-5.4

<details>
<summary><strong>GPT-5.4</strong></summary>

```yaml
# US Region
- model_name: gpt-5.4-2026-03-05
  litellm_params:
    model: azure/gpt-5.4-2026-03-05
    api_base: https://api-base-eastus2-0.openai.azure.com/
    litellm_credential_name: default_azure_openai_credential
  model_info:
    id: gpt-5-4-2026-03-05-eastus2-0
    base_model: azure/gpt-5.4-2026-03-05
    label: "GPT-5.4"

# EU Region
- model_name: gpt-5.4-2026-03-05
  litellm_params:
    model: azure/gpt-5.4-2026-03-05
    api_base: https://api-base-swedencentral-0.openai.azure.com/
    litellm_credential_name: default_azure_openai_credential
  model_info:
    id: gpt-5-4-2026-03-05-swedencentral-0
    base_model: azure/gpt-5.4-2026-03-05
    label: "GPT-5.4"
```

</details>

### GPT-5.5 series

#### GPT-5.5

<details>
<summary><strong>GPT-5.5</strong></summary>

```yaml
# US Region
- model_name: gpt-5.5-2026-04-24
  litellm_params:
    model: azure/gpt-5.5-2026-04-24
    api_base: https://api-base-eastus2-0.openai.azure.com/
    litellm_credential_name: default_azure_openai_credential
  model_info:
    id: gpt-5-5-2026-04-24-eastus2-0
    base_model: azure/gpt-5.5
    label: "GPT-5.5"

# EU Region
- model_name: gpt-5.5-2026-04-24
  litellm_params:
    model: azure/gpt-5.5-2026-04-24
    api_base: https://api-base-swedencentral-0.openai.azure.com/
    litellm_credential_name: default_azure_openai_credential
  model_info:
    id: gpt-5-5-2026-04-24-swedencentral-0
    base_model: azure/gpt-5.5
    label: "GPT-5.5"
```

</details>

### GPT-6 series

#### GPT-6 Luna

<details>
<summary><strong>GPT-6 Luna</strong></summary>

```yaml
- model_name: gpt-6-luna
  litellm_params:
    model: azure/gpt-6-luna-2026-09-22
    api_base: https://api-base-polandcentral-0.openai.azure.com/
    litellm_credential_name: default_azure_openai_credential
    additional_drop_params: ["temperature", "top_p"]
  model_info:
    id: gpt-6-luna-polandcentral-0
    base_model: azure/gpt-6-luna
    label: "GPT-6 Luna"
    mode: responses
```

</details>

#### GPT-6 Sol

<details>
<summary><strong>GPT-6 Sol</strong></summary>

```yaml
- model_name: gpt-6-sol
  litellm_params:
    model: azure/gpt-6-sol-2026-09-22
    api_base: https://api-base-polandcentral-0.openai.azure.com/
    litellm_credential_name: default_azure_openai_credential
    additional_drop_params: ["temperature", "top_p"]
  model_info:
    id: gpt-6-sol-polandcentral-0
    base_model: azure/gpt-6-sol
    label: "GPT-6 Sol"
    mode: responses
```

</details>

### GPT-6.1 series

#### GPT-6.1 Sol

<details>
<summary><strong>GPT-6.1 Sol</strong></summary>

```yaml
- model_name: gpt-6.1-sol
  litellm_params:
    model: azure/gpt-6.1-sol-2026-09-29
    api_base: https://api-base-polandcentral-0.openai.azure.com/
    litellm_credential_name: default_azure_openai_credential
    additional_drop_params: ["temperature", "top_p"]
  model_info:
    id: gpt-6.1-sol-polandcentral-0
    base_model: azure/gpt-6.1-sol
    label: "GPT-6.1 Sol"
    mode: responses
```

</details>

#### GPT-6.1 Terra

<details>
<summary><strong>GPT-6.1 Terra</strong></summary>

```yaml
- model_name: gpt-6.1-terra-2026-10-26
  litellm_params:
    model: azure/gpt-6.1-terra-2026-10-26
    api_base: https://api-base-polandcentral-0.openai.azure.com/
    litellm_credential_name: default_azure_openai_credential
    additional_drop_params: ["temperature", "top_p"]
  model_info:
    id: gpt-6.1-terra-2026-10-26-polandcentral-0
    base_model: azure/gpt-6.1-terra
    label: "GPT-6.1 Terra"
    mode: responses
```

</details>

### GPT-6.2 series

#### GPT-6.2 Sol

<details>
<summary><strong>GPT-6.2 Sol</strong></summary>

```yaml
- model_name: gpt-6.2-sol
  litellm_params:
    model: azure/gpt-6.2-sol-2026-11-17
    api_base: https://api-base-polandcentral-0.openai.azure.com/
    litellm_credential_name: default_azure_openai_credential
    additional_drop_params: ["temperature", "top_p"]
  model_info:
    id: gpt-6.2-sol-polandcentral-0
    base_model: azure/gpt-6.2-sol
    label: "GPT-6.2 Sol"
    mode: responses
```

</details>

### GPT Audio series

#### GPT Audio 1.5

<details>
<summary><strong>GPT Audio 1.5</strong></summary>

```yaml
- model_name: gpt-audio-1.5
  litellm_params:
    model: azure/gpt-audio-1.5-2026-02-23
    api_base: https://api-base-swedencentral.services.ai.azure.com
    litellm_credential_name: default_azure_openai_credential
  model_info:
    id: gpt-audio-1.5-swedencentral
    base_model: azure/gpt-audio-1.5
    label: "GPT Audio 1.5"
    mode: chat
```

</details>

### GPT-5-codex

#### GPT-5.3-codex

<details>
<summary><strong>GPT-5.3 Codex</strong></summary>

```yaml
# US Region
- model_name: gpt-5.3-codex-2026-02-24
  litellm_params:
    model: azure/gpt-5.3-codex-2026-02-24
    api_base: https://api-base-eastus2-0.openai.azure.com/
    litellm_credential_name: default_azure_openai_credential
  model_info:
    id: gpt-5-3-codex-2026-02-24-eastus2-0
    base_model: azure/gpt-5.3-codex
    label: "GPT-5.3 Codex 2026-02-24"
    forbidden_for_web: true

# EU Region
- model_name: gpt-5.3-codex-2026-02-24
  litellm_params:
    model: azure/gpt-5.3-codex-2026-02-24
    api_base: https://api-base-swedencentral-0.openai.azure.com/
    litellm_credential_name: default_azure_openai_credential
  model_info:
    id: gpt-5-3-codex-2026-02-24-swedencentral-0
    base_model: azure/gpt-5.3-codex
    label: "GPT-5.3 Codex 2026-02-24"
    forbidden_for_web: true
```

</details>

#### GPT-5.3 Codex with Chat Compatibility Mode

<details>
<summary><strong>GPT-5.3 Codex with chat compatibility</strong></summary>

```yaml
# US Region
- model_name: gpt-5.3-codex-2026-02-24
  litellm_params:
    // highlight-next-line
    model: azure/responses/gpt-5.3-codex-2026-02-24
    api_base: https://api-base-eastus2-0.openai.azure.com/
    litellm_credential_name: default_azure_openai_credential
    // highlight-next-line
    api_version: "2025-04-01-preview"
  model_info:
    id: gpt-5-3-codex-2026-02-24-eastus2-0
    base_model: azure/gpt-5.3-codex
    label: "GPT-5.3 Codex 2026-02-24"
```

</details>

### Text-embedding series

#### text-embedding-ada-002

<details>
<summary><strong>text-embedding-ada-002</strong></summary>

```yaml
# US Region
- model_name: codemie-text-embedding-ada-002
  litellm_params:
    model: azure/text-embedding-ada-002
    api_base: https://api-base-eastus-0.openai.azure.com/
    litellm_credential_name: default_azure_openai_credential
  model_info:
    id: ada-002-eastus-0
    base_model: azure/text-embedding-ada-002
    label: "Text Embedding Ada"
    mode: embedding

# EU Region
- model_name: codemie-text-embedding-ada-002
  litellm_params:
    model: azure/text-embedding-ada-002
    api_base: https://api-base-swedencentral-0.openai.azure.com/
    litellm_credential_name: default_azure_openai_credential
  model_info:
    id: ada-002-swedencentral-0
    base_model: azure/text-embedding-ada-002
    label: "Text Embedding Ada"
    mode: embedding
```

</details>

#### text-embedding-3-small

<details>
<summary><strong>text-embedding-3-small</strong></summary>

```yaml
# US Region
- model_name: codemie-text-embedding-3-small
  litellm_params:
    model: azure/text-embedding-3-small
    api_base: https://api-base-eastus-0.openai.azure.com/
    litellm_credential_name: default_azure_openai_credential
  model_info:
    id: text-embedding-3-small-eastus-0
    base_model: azure/text-embedding-3-small
    label: "Text Embedding 3 Small"
    mode: embedding

# EU Region
- model_name: codemie-text-embedding-3-small
  litellm_params:
    model: azure/text-embedding-3-small
    api_base: https://api-base-swedencentral-0.openai.azure.com/
    litellm_credential_name: default_azure_openai_credential
  model_info:
    id: test-embedding-3-small-swedencentral-0
    base_model: azure/text-embedding-3-small
    label: "Text Embedding 3 Small"
    mode: embedding
```

</details>

#### text-embedding-3-large

<details>
<summary><strong>text-embedding-3-large</strong></summary>

```yaml
# US Region
- model_name: codemie-text-embedding-3-large
  litellm_params:
    model: azure/text-embedding-3-large
    api_base: https://api-base-eastus-0.openai.azure.com/
    litellm_credential_name: default_azure_openai_credential
  model_info:
    id: text-embedding-3-large-eastus-0
    base_model: azure/text-embedding-3-large
    label: "Text Embedding 3 Large"
    mode: embedding

# EU Region
- model_name: codemie-text-embedding-3-large
  litellm_params:
    model: azure/text-embedding-3-large
    api_base: https://api-base-swedencentral-0.openai.azure.com/
    litellm_credential_name: default_azure_openai_credential
  model_info:
    id: text-embedding-3-large-swedencentral-0
    base_model: azure/text-embedding-3-large
    label: "Text Embedding 3 Large"
    mode: embedding
```

</details>

## Azure AI Provider Examples

### DeepSeek

#### DeepSeek V4 Pro

<details>
<summary><strong>DeepSeek V4 Pro</strong></summary>

```yaml
- model_name: deepseek-v4-pro
  litellm_params:
    model: azure_ai/deepseek-v4-pro-2026-04-23
    api_base: https://api-base-eastus2.services.ai.azure.com
    litellm_credential_name: default_azure_openai_credential
    api_version: "2024-05-01-preview"
  model_info:
    id: deepseek-v4-pro-2026-04-23-eastus2
    base_model: azure_ai/deepseek-v4-pro
    label: "DeepSeek V4 Pro"
```

</details>

## Google Vertex AI Provider Examples

### Gemini

:::info Gemini Region Configuration
For Gemini models, `vertex_project` and `vertex_location` can be set in two ways:

- **Globally** in `litellm_settings` – applies to all Gemini models at once:

  ```yaml
  litellm_settings:
    vertex_project: os.environ/VERTEX_PROJECT
    vertex_location: "us-central1"
  ```

- **Per model** in `litellm_params` – overrides the global value for a specific entry:

  ```yaml
  - model_name: gemini-3-flash
    litellm_params:
      model: vertex_ai/gemini-3-flash-preview
      vertex_location: "global"
  ```

The `litellm_settings` approach is recommended when all Gemini models share the same project and region.
:::

#### Gemini 3 Flash

<details>
<summary><strong>Gemini 3 Flash</strong></summary>

```yaml
- model_name: gemini-3-flash
  litellm_params:
    model: vertex_ai/gemini-3-flash-preview
    vertex_location: "global"
  model_info:
    id: gemini-3-flash-preview-global
    base_model: gemini-3-flash-preview
    label: "Gemini 3 Flash"
```

</details>

#### Gemini 3.1 Pro

<details>
<summary><strong>Gemini 3.1 Pro</strong></summary>

```yaml
- model_name: gemini-3.1-pro
  litellm_params:
    model: vertex_ai/gemini-3.1-pro-preview
    vertex_location: "global"
  model_info:
    id: gemini-3.1-pro-preview-global
    base_model: gemini-3.1-pro-preview
    label: "Gemini 3.1 Pro"
```

</details>

#### Gemini 3.1 Flash Image

<details>
<summary><strong>Gemini 3.1 Flash Image</strong></summary>

```yaml
- model_name: gemini-3.1-flash-image
  litellm_params:
    model: vertex_ai/gemini-3.1-flash-image
    vertex_location: "global"
  model_info:
    id: gemini-3.1-flash-image-global
    base_model: gemini-3.1-flash-image
    label: "Gemini 3.1 Flash Image"
    forbidden_for_web: true
    supports_image_generation: true
```

</details>

#### Gemini Nano Banana 2.1

<details>
<summary><strong>Gemini Nano Banana 2.1</strong></summary>

```yaml
- model_name: gemini-nano-banana-2.1
  litellm_params:
    model: vertex_ai/gemini-nano-banana-2.1
    vertex_location: "global"
  model_info:
    id: gemini-nano-banana-2.1-global
    base_model: vertex_ai/gemini-nano-banana-2.1
    label: "Gemini Nano Banana 2.1"
    forbidden_for_web: true
    supports_image_generation: true
```

</details>

#### Gemini Nano Banana 3

<details>
<summary><strong>Gemini Nano Banana 3</strong></summary>

```yaml
- model_name: gemini-nano-banana-3
  litellm_params:
    model: vertex_ai/gemini-nano-banana-3
    vertex_location: "global"
  model_info:
    id: gemini-nano-banana-3-global
    base_model: vertex_ai/gemini-nano-banana-3
    label: "Gemini Nano Banana 3"
    forbidden_for_web: true
    supports_image_generation: true
```

</details>

#### Gemini 3.5 Flash

<details>
<summary><strong>Gemini 3.5 Flash</strong></summary>

```yaml
- model_name: gemini-3.5-flash
  litellm_params:
    model: vertex_ai/gemini-3.5-flash
    vertex_location: "global"
  model_info:
    id: gemini-3.5-flash-global
    base_model: gemini-3.5-flash
    label: "Gemini 3.5 Flash"
```

</details>

#### Gemini 3.7 Flash

<details>
<summary><strong>Gemini 3.7 Flash</strong></summary>

```yaml
- model_name: gemini-3.7-flash
  litellm_params:
    model: vertex_ai/gemini-3.7-flash
    vertex_location: "global"
  model_info:
    id: gemini-3.7-flash-global
    base_model: vertex_ai/gemini-3.7-flash
    label: "Gemini 3.7 Flash"
```

</details>

#### Gemini 3.8 Flash

<details>
<summary><strong>Gemini 3.8 Flash</strong></summary>

```yaml
- model_name: gemini-3.8-flash
  litellm_params:
    model: vertex_ai/gemini-3.8-flash
    vertex_location: "global"
  model_info:
    id: gemini-3.8-flash-global
    base_model: vertex_ai/gemini-3.8-flash
    label: "Gemini 3.8 Flash"
```

</details>

#### Gemini 4 Argon

<details>
<summary><strong>Gemini 4 Argon</strong></summary>

```yaml
- model_name: gemini-4-argon
  litellm_params:
    model: vertex_ai/gemini-4-argon
    vertex_location: "global"
  model_info:
    id: gemini-4-argon-global
    base_model: vertex_ai/gemini-4-argon
    label: "Gemini 4 Argon"

- model_name: gemini-4-argon
  litellm_params:
    model: vertex_ai/gemini-4-argon
    vertex_location: "eu"
  model_info:
    id: gemini-4-argon-eu
    base_model: vertex_ai/gemini-4-argon
    label: "Gemini 4 Argon"
```

</details>

#### Gemini 4 Carbon

<details>
<summary><strong>Gemini 4 Carbon</strong></summary>

```yaml
- model_name: gemini-4-carbon
  litellm_params:
    model: vertex_ai/gemini-4-carbon
    vertex_location: "global"
  model_info:
    id: gemini-4-carbon-global
    base_model: vertex_ai/gemini-4-carbon
    label: "Gemini 4 Carbon"

- model_name: gemini-4-carbon
  litellm_params:
    model: vertex_ai/gemini-4-carbon
    vertex_location: "eu"
  model_info:
    id: gemini-4-carbon-eu
    base_model: vertex_ai/gemini-4-carbon
    label: "Gemini 4 Carbon"
```

</details>

#### Gemini 4 Hydrogen

The EU deployment has `order: 1` and the global deployment has `order: 2`. LiteLLM sends requests to the EU endpoint first and falls back to the global endpoint only when the EU deployment is unavailable.

<details>
<summary><strong>Gemini 4 Hydrogen</strong></summary>

```yaml
- model_name: gemini-4-hydrogen
  litellm_params:
    model: vertex_ai/gemini-4-hydrogen
    vertex_location: "eu"
    order: 1
  model_info:
    id: gemini-4-hydrogen-eu
    base_model: vertex_ai/gemini-4-hydrogen
    label: "Gemini 4 Hydrogen"

- model_name: gemini-4-hydrogen
  litellm_params:
    model: vertex_ai/gemini-4-hydrogen
    vertex_location: "global"
    order: 2
  model_info:
    id: gemini-4-hydrogen-global
    base_model: vertex_ai/gemini-4-hydrogen
    label: "Gemini 4 Hydrogen"
```

</details>

#### Gemini 4 Neon

<details>
<summary><strong>Gemini 4 Neon</strong></summary>

```yaml
- model_name: gemini-4-neon
  litellm_params:
    model: vertex_ai/gemini-4-neon
    vertex_location: "eu"
    order: 1
  model_info:
    id: gemini-4-neon-eu
    base_model: vertex_ai/gemini-4-neon
    label: "Gemini 4 Neon"

- model_name: gemini-4-neon
  litellm_params:
    model: vertex_ai/gemini-4-neon
    vertex_location: "global"
    order: 2
  model_info:
    id: gemini-4-neon-global
    base_model: vertex_ai/gemini-4-neon
    label: "Gemini 4 Neon"
```

</details>

#### Gemini Helium Cyber Permissive

The EU deployment has `order: 1` and the global deployment has `order: 2`. LiteLLM sends requests to the EU endpoint first and falls back to the global endpoint only when the EU deployment is unavailable.

<details>
<summary><strong>Gemini Helium Cyber Permissive</strong></summary>

```yaml
- model_name: gemini-helium-cyber-permissive
  litellm_params:
    model: vertex_ai/gemini-helium-cyber-permissive
    vertex_location: "eu"
    order: 1
  model_info:
    id: gemini-helium-cyber-permissive-eu
    base_model: vertex_ai/gemini-helium-cyber-permissive
    label: "Gemini Helium Cyber Permissive"

- model_name: gemini-helium-cyber-permissive
  litellm_params:
    model: vertex_ai/gemini-helium-cyber-permissive
    vertex_location: "global"
    order: 2
  model_info:
    id: gemini-helium-cyber-permissive-global
    base_model: vertex_ai/gemini-helium-cyber-permissive
    label: "Gemini Helium Cyber Permissive"
```

</details>

### Embeddings for Text

<details>
<summary><strong>Embeddings for Text</strong></summary>

```yaml
- model_name: text-embedding-005
  litellm_params:
    model: vertex_ai/text-embedding-005
    project: os.environ/VERTEX_PROJECT
    location: us-central1
  model_info:
    id: gecko
    base_model: text-embedding-005
    label: "Text Embedding Gecko"
```

</details>

## GitHub Copilot Provider Examples

:::info GitHub Copilot Authentication
GitHub Copilot requires an OAuth access token mounted as a file. See [Authentication Secrets](../../../deployment/extensions/litellm-proxy/auth-secrets.md) for setup instructions.
:::

### GPT-5 series

#### GitHub Copilot GPT-5

<details>
<summary><strong>GitHub Copilot GPT-5</strong></summary>

```yaml
- model_name: github-copilot-gpt-5
  litellm_params:
    model: github_copilot/gpt-5
    extra_headers:
      Editor-Version: "vscode/1.85.1"
      Copilot-Integration-Id: "vscode-chat"
  model_info:
    id: gh-copilot-gpt-5
    base_model: github_copilot/gpt-5
    label: "GitHub Copilot GPT-5"
```

</details>

#### GitHub Copilot GPT-5 Mini

<details>
<summary><strong>GitHub Copilot GPT-5 Mini</strong></summary>

```yaml
- model_name: github-copilot-gpt-5-mini
  litellm_params:
    model: github_copilot/gpt-5-mini
    extra_headers:
      Editor-Version: "vscode/1.85.1"
      Copilot-Integration-Id: "vscode-chat"
  model_info:
    id: gh-copilot-gpt-5-mini
    base_model: github_copilot/gpt-5-mini
    label: "GitHub Copilot GPT-5 Mini"
```

</details>

### GPT-5.1 series

#### GitHub Copilot GPT-5.1

<details>
<summary><strong>GitHub Copilot GPT-5.1</strong></summary>

```yaml
- model_name: github-copilot-gpt-5-1
  litellm_params:
    model: github_copilot/gpt-5.1
    extra_headers:
      Editor-Version: "vscode/1.85.1"
      Copilot-Integration-Id: "vscode-chat"
  model_info:
    id: gh-copilot-gpt-5-1
    base_model: github_copilot/gpt-5.1
    label: "GitHub Copilot GPT-5.1"
```

</details>

#### GitHub Copilot GPT-5.1 Codex Max

<details>
<summary><strong>GitHub Copilot GPT-5.1 Codex Max</strong></summary>

```yaml
- model_name: github-copilot-gpt-5-1-codex-max
  litellm_params:
    model: github_copilot/gpt-5.1-codex-max
    extra_headers:
      Editor-Version: "vscode/1.85.1"
      Copilot-Integration-Id: "vscode-chat"
  model_info:
    id: gh-copilot-gpt-5-1-codex-max
    base_model: github_copilot/gpt-5.1-codex-max
    label: "GitHub Copilot GPT-5.1 Codex Max"
```

</details>

### GPT-5.2 series

#### GitHub Copilot GPT-5.2

<details>
<summary><strong>GitHub Copilot GPT-5.2</strong></summary>

```yaml
- model_name: github-copilot-gpt-5-2
  litellm_params:
    model: github_copilot/gpt-5.2
    extra_headers:
      Editor-Version: "vscode/1.85.1"
      Copilot-Integration-Id: "vscode-chat"
  model_info:
    id: gh-copilot-gpt-5-2
    base_model: github_copilot/gpt-5.2
    label: "GitHub Copilot GPT-5.2"
```

</details>

### Claude Haiku

#### GitHub Copilot Claude Haiku

<details>
<summary><strong>GitHub Copilot Claude Haiku 4.5</strong></summary>

```yaml
- model_name: github-copilot-claude-haiku-4.5
  litellm_params:
    model: github_copilot/claude-haiku-4.5
    extra_headers:
      Editor-Version: "vscode/1.85.1"
      Copilot-Integration-Id: "vscode-chat"
  model_info:
    id: gh-copilot-claude-haiku-4-5
    base_model: github_copilot/claude-haiku-4.5
    label: "GitHub Copilot Claude Haiku 4.5"
```

</details>

### Claude Sonnet

#### GitHub Copilot Claude Sonnet

<details>
<summary><strong>GitHub Copilot Claude Sonnet 4.5</strong></summary>

```yaml
- model_name: github-copilot-claude-sonnet-4.5
  litellm_params:
    model: github_copilot/claude-sonnet-4.5
    extra_headers:
      Editor-Version: "vscode/1.85.1"
      Copilot-Integration-Id: "vscode-chat"
  model_info:
    id: gh-copilot-claude-sonnet-4-5
    base_model: github_copilot/claude-sonnet-4.5
    label: "GitHub Copilot Claude Sonnet 4.5"
```

</details>

### Claude Opus

#### GitHub Copilot Claude Opus

<details>
<summary><strong>GitHub Copilot Claude Opus 4.5</strong></summary>

```yaml
- model_name: github-copilot-claude-opus-4-5
  litellm_params:
    model: github_copilot/claude-opus-4.5
    extra_headers:
      Editor-Version: "vscode/1.85.1"
      Copilot-Integration-Id: "vscode-chat"
  model_info:
    id: gh-copilot-claude-opus-4-5
    base_model: github_copilot/claude-opus-4.5
    label: "GitHub Copilot Claude Opus 4.5"
```

</details>

## See Also

- [LiteLLM Proxy Installation Guide](../../../deployment/extensions/litellm-proxy/index.md)
- [Authentication Secrets](../../../deployment/extensions/litellm-proxy/auth-secrets.md)
- [Budget Configuration](./budget-configuration.md)
- [LiteLLM Official Documentation](https://docs.litellm.ai/)
