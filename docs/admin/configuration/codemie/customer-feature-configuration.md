---
id: customer-feature-configuration
sidebar_position: 3
title: Customer Feature Configuration
description: Configure features, UI elements, and integrations in AI/Run CodeMie
pagination_next: null
pagination_prev: admin/configuration/index
---

# Customer Feature Configuration

Control which features, UI elements, and integrations are available to users in your CodeMie deployment through the `customer-config.yaml` configuration file.

:::tip Runtime changes
Some components — `banner`, `chatDisclaimer`, `features:webSearch`, and `releaseNotesRecentCount` — can also be changed at runtime from **Settings → Administration → Customer Configuration** without a redeploy. The values in `customer-config.yaml` serve as their deployment defaults. See [Dynamic Customer Configuration](./dynamic-customer-configuration.md).
:::

## Component Overview

Use this table to quickly find where each component appears in the UI.

| Component ID                              | Where It Appears                                                        | When Enabled Shows                                                                                                                                                                              | When Disabled Hides                                                                                                       | Notes                                                                                                                                                                                |
| ----------------------------------------- | ----------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| **CORE FEATURES**                         |                                                                         |                                                                                                                                                                                                 |                                                                                                                           |                                                                                                                                                                                      |
| `adminActions`                            | Settings → Administration                                               | Menu items: AI/Run Adoption, Categories, MCPs, Projects, Providers                                                                                                                              | Entire Administration menu                                                                                                |                                                                                                                                                                                      |
| `feedbackAssistant`                       | Help Center, Quick actions (top-right)                                  | Feedback assistant card/button                                                                                                                                                                  | Feedback collection interface                                                                                             |                                                                                                                                                                                      |
| `mcpConnect`                              | Assistant/Workflow config → Tools                                       | "MCP Servers" option in dropdown                                                                                                                                                                | MCP integration option                                                                                                    |                                                                                                                                                                                      |
| `mcpCustomServersDisabled`                | Assistant/Workflow config → MCP Servers                                 | Catalog-referenced and custom MCP servers                                                                                                                                                       | Possibility to configure custom MCP servers                                                                               |                                                                                                                                                                                      |
| `features:mcpServerInstructions`          | Assistant and skill system prompt                                       | Usage instructions declared by MCP servers are added to the system prompt                                                                                                                       | Instructions are not added; MCP servers behave as before                                                                  | Enabled by default; needs MCP Connect that returns `instructions`; see [MCP Server Instructions](#mcp-server-instructions)                                                           |
| `skills`                                  | Navigation, Chat config, Assistant config                               | Skills menu, skill selector, management pages                                                                                                                                                   | Entire Skills subsystem                                                                                                   | Major feature gate                                                                                                                                                                   |
| `features:katas`                          | Main navigation, Katas pages, floating kata window, leaderboard         | Katas navigation, pages, floating window, onboarding tour step, leaderboard metrics                                                                                                             | All Katas UI surfaces                                                                                                     | Disabled by default                                                                                                                                                                  |
| `aiAdoption`                              | Analytics page, Settings → Administration                               | Analytics dashboard with 4 dimensions                                                                                                                                                           | Analytics dashboard and config                                                                                            | Enterprise package only                                                                                                                                                              |
| `features:cliAnalytics`                   | Analytics page                                                          | CLI Analytics tab: per-session coding-agent cost, tooling, repository, and efficiency analytics                                                                                                 | CLI Analytics tab                                                                                                         | Enterprise package only; disabled by default; can also be toggled with `FEATURE_CLI_ANALYTICS`                                                                                       |
| `features:cliAnalyticsHidePrompts`        | Settings → Administration → Projects → project edit dialog and overview | "Disable prompt storage" switch for a project while AI Attribution is on: CLI analytics of that project are reduced to command and skill names, ticket keys and MR/PR references before storage | The switch and its overview row; nothing is reduced, and the API leaves the project setting out and refuses changes to it | Disabled by default; requires `CLI_ANALYTICS_LOG_HMAC_KEY`                                                                                                                           |
| `features:showAllProjects`                | Settings → Administration → project selector                            | All projects returned by admin project picker (no limit or search minimum)                                                                                                                      | Admin project picker limited to 5 results with 3-char search minimum                                                      |                                                                                                                                                                                      |
| `defaultConversationAssistant`            | New chat creation                                                       | Pre-selects specified assistant                                                                                                                                                                 | Default behavior (no pre-selection)                                                                                       | Requires `slug` parameter                                                                                                                                                            |
| `features:personalLiteLLMIntegrations`    | New Integration form → Scope: User                                      | LiteLLM as a personal integration option for regular users                                                                                                                                      | LiteLLM from personal integrations (only maintainers and administrators can manage)                                       | Disabled by default                                                                                                                                                                  |
| `subWorkflowNode`                         | Workflow visual editor → Action nodes                                   | Sub-workflow node UI                                                                                                                                                                            | Sub-workflow node UI                                                                                                      | Disabled by default; enable with `features:subWorkflow`                                                                                                                              |
| `features:subWorkflow`                    | Workflow editor and execution                                           | Sub-workflow configuration and execution                                                                                                                                                        | Sub-workflow controls; API and runtime access return `403`                                                                | Disabled by default; enable with `subWorkflowNode`                                                                                                                                   |
| `features:hostedApplications`             | Applications page, `/apps` routes, content domain                       | Upload, share, and open custom static web applications                                                                                                                                          | Only Platform apps on the Applications page; hosted API and content domain closed                                         | Disabled by default; needs `HOSTED_APPS_*` settings and a validator pod; can also be toggled with `FEATURE_HOSTED_APPLICATIONS`. See [Custom Applications](./hosted-applications.md) |
| **PLATFORM-MANAGED MODE**                 |                                                                         |                                                                                                                                                                                                 |                                                                                                                           |                                                                                                                                                                                      |
| `features:budgetManagement`               | Project detail pages, Settings → Administration                         | Budget columns and budget management section                                                                                                                                                    | Budget tracking UI                                                                                                        |                                                                                                                                                                                      |
| `features:projectModelOverride`           | Project detail pages → Models tab                                       | Models tab on project detail page; per-project model allow-list and default model selector                                                                                                      | Models tab hidden; all platform models available in every project                                                         | Disabled by default; requires Project Admin or Platform Admin to configure                                                                                                           |
| **DYNAMIC TOOLS (Chat Interface)**        |                                                                         |                                                                                                                                                                                                 |                                                                                                                           |                                                                                                                                                                                      |
| `features:webSearch`                      | Chat → Dynamic tools settings (gear icon)                               | "Web Search" toggle                                                                                                                                                                             | Web search option                                                                                                         | If both disabled, entire section hidden. Editable at runtime                                                                                                                         |
| `features:dynamicCodeInterpreter`         | Chat → Dynamic tools settings (gear icon)                               | "Code Interpreter" toggle                                                                                                                                                                       | Code interpreter option                                                                                                   | If both disabled, entire section hidden                                                                                                                                              |
| **BANNER, DISCLAIMER AND RELEASE NOTES**  |                                                                         |                                                                                                                                                                                                 |                                                                                                                           |                                                                                                                                                                                      |
| `banner`                                  | All pages (top banner)                                                  | Banner message with an optional link                                                                                                                                                            | No banner shown                                                                                                           | Default: disabled. Editable at runtime                                                                                                                                               |
| `chatDisclaimer`                          | Chat → below the message input                                          | Non-dismissible disclaimer text with clickable links                                                                                                                                            | No disclaimer shown                                                                                                       | Default: disabled. Editable at runtime                                                                                                                                               |
| `releaseNotesRecentCount`                 | Release Notes page                                                      | Number of recent releases listed before older ones are grouped                                                                                                                                  | —                                                                                                                         | Default: `"10"`. Editable at runtime                                                                                                                                                 |
| **MCP CONFIGURATION**                     |                                                                         |                                                                                                                                                                                                 |                                                                                                                           |                                                                                                                                                                                      |
| `mcpAuthTimeoutSeconds`                   | MCP OAuth flow                                                          | MCP OAuth timeout duration                                                                                                                                                                      | Uses default timeout                                                                                                      | Integer, default: `60` — configurable via `customer-config.yaml`                                                                                                                     |
| **CONTENT SECURITY**                      |                                                                         |                                                                                                                                                                                                 |                                                                                                                           |                                                                                                                                                                                      |
| `allowedImageDomains`                     | Assistant output (chat messages, agent thoughts, markdown preview)      | Images from listed domains render normally                                                                                                                                                      | Blocked-image badge in place of every external image                                                                      | String, default: `""` — comma-separated hostnames; empty denies all external images                                                                                                  |
| **TOOL PERMISSIONS**                      |                                                                         |                                                                                                                                                                                                 |                                                                                                                           |                                                                                                                                                                                      |
| `tool_permissions`                        | Assistant config → Tools section; Chat prompt (if override allowed)     | "Tool Calls" policy dropdown (Manual/Guarded/Auto) and "Allow override" toggle                                                                                                                  | Tool call policy controls — all tool calls auto-approve                                                                   | `min_tool_call_policy` sets a customer-wide floor that clamps the effective policy                                                                                                   |
| **HELP CENTER LINKS**                     |                                                                         |                                                                                                                                                                                                 |                                                                                                                           |                                                                                                                                                                                      |
| `videoPortal`                             | Help Center → Learning Resources                                        | Link card with "Open Guide" button                                                                                                                                                              | Link card                                                                                                                 |                                                                                                                                                                                      |
| `youtubeChannel`                          | Help Center → Learning Resources                                        | YouTube channel link card                                                                                                                                                                       | Link card                                                                                                                 |                                                                                                                                                                                      |
| `userGuide`                               | Help Center → Learning Resources                                        | Documentation link card                                                                                                                                                                         | Link card                                                                                                                 |                                                                                                                                                                                      |
| `userSurvey`                              | Help Center → Learning Resources                                        | Survey form link card                                                                                                                                                                           | Link card                                                                                                                 |                                                                                                                                                                                      |
| **CONTEXTUAL HELP (Conditional Display)** |                                                                         |                                                                                                                                                                                                 |                                                                                                                           |                                                                                                                                                                                      |
| `helpLinks:assistants:creating`           | Create Assistant page (top-right)                                       | Help documentation link                                                                                                                                                                         | No documentation link                                                                                                     | Triggers: Page load                                                                                                                                                                  |
| `helpLinks:assistants:tools`              | Assistant config → Tools section                                        | Help documentation link                                                                                                                                                                         | No documentation link                                                                                                     | Triggers: User opens tools                                                                                                                                                           |
| `helpLinks:workflows:creating`            | Create Workflow page (top-right)                                        | Help documentation link                                                                                                                                                                         | No documentation link                                                                                                     | Triggers: Page load                                                                                                                                                                  |
| `helpLinks:workflows:configuration`       | Workflow editor → YAML tab                                              | Help documentation link                                                                                                                                                                         | No documentation link                                                                                                     | Triggers: User switches to YAML                                                                                                                                                      |
| `helpLinks:integrations:selection:<type>` | Integration creation form                                               | Help link for selected type                                                                                                                                                                     | No documentation link                                                                                                     | Triggers: User selects type from dropdown                                                                                                                                            |
| `helpLinks:datasources:selection:<type>`  | Data source creation form                                               | Help link for selected type                                                                                                                                                                     | No documentation link                                                                                                     | Triggers: User selects type from dropdown                                                                                                                                            |
| **ASSISTANT FEATURES**                    |                                                                         |                                                                                                                                                                                                 |                                                                                                                           |                                                                                                                                                                                      |
| `features:favorites`                      | Assistants list, Skills list, Workflows list, hosted application cards  | Favorite/Unfavorite action buttons                                                                                                                                                              | Favorite actions hidden                                                                                                   |                                                                                                                                                                                      |
| `features:pinnedAssistants`               | Assistants list, Navigation sidebar                                     | Pin/Unpin actions and Pinned Assistants sidebar section                                                                                                                                         | Pin actions and sidebar section hidden                                                                                    |                                                                                                                                                                                      |
| `features:favoritesPage`                  | Main navigation                                                         | Favorites page and navigation link                                                                                                                                                              | Favorites page and nav link hidden                                                                                        | Default: disabled                                                                                                                                                                    |
| **DATASOURCE FEATURES**                   |                                                                         |                                                                                                                                                                                                 |                                                                                                                           |                                                                                                                                                                                      |
| `features:schedulersView`                 | Main navigation                                                         | Schedulers navigation item                                                                                                                                                                      | Schedulers navigation item hidden                                                                                         | Enabled by default; configurable via Customer Configuration UI                                                                                                                       |
| `features:sharepointCodeMieOAuth`         | Data Sources → SharePoint setup form                                    | "Sign in with Microsoft (CodeMie Project)" authentication option                                                                                                                                | SharePoint PKCE auth option hidden                                                                                        | Requires `SHAREPOINT_PKCE_ENABLED=true`                                                                                                                                              |
| **INTEGRATED APPLICATIONS**               |                                                                         |                                                                                                                                                                                                 |                                                                                                                           |                                                                                                                                                                                      |
| `applications:<your-app-id>`              | Applications menu                                                       | Application card with icon                                                                                                                                                                      | Application card                                                                                                          | Type: `module`, `iframe`, or `link`                                                                                                                                                  |
| **PRECONFIGURED ASSISTANTS**              |                                                                         |                                                                                                                                                                                                 |                                                                                                                           |                                                                                                                                                                                      |
| Any assistant ID                          | Assistants list, New chat dropdown, Help Center → AI Help               | Assistant appears in all locations                                                                                                                                                              | Assistant hidden from all locations                                                                                       | Default: enabled if not configured                                                                                                                                                   |

### Enterprise-Gated Features {#enterprise-gated-features}

Three components are available only when the `codemie-enterprise` package is installed, which is part of the Enterprise package:

| Component ID                 | Feature            | Documentation                                                                                   |
| ---------------------------- | ------------------ | ----------------------------------------------------------------------------------------------- |
| `features:costCenters`       | Cost Centers       | [Chargeback and Cost Centers](../../../user-guide/budget-management/chargeback-cost-centers.md) |
| `features:budgetManagement`  | Budget Management  | [Project Budget Management](./project-budget-management.md)                                     |
| `features:projectChargeback` | Project Chargeback | [Chargeback and Cost Centers](../../../user-guide/budget-management/chargeback-cost-centers.md) |

A feature is available only when both conditions are met:

- The `codemie-enterprise` package is installed.
- The component is enabled in `customer-config.yaml` (or through a `FEATURE_<ID>` override).

| `codemie-enterprise` | Component flag              | Result                                         |
| -------------------- | --------------------------- | ---------------------------------------------- |
| Installed            | `enabled: true`             | Feature is available                           |
| Installed            | `enabled: false`            | Feature is disabled                            |
| Not installed        | `enabled: true`             | Feature is unavailable; the flag has no effect |
| Not installed        | `enabled: false` or omitted | Feature is unavailable                         |

When a feature is unavailable because the package is missing, the platform behaves exactly as if the flag were set to `false`:

- The UI hides the feature. No message indicates that the package is missing.
- Direct API calls to the feature's endpoints are rejected with `403` "Feature not available".
- Project responses omit budget and spending data.

The check applies to all Budget Management endpoints, including project budgets, budget categories, cost center budget summaries, and member spend limits.

## Configuration Parameters

All parameters are organized into two main sections: `components` and `preconfigured_assistants`.

### Component Structure

Every component entry shares the same base shape:

```yaml
components:
  - id: "componentId"   # Unique identifier (kebab-case)
    settings:
      enabled: true     # Required — shows (true) or hides (false) the component
```

Additional fields depend on the component category and are shown before each section below.

### Parameter `availableForExternal`

See [External User (`availableForExternal`)](../../../user-guide/getting-started/glossary.md#external-user-availableforexternal) in the glossary.

### Parameter `slug`

See [Slug](../../../user-guide/getting-started/glossary.md#slug) in the glossary.

## Component Categories

### Help Center

Controls the Help Center menu - links to learning materials and support resources shown in the global UI. See [Help Center user guide](../../../user-guide/getting-started/help-center.md) for details on how users access these resources.

**Where it appears:** Help Center page (accessible via navbar → Help icon or `/help` route)

**How it works:**

- **When `enabled: true`** - Link appears in the "Learning Resources" section of Help Center
- **When `enabled: false`** - Link is hidden from Help Center page
- Each component adds a clickable card with name, description, and "Open Guide" button

**Fields used in this section:**

```yaml
settings:
  enabled: true                  # Required
  name: "Display Name"           # Card label shown in Help Center
  url: "https://example.com"     # URL opened when user clicks the card
  availableForExternal: true     # Optional — false hides from external users
```

**Example Configuration:**

```yaml
components:
  # Internal video portal with learning materials
  # Hidden from external users (contractors, partners)
  # Example: https://videoportal.epam.com/channel/z1Je1k9Jv5/videos
  - id: "videoPortal"
    settings:
      name: "Video Portal"
      enabled: true
      url: "https://videoportal.company.com/channel/codemie/videos"
      availableForExternal: false

  # Public YouTube channel with CodeMie tutorials and demos
  # Visible to all users including external
  - id: "youtubeChannel"
    settings:
      name: "YouTube Channel"
      enabled: true
      url: "https://www.youtube.com/@YourCompanyCodeMie"

  # Main documentation site - always visible
  - id: "userGuide"
    settings:
      name: "Documentation"
      enabled: true
      url: "https://docs.codemie.ai"

  # User feedback survey - collect user satisfaction data
  # Hidden from external users
  - id: "userSurvey"
    settings:
      name: "User Survey Form"
      enabled: true
      availableForExternal: false
      url: "https://forms.office.com/your-survey-form-url"
```

### Platform Features

Core platform functionality and UI features.

**Fields used in this section:**

```yaml
settings:
  enabled: true         # Required
  slug: "assistant-id"  # Only for defaultConversationAssistant — pre-selects this assistant in new chats
```

```yaml
components:
  # WHERE: Settings → Administration menu
  # ENABLED: Shows menu items - AI/Run Adoption Framework, Categories management,
  #          MCPs management, Projects management, Providers management
  # DISABLED: Hides entire Administration menu section
  - id: "adminActions"
    settings:
      enabled: true

  # WHERE: 1) Help Center page → "Share Your Feedback" section
  #        2) Quick actions button (top-right corner)
  # ENABLED: Shows feedback assistant card/button, opens chat with feedback assistant
  # DISABLED: Hides feedback collection interface
  - id: "feedbackAssistant"
    settings:
      enabled: true

  # WHERE: Assistant/Workflow configuration → Tools/Integrations selection
  # ENABLED: Shows "MCP Servers" option in tools dropdown, allows connecting MCP servers
  # DISABLED: Hides MCP integration option, users cannot add MCP servers as tools
  - id: "mcpConnect"
    settings:
      enabled: true

  # WHERE: Assistant/Workflow configuration → MCP Servers
  # ENABLED: Restricts users to catalog-referenced MCP servers only.
  #          Custom inline MCP server configuration is not permitted.
  # DISABLED: Users can configure both catalog-referenced and custom MCP servers
  - id: "mcpCustomServersDisabled"
    settings:
      enabled: false

  # WHERE: Chat conversation → After each assistant message
  # ENABLED: Shows thumbs up/down buttons below assistant responses
  # DISABLED: Hides like/dislike rating buttons
  - id: "likeForm"
    settings:
      enabled: false

  # WHERE: Confluence data source configuration pages
  # ENABLED: Shows integration setup notifications and guidance messages
  # DISABLED: Hides Confluence-specific help messages
  - id: "confluenceIntegrationMessage"
    settings:
      enabled: true

  # WHERE: Assistant configuration → Remote Assistant connection settings
  # ENABLED: Allows connecting to assistants hosted on external infrastructure
  # DISABLED: Hides remote assistant connection options
  - id: "remoteAssistant"
    settings:
      enabled: true

  # WHERE: New chat creation
  # ENABLED: Pre-selects specified assistant (by slug) when user starts new chat
  # DISABLED: Uses default behavior (no pre-selection)
  # NOTE: Requires 'slug' parameter pointing to assistant ID
  - id: "defaultConversationAssistant"
    settings:
      enabled: true
      slug: "ai-run-chatbot"

  # WHERE: Cloud provider integrations configuration
  # ENABLED: Shows AWS-specific integration options (Bedrock, AWS services)
  # DISABLED: Hides AWS integration options
  - id: "vendorIntegrationAWS"
    settings:
      enabled: true

  # WHERE: Workflow editor page → Editor mode toggle
  # ENABLED: Shows visual drag-and-drop editor (React Flow) alongside YAML editor
  # DISABLED: Shows YAML editor only (no visual builder)
  - id: "visualWorkflowEditor"
    settings:
      enabled: true

  # WHERE: Workflow visual editor → Action nodes
  # ENABLED: Shows the Sub-workflow node UI when features:subWorkflow is also enabled
  # DISABLED: Hides the Sub-workflow node UI
  # NOTE: Disabled by default; keep aligned with features:subWorkflow
  - id: "subWorkflowNode"
    settings:
      enabled: false

  # WHERE: Workflow editor, Sub-workflow API endpoints, and workflow execution
  # ENABLED: Allows users to configure and execute Sub-workflow nodes
  # DISABLED: Hides Sub-workflow controls; API and runtime requests are rejected
  # NOTE: Disabled by default; keep aligned with subWorkflowNode to avoid 403 responses
  - id: "features:subWorkflow"
    settings:
      enabled: false

  # WHERE: Dashboard page
  # ENABLED: Allows users to customize dashboard layout and widgets
  # DISABLED: Shows static dashboard layout (no customization)
  - id: "feature:dashboardCustomization"
    settings:
      enabled: true

  # WHERE: Workflow execution results display
  # ENABLED: Renders workflow state outputs as formatted markdown
  # DISABLED: Shows raw text output
  - id: "feature:renderStateOutputAsMarkdown"
    settings:
      enabled: true

  # WHERE: Custom assistant creation → Icon selection
  # ENABLED: Allows AI-generated icons for custom assistants
  # DISABLED: Uses default icons only
  - id: "features:generatedAssistantIcons"
    settings:
      enabled: true

  # WHERE: New Integration form → Scope: User
  # ENABLED: Regular users see LiteLLM as a personal integration option and can
  #          create and manage their own LiteLLM credentials
  # DISABLED: LiteLLM is unavailable in personal integrations; only maintainers
  #           and administrators can manage LiteLLM integrations
  # NOTE: Disabled by default; enable only when users should self-manage their LiteLLM keys
  - id: "features:personalLiteLLMIntegrations"
    settings:
      enabled: true

  # WHERE: Project detail pages, Settings → Administration → Budget management
  # ENABLED: Shows budget columns in project lists and budget management section on project detail pages
  # DISABLED: Hides all budget tracking UI
  - id: "features:budgetManagement"
    settings:
      enabled: true

  # WHERE: Settings → Administration → project selector dropdown (admin-only)
  # ENABLED: Admin project picker returns all projects with no result limit and no minimum search length
  # DISABLED: Admin project picker returns up to 5 results and requires at least 3 characters to search
  - id: "features:showAllProjects"
    settings:
      enabled: true

  # WHERE: Project detail pages → Models tab
  # ENABLED: Shows the Models tab on project detail pages, allowing Project Admins and Platform
  #          Admins to restrict which LLM models are available within a project and set a
  #          project-level default model
  # DISABLED: Models tab is hidden; all platform models are available in every project
  # NOTE: Disabled by default. When LiteLLM Proxy is deployed, restrictions are also enforced
  #       at the API level. Not shown on personal projects.
  - id: "features:projectModelOverride"
    settings:
      enabled: false
      name: "Project Model Override"
      description: "Enable Project model override configuration."
```

#### Project Model Override {#project-model-override}

Controls whether the **Models** tab appears on project detail pages. When enabled, Project Admins
and Platform Admins can restrict which LLM models are available within a project and set a
project-level default model. The selection applies to all chats, assistants, and workflows that
belong to the project.

**Where it appears:** Project detail pages → **Models** tab. Not shown on personal projects.

**How it works:**

- **When `enabled: true`** — The **Models** tab is visible to Project Admins and Platform Admins.
  Admins can enable or disable specific models for the project and choose a project-level default.
  Users in the project only see the allowed models in model selectors.
- **When `enabled: false`** (default) — The **Models** tab is hidden. All platform models are
  available in every project without restriction.

When [LiteLLM Proxy](../../../admin/deployment/extensions/litellm-proxy/index.md) is deployed,
saving a project's model configuration regenerates the project's LiteLLM virtual keys to enforce
restrictions at the API level. Without LiteLLM Proxy, restrictions are enforced in the UI layer
only.

For full usage instructions, see
[Model Configuration](../../../user-guide/project-user-management/projects.md#model-configuration)
in the Project Management guide.

```yaml
components:
  # WHERE: Project detail pages → Models tab
  # ENABLED: Shows Models tab; Project Admins can restrict models and set project default
  # DISABLED: Models tab hidden; all platform models available in every project
  # NOTE: Disabled by default
  - id: "features:projectModelOverride"
    settings:
      enabled: false
      name: "Project Model Override"
      description: "Enable Project model override configuration."
```

### Advanced Features

**Fields used in this section:**

```yaml
settings:
  enabled: true
  name: "Feature Name"       # Label shown in navigation or UI
  description: "..."         # Tooltip or subtitle (optional)
  availableForExternal: true # Optional — false hides from external users
```

```yaml
components:
  # WHERE: 1) Main navigation → "Skills" menu item (with "NEW" badge)
  #        2) Chat configuration → Skills selector
  #        3) Assistant configuration → Skills attachment
  # ENABLED: Shows entire Skills subsystem - navigation, management pages, skill selection
  # DISABLED: Hides all Skills UI - navigation item removed, skill selection unavailable
  # NOTE: This is a major feature gate affecting multiple UI areas
  - id: "skills"
    settings:
      enabled: true
      name: "Skills"
      description: "Modular knowledge units that provide domain-specific instructions to assistants"

  # WHERE: 1) Main navigation → AI Katas menu item
  #        2) All Katas pages (routes under /katas)
  #        3) Floating kata window (and its local-storage restore on page load)
  #        4) Onboarding tour step for Katas
  #        5) Leaderboard → Kata Completion score part and Katas Completed metric
  # ENABLED: Shows all Katas UI surfaces: navigation, pages, floating window, tour step, leaderboard metrics
  # DISABLED: Hides all Katas UI - navigation item removed, pages blocked, floating window suppressed,
  #           tour step hidden, leaderboard kata metrics not shown. A missing entry reads as disabled.
  # NOTE: Disabled by default
  - id: "features:katas"
    settings:
      enabled: false
      name: "AI Katas"
      description: "Show AI Katas navigation, pages, floating kata window and kata metrics in the leaderboard"

  # WHERE: 1) Analytics page → AI Adoption dashboard
  #        2) Settings → Administration → AI Adoption Config
  #        3) Main navigation (Enterprise package only)
  # ENABLED: Shows analytics dashboard with maturity tracking across 4 dimensions:
  #          user engagement, asset reusability, expertise distribution, feature adoption
  # DISABLED: Hides analytics dashboard and adoption configuration pages
  # NOTE: Enterprise package feature only
  - id: "aiAdoption"
    settings:
      enabled: true
      name: "AI Adoption Analytics"
      description: "AI Adoption Framework analytics for measuring and tracking AI maturity across dimensions"
      availableForExternal: false

  # WHERE: Analytics page → CLI Analytics tab
  # ENABLED: Shows per-session coding-agent cost, tooling, repository, and efficiency analytics
  # DISABLED: Hides the CLI Analytics tab
  # NOTE: Enterprise package feature only. Telemetry is stored in PostgreSQL (uses the application database
  #       by default, or a separate database via `CLI_ANALYTICS_PG_URL`) -- see CodeMie API Configuration Reference (CLI Analytics section).
  #       Can also be toggled at runtime with FEATURE_CLI_ANALYTICS=true, which overrides `enabled`.
  #       `deliveryFramework` classifies sessions by the prefix of the coding-agent skill/framework
  #       identifier, falling back to `fallbackLabel` when no rule matches.
  - id: "features:cliAnalytics"
    settings:
      enabled: false
      name: "CLI Analytics"
      description: "CLI Analytics tab and OTEL proxy: per-session coding-agent cost, tooling, repository and efficiency analytics"
      availableForExternal: false
      deliveryFramework:
        rules:
          - regex: "^sdlc-factory:"
            label: "CodeMie AI Factory"
          - regex: "^superpowers:"
            label: "Superpowers"
          - regex: "^bmad-"
            label: "BMAD"
          - regex: "^opsx:"
            label: "OpenSpec"
          - regex: "^speckit\\."
            label: "Spec Kit"
        fallbackLabel: "Pure chat"

  # WHERE: 1) Settings → Administration → Projects → project edit dialog → "Disable prompt storage" switch
  #           (shown only while "Enable AI Attribution" is on, never for personal projects)
  #        2) Project overview → "Disable prompt storage" row
  # ENABLED: Global administrators and maintainers can turn prompt reduction on per project. For such a project,
  #          and for any session on a repository registered to it, CLI analytics keep only command and skill
  #          names, ticket keys and MR/PR references from prompts; other prompt text, tool input and output,
  #          file paths and error messages are replaced before storage. Data stored earlier is not rewritten.
  # DISABLED: Hides the switch and the overview row. The project API leaves `cli_analytics_hide_prompts` out of
  #           its responses and refuses a request that sets it (400), and nothing is reduced, whatever value a
  #           project has stored. A stored value applies again once the feature is enabled.
  # NOTE: Disabled by default; a missing entry reads as disabled. Set `CLI_ANALYTICS_LOG_HMAC_KEY` before any
  #       project turns the switch on: without it, session metrics of such a project are refused with a retryable 503.
  - id: "features:cliAnalyticsHidePrompts"
    settings:
      enabled: false
      name: "Hide prompts in AI Attribution"
      description: "Per-project setting that reduces CLI analytics to command and skill names, ticket keys and MR/PR references before storage. Needs CLI_ANALYTICS_LOG_HMAC_KEY."
      availableForExternal: false

  # WHERE: Chat interface → Dynamic tools settings (gear icon in chat input)
  # ENABLED: Shows "Web Search" toggle, enables Google Search, Tavily Search, Web Scraper
  # DISABLED: Hides web search option from dynamic tools
  # NOTE: If both webSearch and dynamicCodeInterpreter are disabled, entire tools section is hidden
  - id: "features:webSearch"
    settings:
      enabled: true
      name: "Web Search"
      description: "Enable web search capabilities including Google Search, Tavily Search, and Web Scraper"

  # WHERE: Chat interface → Dynamic tools settings (gear icon in chat input)
  # ENABLED: Shows "Code Interpreter" toggle, enables Python code execution
  # DISABLED: Hides code interpreter option from dynamic tools
  # NOTE: If both webSearch and dynamicCodeInterpreter are disabled, entire tools section is hidden
  - id: "features:dynamicCodeInterpreter"
    settings:
      enabled: true
      name: "Code Interpreter"
      description: "Enable Python code execution and data analysis capabilities"

  # WHERE: Assistants list, Skills list, Workflows list
  # ENABLED: Shows favorite/unfavorite action buttons on items
  # DISABLED: Hides favorite actions
  # Hosted applications also require the Hosted Applications feature
  - id: "features:favorites"
    settings:
      enabled: true
      name: "Favorites"
      description: "Enable favorite/unfavorite actions for assistants, skills, workflows, and hosted applications"

  # WHERE: Assistants list, Navigation sidebar
  # ENABLED: Shows pin/unpin actions and Pinned Assistants section in sidebar
  # DISABLED: Hides pin actions and pinned assistants sidebar section
  - id: "features:pinnedAssistants"
    settings:
      enabled: true
      name: "Pinned Assistants"
      description: "Enable pin/unpin actions for assistants and the pinned assistants sidebar section"

  # WHERE: Main navigation
  # ENABLED: Shows dedicated Favorites page and its navigation link
  # DISABLED: Hides Favorites page and navigation link
  # NOTE: Disabled by default
  - id: "features:favoritesPage"
    settings:
      enabled: false
      name: "Favorites Page"
      description: "Enable the dedicated Favorites page and its navigation link"

  # WHERE: Main navigation sidebar
  # ENABLED: Shows Schedulers navigation item
  # DISABLED: Hides Schedulers navigation item
  # NOTE: Enabled by default; can be overridden in Customer Configuration UI
  - id: "features:schedulersView"
    settings:
      enabled: true
      name: "Schedulers"
      description: "Controls whether the Schedulers navigation item is visible in the UI"

  # WHERE: Data Sources → SharePoint setup form
  # ENABLED: Shows "Sign in with Microsoft (CodeMie Project)" authentication option
  # DISABLED: Hides SharePoint PKCE auth option
  # NOTE: Requires SHAREPOINT_PKCE_ENABLED=true in API configuration
  - id: "features:sharepointCodeMieOAuth"
    settings:
      enabled: true
      name: "SharePoint CodeMie OAuth"
      description: "Show Sign in with Microsoft (CodeMie Project) authentication option for SharePoint datasource"

  - id: "features:hostedApplications"
    settings:
      enabled: false
      name: "Custom Applications"
      description: "Upload, share and open custom static web applications on the Applications page"
```

#### AI Katas

Controls whether the AI Katas learning feature is visible in the application. When disabled, every
Katas surface is hidden — the navigation item (desktop and mobile), all Katas pages, the floating
kata window, the onboarding tour step, and the Kata Completion score part and Katas Completed metric
in the leaderboard.

**Where it appears:**

- Main navigation sidebar → AI Katas item
- All Katas pages (routes under `/katas`)
- Floating kata window (including local-storage restore on page load)
- Onboarding tour → Katas step
- Leaderboard → Kata Completion score part and Katas Completed metric

- **When `enabled: true`** — All Katas UI surfaces are visible and work as normal.
- **When `enabled: false`** (default) — All Katas UI surfaces are hidden. Opening a Katas URL
  directly shows the same result as other disabled features. A missing `features:katas` entry in
  the configuration reads as disabled with no error.

```yaml
components:
  # WHERE: Navigation, Katas pages, floating window, onboarding tour, leaderboard
  # ENABLED: Shows all Katas UI surfaces
  # DISABLED: Hides all Katas UI surfaces — navigation, pages, floating window, tour step, leaderboard metrics
  # NOTE: Disabled by default
  - id: "features:katas"
    settings:
      enabled: false
      name: "AI Katas"
      description: "Show AI Katas navigation, pages, floating kata window and kata metrics in the leaderboard"
```

For the user-facing description of AI Katas, see the [AI Katas user guide](../../../user-guide/ai-katas/katas-overview.md).

### Custom Applications

The `features:hostedApplications` component (see the example above) turns custom (hosted) static web applications on or off for the UI and the API together. It is disabled by default and needs additional API settings, a validator pod, and a separate content domain. See [Custom Applications](./hosted-applications.md).

### MCP Auth Configuration

Controls the timeout for MCP OAuth flows.

**Fields used in this section:**

```yaml
settings:
  enabled: true
  value: 60         # Integer — timeout in seconds
```

```yaml
components:
  # Controls how long (in seconds) the MCP OAuth flow waits before timing out
  # NOTE: Default is 60 seconds
  - id: "mcpAuthTimeoutSeconds"
    settings:
      enabled: true
      value: 60
```

### MCP Server Instructions {#mcp-server-instructions}

An MCP server can declare usage instructions during the connection handshake. MCP Connect returns them with the tool list, and when the `features:mcpServerInstructions` component is enabled, AI/Run CodeMie appends them to the system prompt of the assistant or skill that uses the server. For the user-facing behavior, see [MCP Server Instructions](../../../user-guide/tools_integrations/tools/mcp/mcp-server-instructions.md).

**Fields used in this section:**

```yaml
settings:
  enabled: true     # Boolean - add MCP server instructions to the system prompt
```

```yaml
components:
  # Adds the instructions that MCP servers declare at handshake to the system prompt
  # NOTE: Enabled by default. A missing component counts as disabled
  - id: "features:mcpServerInstructions"
    settings:
      enabled: true
      name: "MCP Server Instructions"
      description: "Inject usage instructions that MCP servers declare at handshake into the system prompt"
```

To turn the feature off, set `enabled: false`. The flag is evaluated each time the agent is built, so the next message in a conversation is affected after the API instances load the changed configuration. The component is not editable on the **Customer Configuration** page; change it in `customer-config.yaml`.

:::warning Missing component disables the feature
A `customer-config.yaml` that replaces the default file and does not contain `features:mcpServerInstructions` leaves the feature disabled. Add the component shown above to enable it.
:::

#### Requirements

- `MCP_CONNECT_ENABLED` is `true` and the MCP Connect service is a version that returns the `instructions` field with `tools/list`. Older versions never return instructions, so the feature has no effect.
- The MCP server declares instructions in its `initialize` response.

#### Delimiter Secret

Each instructions block is wrapped in `BEGIN`/`END` markers that carry a unique identifier. The identifier is the security boundary: text from the server that imitates a marker without the exact identifier is not treated as a delimiter. The identifier is derived from the conversation ID with an HMAC keyed by the `MCP_INSTRUCTIONS_NONCE_SECRET` environment variable of the `codemie-api` service, so it stays the same during one conversation and cannot be predicted by an MCP server.

| Parameter                       | Type   | Default | Description                                                                      |
| ------------------------------- | ------ | ------- | -------------------------------------------------------------------------------- |
| `MCP_INSTRUCTIONS_NONCE_SECRET` | string | unset   | Shared key for the delimiter identifier. Must be at least 32 characters when set |

Behavior:

- **Set**: every API replica derives the same identifier for a conversation. The system prompt stays identical across pods and restarts, so LLM provider prompt caching keeps working.
- **Unset**: each API process generates its own random key. The feature still works, but the same conversation can get a different identifier on another replica or after a restart, which causes prompt-cache misses. A warning is logged once per process.
- **Shorter than 32 characters**: the API fails at startup with `MCP_INSTRUCTIONS_NONCE_SECRET must be at least 32 characters`.

Use the same value on every `codemie-api` replica. Generate a value and store it in a Kubernetes secret:

```bash
kubectl create secret generic codemie-mcp-secrets \
  --namespace codemie \
  --from-literal=MCP_INSTRUCTIONS_NONCE_SECRET="$(openssl rand -hex 32)"
```

Reference the secret in the Helm values of the `codemie-api` chart:

```yaml
extraEnv:
  - name: MCP_INSTRUCTIONS_NONCE_SECRET
    valueFrom:
      secretKeyRef:
        name: codemie-mcp-secrets
        key: MCP_INSTRUCTIONS_NONCE_SECRET
```

:::warning Create the secret first
A `secretKeyRef` that points to a missing secret prevents the pods from starting. Create the secret before applying the values.
:::

Apply the change with `helm upgrade` and wait for the `codemie-api` pods to restart. Changing the secret later changes the identifiers of existing conversations once, which causes a single prompt-cache miss per conversation.

#### Size Limits

The platform limits each server's instructions to 4000 characters and the whole section to 12000 characters. MCP Connect additionally caps the text at `MCP_CONNECT_MAX_INSTRUCTIONS_CHARS` characters (default `8192`). See the [limits table](../../../user-guide/tools_integrations/tools/mcp/mcp-server-instructions.md#limits).

### Headroom {#headroom}

Headroom compresses the messages sent to the model to reduce token usage. When the `features:headroom` component is enabled, users see the **Context compression (Headroom)** settings in the assistant form and in the workflow editor, the chat usage details show the tokens saved, and the **Analytics** dashboard shows the **Context Compression** section. For the user-facing behavior, see [Context Compression (Headroom)](../../../user-guide/assistants/context-compression.md).

**Fields used in this section:**

```yaml
settings:
  enabled: true     # Boolean - show Headroom settings and analytics, allow compression
```

```yaml
components:
  # Context compression with Headroom
  # NOTE: A missing component counts as disabled
  - id: "features:headroom"
    settings:
      enabled: true
      name: "Headroom"
      description: "Compress large tool outputs and context with Headroom (sdk or sidecar mode) to reduce token usage"
```

:::warning The flag alone does not enable compression
Compression also requires `HEADROOM_MODE` set to `sidecar` or `sdk` on the `codemie-api` service, and the matching deployment. With the flag on and the mode `off`, users can save settings but no tokens are saved. See [Headroom Context Compression Configuration](./headroom-configuration.md).
:::

### Tool Call Permissions

Customer-level toggle gating whether tool-call confirmation is enforced, plus a customer-wide floor on how strict that enforcement must be.

**Where it appears:** Assistant configuration → Tools section (policy dropdown: Manual / Guarded / Auto, plus an "Allow override" toggle). When override is allowed on the assistant, the same policy dropdown also appears in the chat prompt.

**How it works:**

- **When `enabled: false`** - all tool calls auto-approve, regardless of any assistant, request, or conversation-level policy.
- **When `enabled: true`** - the effective policy resolves in this order: request override → conversation policy → assistant config. If the assistant sets `allow_override: false`, request and conversation overrides are ignored and only the assistant config applies.
- `min_tool_call_policy` sets a customer-wide floor - the resolved policy is clamped to be at least as strict as this value (`manual` > `guarded` > `auto`).
- The same rules apply to the tool calls of sub-assistants. The floor applies to every sub-assistant call, and the confirmation is shown inside the sub-assistant's step.

**Fields used in this section:**

```yaml
settings:
  enabled: true                   # Required — enables tool-call confirmation enforcement
  min_tool_call_policy: "guarded" # Optional — floor policy (manual | guarded | auto); resolved policy is clamped to at least this strict
```

**Example Configuration:**

```yaml
components:
  # WHERE: Assistant configuration → Tools section (policy dropdown + "Allow override" toggle);
  #        same dropdown appears in chat prompt when override is allowed
  # ENABLED: Effective policy resolves from request override -> conversation policy -> assistant config
  #          (assistant config only if allow_override is false); min_tool_call_policy clamps the result
  # DISABLED: All tool calls auto-approve regardless of policy
  # NOTE: min_tool_call_policy is a customer-wide floor (manual | guarded | auto)
  - id: "tool_permissions"
    settings:
      enabled: true
      min_tool_call_policy: "guarded"
```

### Image Allow-List for LLM Output

Domain allow-list gating every image rendered from LLM or assistant output. Images whose host is not on the list are replaced with a badge and no image element is created, so the browser issues no request to that host.

**Where it appears:** Assistant replies in chat, agent thought segments, the shared markdown renderer, and the markdown editor preview.

**How it works:**

- The value is a comma-separated list of hostnames. A plain entry such as `cdn.example.com` matches that host only; a leading-dot entry such as `.example.com` matches the apex domain and all of its subdomains.
- Entries left with fewer than two labels after the leading dot is removed are discarded, so values such as `com` have no effect.
- An empty value denies every external image. This is the shipped default.
- Images served from the platform origin or the backend API origin — including uploaded attachments — are always allowed and need no entry. Inline `data:image/*` content is also always allowed.
- Matching happens in the browser. The backend stores the string and returns it unchanged through `GET /v1/config`.

**Fields used in this section:**

```yaml
settings:
  enabled: true
  value: "cdn.example.com,.assets.example.org" # String — comma-separated hostnames; empty denies all external images
```

**Example Configuration:**

```yaml
components:
  # WHERE: Assistant output — chat messages, agent thoughts, shared markdown renderer, markdown editor preview
  # ENABLED: Images from listed hostnames render; all others are replaced with a blocked-image badge
  # DISABLED: Badge shown in place of every external image
  # NOTE: Default is an empty string (deny all external images). Leading-dot entries match apex plus subdomains.
  - id: "allowedImageDomains"
    settings:
      enabled: true
      value: "raw.githubusercontent.com,.example.com,cdn.customer.io"
```

:::warning Default-deny on upgrade
Until this value is populated, all external images in assistant output stop rendering. Rollout guidance and the full matching order are documented in [Image Allow-List for LLM Output](../../security/llm-output-image-allow-list.md).
:::

### Read-Only Runtime Fields

The following fields appear in the `/v1/config` API response but are **not configurable** via `customer-config.yaml`. They reflect backend environment variables set in the `codemie-api` Helm chart.

:::note Read-only fields
These values are served automatically from the backend configuration. No `customer-config.yaml` action is required.
:::

| Field                     | Backend env var                     | Default    | Description                                                                  |
| ------------------------- | ----------------------------------- | ---------- | ---------------------------------------------------------------------------- |
| `idpProvider`             | `IDP_PROVIDER`                      | `keycloak` | Identity provider in use                                                     |
| `mcpAuthOrigin`           | `CALLBACK_API_BASE_URL`             | _(none)_   | Origin URL for MCP OAuth callbacks                                           |
| `features:knowledgeBases` | `RETRIEVAL_BACKEND` + `ELASTIC_URL` | enabled    | Enabled only when `RETRIEVAL_BACKEND=elasticsearch` and `ELASTIC_URL` is set |
| `features:datasources`    | `RETRIEVAL_BACKEND` + `ELASTIC_URL` | enabled    | Same condition as `features:knowledgeBases`                                  |
| `features:codeIndexing`   | `RETRIEVAL_BACKEND` + `ELASTIC_URL` | enabled    | Same condition as `features:knowledgeBases`                                  |

:::info Standalone deployments
The [CodeMie Standalone](../../../user-guide/standalone/index.md) image has an empty `ELASTIC_URL` by default (`RETRIEVAL_BACKEND` has no effect there) and includes no Elasticsearch container, so `features:knowledgeBases`, `features:datasources`, and `features:codeIndexing` are disabled regardless of `customer-config.yaml`.
:::

### Datasource Features

Controls navigation visibility and authentication options for datasource-related features.

**Where it appears:** Main navigation sidebar, Data Sources → creation/edit form

**Fields used in this section:**

```yaml
settings:
  enabled: true         # Required
  name: "Display Name"  # Label shown in the Customer Configuration UI
  description: "..."    # Tooltip or helper text in the Customer Configuration UI
```

#### Schedulers Navigation

Controls whether the **Schedulers** item is visible in the left navigation sidebar.

- **When `enabled: true`** (default) — Schedulers navigation item appears in the sidebar
- **When `enabled: false`** — Schedulers navigation item is hidden

:::note
This flag only controls the visibility of the navigation item. For schedulers to actually run, the Trigger Engine must be enabled on the API with `TRIGGER_ENGINE_ENABLED=true`. See [API Configuration](../api-configuration#trigger-engine).
:::

This flag can be toggled directly in the Customer Configuration UI under **Settings → Administration → Customer Configuration**.

![Schedulers feature flag in Customer Configuration UI](./images/customer-config-schedulers-flag.png)

```yaml
components:
  # WHERE: Main navigation sidebar
  # ENABLED: Shows Schedulers navigation item
  # DISABLED: Hides Schedulers navigation item
  # NOTE: Enabled by default; can be overridden in Customer Configuration UI
  - id: "features:schedulersView"
    settings:
      enabled: true
      name: "Schedulers"
      description: "Controls whether the Schedulers navigation item is visible in the UI"
```

#### SharePoint CodeMie OAuth

Controls authentication options available in the datasource setup UI.

**Where it appears:** Data Sources → creation/edit form for the relevant datasource type

**Fields used in this section:**

```yaml
settings:
  enabled: true         # Required
  name: "Display Name"  # Label shown in the UI
  description: "..."    # Tooltip or helper text
```

### Integrated Applications

Applications and extensions that expand platform functionality.

**Where it appears:** Main navigation → "Applications" menu (shows all enabled applications)

**How it works:**

- **When `enabled: true`** - Application appears in Applications menu with icon and description
- **When `enabled: false`** - Application is hidden from Applications menu
- Each application specifies an integration `type`:
  - **`module`** - JavaScript module loaded via Module Federation — embeds external app into the platform
  - **`iframe`** - External application embedded in iframe
  - **`link`** - Navigation link to external application (opens in new tab or route)

**Fields used in this section:**

```yaml
settings:
  enabled: true
  name: "App Name"           # Label in the Applications menu
  description: "..."         # Shown under the app name
  url: "https://..."         # Entry point URL or JavaScript bundle path
  type: "module|iframe|link" # Integration type (see above)
  icon_url: "https://..."    # Optional — app icon displayed in the menu
  arguments: {}              # Optional — app-specific JSON config for extensions using Module Federation
  created_by: "Team Name"    # Optional — attribution shown in the app card
  availableForExternal: true # Optional — false hides from external users
```

```yaml
components:
  - id: "applications:your-app-id"
    settings:
      enabled: true
      name: "Your App Name"
      description: "Short description shown under the app name in the Applications menu"
      url: "https://your-app.example.com/assets/remote.js"
      type: "module"
      icon_url: "https://your-app.example.com/icon.svg"
      created_by: "Your Team"
      arguments:
        apiUrl: "https://your-app.example.com/"
        keycloakConfigPath: "https://your-app.example.com/keycloak.json"
```

### Contextual Help Links

Context-sensitive documentation links that appear on specific pages throughout the UI. These links are shown **only when relevant** - for example, integration-specific help appears when user selects that integration type.

**How it works:**

- **When `enabled: true`** - Help link/button appears on the relevant page with specified name
- **When `enabled: false`** - Help link is hidden (page functions normally without documentation link)
- Links open in new tab to external documentation

**Naming Convention:**

- `helpLinks:<section>:<action>:<type>` - e.g., `helpLinks:integrations:selection:jira`

**Where they appear:**

- **`:creating`** - Create/New page (e.g., Create Assistant, Create Workflow)
- **`:selection:<type>`** - After user selects specific type from dropdown
- **`:overview`** - Main section page or list view

**Fields used in this section:**

```yaml
settings:
  enabled: true              # Required
  name: "Link Label"         # Text shown on the help button or link
  url: "https://..."         # Documentation URL (opens in new tab)
  availableForExternal: true # Optional — false hides from external users
```

#### Assistants

**Where:** Assistant creation and configuration pages

```yaml
components:
  # WHERE: Create Assistant page (top-right corner, help icon or "?" button)
  # ENABLED: Shows help button linking to assistant creation guide
  # DISABLED: No documentation link (page functions normally)
  - id: "helpLinks:assistants:creating"
    settings:
      enabled: true
      name: "How to create Assistant"
      url: "https://docs.codemie.ai/user-guide/assistants/create-assistant"

  # WHERE: Assistant configuration → Tools section
  # ENABLED: Shows help link when user configures tools for assistant
  # DISABLED: No documentation link in tools section
  - id: "helpLinks:assistants:tools"
    settings:
      enabled: true
      name: "How to properly connect Tools"
      url: "https://docs.codemie.ai/user-guide/tools_integrations/tools/overview"

  # WHERE: Assistant configuration → Integrations section
  # ENABLED: Shows help link when user adds integrations to assistant
  # DISABLED: No documentation link in integrations section
  - id: "helpLinks:assistants:integrations"
    settings:
      enabled: true
      name: "How to properly connect Integrations"
      url: "https://docs.codemie.ai/user-guide/tools_integrations/integrations/#alternative-ways-to-create-integrations"
```

#### Workflows

**Where:** Workflow creation and editor pages

```yaml
components:
  # WHERE: Create Workflow page (top-right corner)
  # ENABLED: Shows help button linking to workflow creation guide
  # DISABLED: No documentation link on creation page
  - id: "helpLinks:workflows:creating"
    settings:
      enabled: true
      name: "How to create Workflows"
      url: "https://docs.codemie.ai/user-guide/workflows/create-workflow/"

  # WHERE: Workflow editor → YAML configuration tab
  # ENABLED: Shows help link in YAML editor for configuration reference
  # DISABLED: No documentation link in YAML editor
  - id: "helpLinks:workflows:configuration"
    settings:
      enabled: true
      name: "How to work with YAML Configuration"
      url: "https://docs.codemie.ai/user-guide/workflows/configuration/"
```

#### Integrations (Tools)

**Where:** Integration/Tool creation pages

**How it works:** When user selects integration type from dropdown (e.g., "Jira"), the corresponding help link appears next to the form fields.

**Pattern:** `helpLinks:integrations:selection:<type>` - appears **after** user selects that specific type

```yaml
components:
  - id: "helpLinks:integrations:overview"
    settings:
      enabled: true
      availableForExternal: true
      name: "How to work with Integrations"
      url: "https://docs.codemie.ai/user-guide/tools_integrations/"

  - id: "helpLinks:integrations:selection:jira"
    settings:
      enabled: true
      availableForExternal: true
      name: "How to create Jira integration"
      url: "https://docs.codemie.ai/user-guide/tools_integrations/tools/jira"

  - id: "helpLinks:integrations:selection:git"
    settings:
      enabled: true
      availableForExternal: true
      name: "How to create Git integration"
      url: "https://docs.codemie.ai/user-guide/tools_integrations/tools/git-overview"

  - id: "helpLinks:integrations:selection:kubernetes"
    settings:
      enabled: true
      availableForExternal: true
      name: "How to create Kubernetes integration"
      url: "https://docs.codemie.ai/user-guide/tools_integrations/tools/kubernetes"

  - id: "helpLinks:integrations:selection:aws"
    settings:
      enabled: true
      availableForExternal: true
      name: "How to create AWS integration"
      url: "https://docs.codemie.ai/user-guide/tools_integrations/tools/aws"

  - id: "helpLinks:integrations:selection:gcp"
    settings:
      enabled: true
      availableForExternal: true
      name: "How to create GCP integration"
      url: "https://docs.codemie.ai/user-guide/tools_integrations/tools/gcp"

  - id: "helpLinks:integrations:selection:keycloak"
    settings:
      enabled: true
      availableForExternal: true
      name: "How to create Keycloak integration"
      url: "https://docs.codemie.ai/user-guide/tools_integrations/tools/keycloak"

  - id: "helpLinks:integrations:selection:azure"
    settings:
      enabled: true
      availableForExternal: true
      name: "How to create Azure integration"
      url: "https://docs.codemie.ai/user-guide/tools_integrations/tools/azure/"

  - id: "helpLinks:integrations:selection:elastic"
    settings:
      enabled: true
      availableForExternal: true
      name: "How to create Elastic integration"
      url: "https://docs.codemie.ai/user-guide/tools_integrations/tools/elastic"

  - id: "helpLinks:integrations:selection:openapi"
    settings:
      enabled: true
      availableForExternal: true
      name: "How to create OpenAPI integration"
      url: "https://docs.codemie.ai/user-guide/tools_integrations/tools/openapi-tool"

  - id: "helpLinks:integrations:selection:plugin"
    settings:
      enabled: true
      availableForExternal: true
      name: "How to create Plugin integration"
      url: "https://docs.codemie.ai/user-guide/tools_integrations/tools/plugin"

  - id: "helpLinks:integrations:selection:sonar"
    settings:
      enabled: true
      availableForExternal: true
      name: "How to create Sonar integration"
      url: "https://docs.codemie.ai/user-guide/tools_integrations/tools/sonarqube"

  - id: "helpLinks:integrations:selection:email"
    settings:
      enabled: true
      availableForExternal: true
      name: "How to create Email integration"
      url: "https://docs.codemie.ai/user-guide/tools_integrations/tools/email-sender-tool"

  - id: "helpLinks:integrations:selection:sql"
    settings:
      enabled: true
      availableForExternal: true
      name: "How to create SQL integration"
      url: "https://docs.codemie.ai/user-guide/tools_integrations/tools/sql"

  - id: "helpLinks:integrations:selection:telegram"
    settings:
      enabled: true
      availableForExternal: true
      name: "How to create Telegram integration"
      url: "https://docs.codemie.ai/user-guide/tools_integrations/tools/telegram"

  - id: "helpLinks:integrations:selection:zephyrscale"
    settings:
      enabled: true
      availableForExternal: true
      name: "How to create Zephyr Scale integration"
      url: "https://docs.codemie.ai/user-guide/tools_integrations/tools/quality-assurance-with-jira-zephyr-scale-addon"

  - id: "helpLinks:integrations:selection:xray"
    settings:
      enabled: true
      availableForExternal: true
      name: "How to create X-ray integration"
      url: "https://docs.codemie.ai/user-guide/tools_integrations/tools/xray"

  - id: "helpLinks:integrations:selection:servicenow"
    settings:
      enabled: true
      availableForExternal: true
      name: "How to create ServiceNow integration"
      url: "https://docs.codemie.ai/user-guide/tools_integrations/tools/servicenow"

  - id: "helpLinks:integrations:selection:mcp"
    settings:
      enabled: true
      availableForExternal: true
      name: "How to create MCP integration"
      url: "https://docs.codemie.ai/user-guide/tools_integrations/tools/mcp/adding-an-mcp-server"

  - id: "helpLinks:integrations:selection:scheduler"
    settings:
      enabled: true
      availableForExternal: true
      name: "How to create Scheduler integration"
      url: "https://docs.codemie.ai/user-guide/tools_integrations/tools/scheduler"

  - id: "helpLinks:integrations:selection:webhook"
    settings:
      enabled: true
      availableForExternal: true
      name: "How to create Webhook integration"
      url: "https://docs.codemie.ai/user-guide/tools_integrations/tools/webhook"
```

#### Data Sources

**Where:** Data Source creation pages

**How it works:** When user selects data source type from dropdown (e.g., "Confluence"), the corresponding help link appears next to the form fields.

**Pattern:** `helpLinks:datasources:selection:<type>` - appears **after** user selects that specific type

```yaml
components:
  - id: "helpLinks:datasources:overview"
    settings:
      enabled: true
      availableForExternal: true
      name: "How to work with Data Sources"
      url: "https://docs.codemie.ai/user-guide/data-source/"

  - id: "helpLinks:datasources:selection:confluence"
    settings:
      enabled: true
      availableForExternal: true
      name: "How to create Confluence data source"
      url: "https://docs.codemie.ai/user-guide/data-source/datasources-types/add-confluence-pages"

  - id: "helpLinks:datasources:selection:git"
    settings:
      enabled: true
      availableForExternal: true
      name: "How to create Git data source"
      url: "https://docs.codemie.ai/user-guide/data-source/datasources-types/add-git-data-sources"

  - id: "helpLinks:datasources:selection:jira"
    settings:
      enabled: true
      availableForExternal: true
      name: "How to create Jira data source"
      url: "https://docs.codemie.ai/user-guide/data-source/datasources-types/add-jira-data-source"

  - id: "helpLinks:datasources:selection:xray"
    settings:
      enabled: true
      availableForExternal: true
      name: "How to create X-ray data source"
      url: "https://docs.codemie.ai/user-guide/data-source/datasources-types/add-xray-data-source"

  - id: "helpLinks:datasources:selection:file"
    settings:
      enabled: true
      availableForExternal: true
      name: "How to create File data source"
      url: "https://docs.codemie.ai/user-guide/data-source/datasources-types/add-file-datasource"

  - id: "helpLinks:datasources:selection:azure_devops_wiki"
    settings:
      enabled: true
      availableForExternal: true
      name: "How to create Azure Devops Wiki data source"
      url: "https://docs.codemie.ai/user-guide/data-source/datasources-types/add-aws-knowledge-bases"

  - id: "helpLinks:datasources:selection:provider"
    settings:
      enabled: true
      availableForExternal: true
      name: "How to create Provider data source"
      url: "https://docs.codemie.ai/user-guide/data-source/datasources-types/add-provider-datasource"

  - id: "helpLinks:datasources:selection:google"
    settings:
      enabled: true
      availableForExternal: true
      name: "How to create Google data source"
      url: "https://docs.codemie.ai/user-guide/data-source/datasources-types/add-google-data-source"
```

#### Katas

**Where:** Katas main page or section

```yaml
components:
  # WHERE: Katas page (top section, info icon or help button)
  # ENABLED: Shows help link explaining what Katas are and how to use them
  # DISABLED: No documentation link on Katas page
  - id: "helpLinks:katas:overview"
    settings:
      enabled: true
      availableForExternal: true
      name: "How to work with Katas"
      url: "https://docs.codemie.ai/user-guide/ai-katas"
```

## Preconfigured Assistants

Built-in assistants that come pre-configured with the platform.

**Where they appear:**

- Assistants list page (main list of all available assistants)
- New chat → Assistant selection dropdown
- Help Center → AI Help section (for specific assistants like onboarding, chatbot)

**How it works:**

- **When `enabled: true`** - Assistant appears in all locations (list, dropdown, Help Center)
- **When `enabled: false`** - Assistant is hidden from all UI locations
- **When not configured** - Defaults to **enabled** (assistant is visible)

**Configuration Options:**

- **`enabled`** (required) - Controls whether the assistant is available to users
- **`index_name`** (optional) - Links assistant to Elasticsearch data source for RAG (Retrieval-Augmented Generation)

**Default Behavior:**

- If assistant is **not listed** in configuration → defaults to **enabled** (available to users)
- If assistant is **listed with `enabled: false`** → assistant is hidden from users
- Only configure assistants you want to explicitly control visibility for

```yaml
preconfigured_assistants:
  # General Purpose
  - id: "codemie-onboarding"
    settings:
      enabled: true
      index_name: "codemie-onboarding"

  - id: "ai-run-chatbot"
    settings:
      enabled: true

  - id: "keycloak-manager"
    settings:
      enabled: true

  - id: "prompt-engineer"
    settings:
      enabled: true

  # Migration Assistants (AMNA)
  - id: "amna-junit-project-fixer"
    settings:
      enabled: true

  - id: "amna-dotnet-project-fixer"
    settings:
      enabled: true

  - id: "amna-aws-eb-bean"
    settings:
      enabled: true

  - id: "amna-js-project-fixer"
    settings:
      enabled: true

  - id: "amna-sct-tsql-to-pgsql-converter"
    settings:
      enabled: true

  # Template Assistants (AMNA)
  - id: "amna-template-ba-assistant"
    settings:
      enabled: true

  - id: "amna-template-code-reviewer-assistant"
    settings:
      enabled: true

  - id: "amna-template-epic-user-story-composer-assistant"
    settings:
      enabled: true

  - id: "amna-template-gitlab-cicd-assistant"
    settings:
      enabled: true

  - id: "amna-template-developer-via-plugin-engine-assistant"
    settings:
      enabled: true

  - id: "amna-template-qa-checklist-assistant"
    settings:
      enabled: true

  - id: "amna-template-qa-test-case-assistant"
    settings:
      enabled: true

  - id: "amna-template-release-manager-assistant"
    settings:
      enabled: true
```

## How It Works

The customer configuration is deployed through Helm charts using a Kubernetes ConfigMap. The deployment consists of three key components:

Add all three values to your `values.yaml`:

```yaml
# 1. ConfigMap — stores your customer configuration
extraObjects:
  - apiVersion: v1
    kind: ConfigMap
    metadata:
      name: codemie-custom-customer-config
    data:
      customer-config.yaml: |
        ---
        components:
          - id: "componentId"
            settings:
              enabled: true
              # ... component settings
        preconfigured_assistants:
          - id: "assistant-id"
            settings:
              enabled: true

# 2. Volume — exposes the ConfigMap as a volume
extraVolumes: |
  - name: codemie-customer-config
    configMap:
      name: codemie-custom-customer-config

# 3. Volume mount — makes the config readable by the app
extraVolumeMounts: |
  - name: codemie-customer-config
    mountPath: /app/config/customer
```

## Full Configuration Example

<details>
<summary>Click to expand complete configuration example</summary>

```yaml
extraObjects:
  - apiVersion: v1
    kind: ConfigMap
    metadata:
      name: codemie-custom-customer-config
    data:
      customer-config.yaml: |
        ---
        components:
          # Help & Learning Resources
          - id: "videoPortal"
            settings:
              name: "Internal Video Portal"
              enabled: true
              url: "https://videoportal.company.com/channel/codemie/videos"
              availableForExternal: false

          - id: "youtubeChannel"
            settings:
              name: "YouTube Channel"
              enabled: true
              url: "https://www.youtube.com/@YourCompanyCodeMie"

          - id: "userGuide"
            settings:
              name: "Documentation"
              enabled: true
              url: "https://docs.codemie.ai"

          - id: "userSurvey"
            settings:
              name: "User Survey Form"
              enabled: true
              availableForExternal: false
              url: "https://forms.office.com/your-survey-form-url"

          # Platform Features
          - id: "adminActions"
            settings:
              enabled: true

          - id: "feedbackAssistant"
            settings:
              enabled: true

          - id: "mcpConnect"
            settings:
              enabled: true

          - id: "mcpCustomServersDisabled"
            settings:
              enabled: false

          - id: "likeForm"
            settings:
              enabled: false

          - id: "confluenceIntegrationMessage"
            settings:
              enabled: true

          - id: "remoteAssistant"
            settings:
              enabled: true

          - id: "defaultConversationAssistant"
            settings:
              enabled: true
              slug: "ai-run-chatbot"

          - id: "vendorIntegrationAWS"
            settings:
              enabled: true

          - id: "visualWorkflowEditor"
            settings:
              enabled: true

          - id: "feature:dashboardCustomization"
            settings:
              enabled: true

          - id: "feature:renderStateOutputAsMarkdown"
            settings:
              enabled: true

          - id: "features:generatedAssistantIcons"
            settings:
              enabled: true

          - id: "features:personalLiteLLMIntegrations"
            settings:
              enabled: true

          - id: "features:budgetManagement"
            settings:
              enabled: true

          - id: "features:showAllProjects"
            settings:
              enabled: true

          - id: "features:projectModelOverride"
            settings:
              enabled: false
              name: "Project Model Override"
              description: "Enable Project model override configuration."

          # Banner, Chat Disclaimer and Release Notes
          # NOTE: Can be overridden at runtime in Settings → Administration → Customer Configuration
          - id: "banner"
            settings:
              enabled: true
              message: "Scheduled maintenance on Saturday 00:00–02:00 UTC"
              linkLabel: "Learn more"
              linkRoute: "/help"

          - id: "chatDisclaimer"
            settings:
              enabled: true
              text: "AI responses may be inaccurate. See the [usage policy](https://example.com/policy)."

          - id: "releaseNotesRecentCount"
            settings:
              enabled: true
              recentReleaseCount: "10"

          # MCP Auth Configuration
          - id: "mcpAuthTimeoutSeconds"
            settings:
              enabled: true
              value: 60

          # Tool Call Permissions
          - id: "tool_permissions"
            settings:
              enabled: true
              min_tool_call_policy: "guarded"

          # Image Allow-List for LLM Output
          - id: "allowedImageDomains"
            settings:
              enabled: true
              value: "raw.githubusercontent.com,.example.com,cdn.customer.io"

          # Advanced Features
          - id: "skills"
            settings:
              enabled: true
              name: "Skills"
              description: "Modular knowledge units that provide domain-specific instructions to assistants"

          - id: "features:katas"
            settings:
              enabled: false
              name: "AI Katas"
              description: "Show AI Katas navigation, pages, floating kata window and kata metrics in the leaderboard"

          - id: "aiAdoption"
            settings:
              enabled: true
              name: "AI Adoption Analytics"
              description: "AI Adoption Framework analytics for measuring and tracking AI maturity across dimensions"
              availableForExternal: false

          - id: "features:webSearch"
            settings:
              enabled: true
              name: "Web Search"
              description: "Enable web search capabilities including Google Search, Tavily Search, and Web Scraper"

          - id: "features:dynamicCodeInterpreter"
            settings:
              enabled: true
              name: "Code Interpreter"
              description: "Enable Python code execution and data analysis capabilities"

          - id: "features:favorites"
            settings:
              enabled: true
              name: "Favorites"
              description: "Enable favorite/unfavorite actions for assistants, skills, workflows, and hosted applications"

          - id: "features:pinnedAssistants"
            settings:
              enabled: true
              name: "Pinned Assistants"
              description: "Enable pin/unpin actions for assistants and the pinned assistants sidebar section"

          - id: "features:favoritesPage"
            settings:
              enabled: false
              name: "Favorites Page"
              description: "Enable the dedicated Favorites page and its navigation link"

          - id: "features:schedulersView"
            settings:
              enabled: true
              name: "Schedulers"
              description: "Controls whether the Schedulers navigation item is visible in the UI"

          # Integrated Applications
          - id: "applications:aice"
            settings:
              enabled: true
              name: "AICE"
              url: "https://aice.company.com"
              type: "iframe"
              description: "Advanced code analysis and exploration solution"
              created_by: "AICE Team"
              icon_url: "https://raw.githubusercontent.com/alk-epam/test-repo/main/aice.svg"

          - id: "applications:mflens"
            settings:
              enabled: true
              name: "MFLens"
              url: "https://mflens.company.com"
              type: "iframe"
              description: "Mainframe code analysis and modernization"
              created_by: "MFLens Team"
              icon_url: "https://your-cdn.com/mflens-icon.svg"

          - id: "applications:technology-copilot"
            settings:
              enabled: true
              name: "Technology Copilot"
              description: "Create requisite documents or validate them against best practices"
              icon_url: "https://raw.githubusercontent.com/epam-gen-ai-run/ai-run-install/refs/heads/main/docs/assets/ai/ai-run-technology-copilot-logo.svg"
              url: "https://technology.company.com/copilot.js"
              type: "module"
              arguments:
                apiUrl: "https://technology.company.com/"
                keycloakConfigPath: "https://technology.company.com/keycloak.json"

          # Contextual Help Links - Assistants
          - id: "helpLinks:assistants:creating"
            settings:
              enabled: true
              name: "How to create Assistant"
              url: "https://docs.codemie.ai/user-guide/assistants/create-assistant"

          - id: "helpLinks:assistants:tools"
            settings:
              enabled: true
              name: "How to add Tools to Assistant"
              url: "https://docs.codemie.ai/user-guide/assistants/assistant-tools"

          - id: "helpLinks:assistants:integrations"
            settings:
              enabled: true
              name: "How to add Integrations to Assistant"
              url: "https://docs.codemie.ai/user-guide/assistants/integration-tools"

          # Contextual Help Links - Workflows
          - id: "helpLinks:workflows:creating"
            settings:
              enabled: true
              name: "How to create Workflow"
              url: "https://docs.codemie.ai/user-guide/workflows/create-workflow"

          - id: "helpLinks:workflows:configuration"
            settings:
              enabled: true
              name: "Workflow YAML Configuration"
              url: "https://docs.codemie.ai/user-guide/workflows/configuration"

          # Contextual Help Links - Integrations
          - id: "helpLinks:integrations:overview"
            settings:
              enabled: true
              availableForExternal: true
              name: "How to work with Integrations"
              url: "https://docs.codemie.ai/user-guide/tools_integrations/"

          - id: "helpLinks:integrations:selection:jira"
            settings:
              enabled: true
              availableForExternal: true
              name: "How to create Jira integration"
              url: "https://docs.codemie.ai/user-guide/tools_integrations/tools/jira"

          - id: "helpLinks:integrations:selection:git"
            settings:
              enabled: true
              availableForExternal: true
              name: "How to create Git integration"
              url: "https://docs.codemie.ai/user-guide/tools_integrations/tools/git-overview"

          - id: "helpLinks:integrations:selection:kubernetes"
            settings:
              enabled: true
              availableForExternal: true
              name: "How to create Kubernetes integration"
              url: "https://docs.codemie.ai/user-guide/tools_integrations/tools/kubernetes"

          - id: "helpLinks:integrations:selection:aws"
            settings:
              enabled: true
              availableForExternal: true
              name: "How to create AWS integration"
              url: "https://docs.codemie.ai/user-guide/tools_integrations/tools/aws"

          - id: "helpLinks:integrations:selection:gcp"
            settings:
              enabled: true
              availableForExternal: true
              name: "How to create GCP integration"
              url: "https://docs.codemie.ai/user-guide/tools_integrations/tools/gcp"

          - id: "helpLinks:integrations:selection:keycloak"
            settings:
              enabled: true
              availableForExternal: true
              name: "How to create Keycloak integration"
              url: "https://docs.codemie.ai/user-guide/tools_integrations/tools/keycloak"

          - id: "helpLinks:integrations:selection:azure"
            settings:
              enabled: true
              availableForExternal: true
              name: "How to create Azure integration"
              url: "https://docs.codemie.ai/user-guide/tools_integrations/tools/azure"

          - id: "helpLinks:integrations:selection:elastic"
            settings:
              enabled: true
              availableForExternal: true
              name: "How to create Elasticsearch integration"
              url: "https://docs.codemie.ai/user-guide/tools_integrations/tools/elastic"

          - id: "helpLinks:integrations:selection:openapi"
            settings:
              enabled: true
              availableForExternal: true
              name: "How to create OpenAPI integration"
              url: "https://docs.codemie.ai/user-guide/tools_integrations/tools/openapi"

          - id: "helpLinks:integrations:selection:plugin"
            settings:
              enabled: true
              availableForExternal: true
              name: "How to create Plugin integration"
              url: "https://docs.codemie.ai/user-guide/tools_integrations/tools/plugin"

          - id: "helpLinks:integrations:selection:sonar"
            settings:
              enabled: true
              availableForExternal: true
              name: "How to create SonarQube integration"
              url: "https://docs.codemie.ai/user-guide/tools_integrations/tools/sonarqube"

          - id: "helpLinks:integrations:selection:email"
            settings:
              enabled: true
              availableForExternal: true
              name: "How to create Email integration"
              url: "https://docs.codemie.ai/user-guide/tools_integrations/tools/email-sender-tool"

          - id: "helpLinks:integrations:selection:sql"
            settings:
              enabled: true
              availableForExternal: true
              name: "How to create SQL integration"
              url: "https://docs.codemie.ai/user-guide/tools_integrations/tools/sql"

          - id: "helpLinks:integrations:selection:telegram"
            settings:
              enabled: true
              availableForExternal: true
              name: "How to create Telegram integration"
              url: "https://docs.codemie.ai/user-guide/tools_integrations/tools/telegram"

          - id: "helpLinks:integrations:selection:zephyrscale"
            settings:
              enabled: true
              availableForExternal: true
              name: "How to create Zephyr Scale integration"
              url: "https://docs.codemie.ai/user-guide/tools_integrations/tools/quality-assurance-with-jira-zephyr-scale-addon"

          - id: "helpLinks:integrations:selection:xray"
            settings:
              enabled: true
              availableForExternal: true
              name: "How to create X-ray integration"
              url: "https://docs.codemie.ai/user-guide/tools_integrations/tools/xray"

          - id: "helpLinks:integrations:selection:servicenow"
            settings:
              enabled: true
              availableForExternal: true
              name: "How to create ServiceNow integration"
              url: "https://docs.codemie.ai/user-guide/tools_integrations/tools/servicenow"

          - id: "helpLinks:integrations:selection:mcp"
            settings:
              enabled: true
              availableForExternal: true
              name: "How to create MCP integration"
              url: "https://docs.codemie.ai/user-guide/tools_integrations/tools/mcp/adding-an-mcp-server"

          - id: "helpLinks:integrations:selection:scheduler"
            settings:
              enabled: true
              availableForExternal: true
              name: "How to create Scheduler integration"
              url: "https://docs.codemie.ai/user-guide/tools_integrations/tools/scheduler"

          - id: "helpLinks:integrations:selection:webhook"
            settings:
              enabled: true
              availableForExternal: true
              name: "How to create Webhook integration"
              url: "https://docs.codemie.ai/user-guide/tools_integrations/tools/webhook"

          # Contextual Help Links - Data Sources
          - id: "helpLinks:datasources:overview"
            settings:
              enabled: true
              availableForExternal: true
              name: "How to work with Data Sources"
              url: "https://docs.codemie.ai/user-guide/data-source/"

          - id: "helpLinks:datasources:selection:confluence"
            settings:
              enabled: true
              availableForExternal: true
              name: "How to create Confluence data source"
              url: "https://docs.codemie.ai/user-guide/data-source/datasources-types/add-confluence-data-source"

          - id: "helpLinks:datasources:selection:git"
            settings:
              enabled: true
              availableForExternal: true
              name: "How to create Git data source"
              url: "https://docs.codemie.ai/user-guide/data-source/datasources-types/add-git-data-sources"

          - id: "helpLinks:datasources:selection:jira"
            settings:
              enabled: true
              availableForExternal: true
              name: "How to create Jira data source"
              url: "https://docs.codemie.ai/user-guide/data-source/datasources-types/add-jira-data-sources"

          - id: "helpLinks:datasources:selection:xray"
            settings:
              enabled: true
              availableForExternal: true
              name: "How to create X-ray data source"
              url: "https://docs.codemie.ai/user-guide/data-source/datasources-types/add-xray-data-source"

          - id: "helpLinks:datasources:selection:file"
            settings:
              enabled: true
              availableForExternal: true
              name: "How to create File data source"
              url: "https://docs.codemie.ai/user-guide/data-source/datasources-types/add-file-data-source"

          - id: "helpLinks:datasources:selection:azure_devops_wiki"
            settings:
              enabled: true
              availableForExternal: true
              name: "How to create Azure DevOps Wiki data source"
              url: "https://docs.codemie.ai/user-guide/data-source/datasources-types/add-azure-devops-wiki-data-source"

          - id: "helpLinks:datasources:selection:provider"
            settings:
              enabled: true
              availableForExternal: true
              name: "How to create Provider data source"
              url: "https://docs.codemie.ai/user-guide/data-source/datasources-types/add-provider-data-source"

          - id: "helpLinks:datasources:selection:google"
            settings:
              enabled: true
              availableForExternal: true
              name: "How to create Google data source"
              url: "https://docs.codemie.ai/user-guide/data-source/datasources-types/add-google-workspace-data-source"

          # Contextual Help Links - Katas
          - id: "helpLinks:katas:overview"
            settings:
              enabled: true
              name: "What are Katas"
              url: "https://docs.codemie.ai/user-guide/katas/"

        preconfigured_assistants:
          # General Purpose
          - id: "codemie-onboarding"
            settings:
              enabled: true
              index_name: "codemie-onboarding"

          - id: "ai-run-chatbot"
            settings:
              enabled: true

          - id: "keycloak-manager"
            settings:
              enabled: true

          - id: "prompt-engineer"
            settings:
              enabled: true

          # Migration Assistants (AMNA)
          - id: "amna-junit-project-fixer"
            settings:
              enabled: true

          - id: "amna-dotnet-project-fixer"
            settings:
              enabled: true

          - id: "amna-aws-eb-bean"
            settings:
              enabled: true

          - id: "amna-js-project-fixer"
            settings:
              enabled: true

          - id: "amna-sct-tsql-to-pgsql-converter"
            settings:
              enabled: true

          # Template Assistants (AMNA)
          - id: "amna-template-ba-assistant"
            settings:
              enabled: true

          - id: "amna-template-code-reviewer-assistant"
            settings:
              enabled: true

          - id: "amna-template-epic-user-story-composer-assistant"
            settings:
              enabled: true

          - id: "amna-template-gitlab-cicd-assistant"
            settings:
              enabled: true

          - id: "amna-template-developer-via-plugin-engine-assistant"
            settings:
              enabled: true

          - id: "amna-template-qa-checklist-assistant"
            settings:
              enabled: true

          - id: "amna-template-qa-test-case-assistant"
            settings:
              enabled: true

          - id: "amna-template-release-manager-assistant"
            settings:
              enabled: true

extraVolumes: |
  - name: codemie-customer-config
    configMap:
      name: codemie-custom-customer-config

extraVolumeMounts: |
  - name: codemie-customer-config
    mountPath: /app/config/customer
```

</details>

## Deployment

To apply customer configuration changes, follow the [Update Guide](../../update/codemie-platform/update-core-components.md).
