---
id: add-azure-devops-work-items-data-source
title: Add and Index Azure DevOps Work Items Data Source
sidebar_label: Add and Index Azure DevOps Work Items Data Source
pagination_prev: user-guide/data-source/datasources-types/add-azure-devops-wiki-data-source
pagination_next: user-guide/data-source/datasources-types/add-xwiki-data-source
---

# Add and Index Azure DevOps Work Items Data Source

Connect and index Azure DevOps Work Items — including field content, discussion comments, and file attachments — as a data source.

An Azure DevOps Work Items data source lets assistants search and retrieve full context from the project's work items: core fields, discussion threads, and attached files. This guide walks through the process of adding and indexing an Azure DevOps Work Items data source.

## Prerequisites

:::note Required Integration
This data source requires you to have at least one Azure DevOps integration added to AI/Run CodeMie. For setup instructions, see [Azure DevOps — Configure Integration](../../tools_integrations/tools/azure-devops/index.md#configure-integration-in-codemie).
:::

Before adding an Azure DevOps Work Items data source, ensure you have:

- Configured an Azure DevOps integration with a Personal Access Token
- Access to the Azure DevOps project containing the work items to be indexed
- Read permissions on work items, their comments, and their attachments

## Adding an Azure DevOps Work Items Data Source

### Step-by-Step Process

#### 1. Preparation

Before adding a new data source, create an Azure DevOps integration on the **Integrations** tab.

Refer to the [Azure DevOps — Configure Integration](../../tools_integrations/tools/azure-devops/index.md#configure-integration-in-codemie) guidelines for detailed integration setup instructions.

#### 2. Navigate to Data Sources

Navigate to the **Data Sources** section in AI/Run CodeMie.

#### 3. Create New Data Source

Click the **+ Create Datasource** button.

#### 4. Configure the Data Source

Fill in the required fields:

- **Select Project**: Choose the CodeMie project to associate with this data source.
- **Name**: A short alias for quick identification in the data source list.
- **Description**: Optional description of what this data source contains.
- **Choose Datasource Type**: Select **Azure DevOps Work Items**.

Configure the Azure DevOps Work Items-specific fields:

![Azure DevOps Work Items Data Source Form](./add-azure-devops-work-items-data-source/azure-devops-work-items-datasource-form.png)

| Field                         | Required | Description                                                                                                                                                                 |
| ----------------------------- | -------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **WIQL Query**                | Optional | Filter work items using a WIQL query (e.g., `SELECT [System.Id] FROM WorkItems WHERE [System.TeamProject] = @project`). Leave empty to index all work items in the project. |
| **Integration**               | Required | Select your Azure DevOps integration.                                                                                                                                       |
| **Include attachments**       | Optional | Index text extracted from work item attachments. Excluding attachments reduces datasource size; excluded content is not searchable. See [Attachments](#attachments).        |
| **Include comments**          | Optional | Index work item discussion comments. Excluding comments reduces datasource size; excluded content is not searchable. See [Comments](#comments).                             |
| **Model used for embeddings** | Required | Embedding model for indexing the content.                                                                                                                                   |

#### 5. Configure Reindex Schedule (Optional)

In the **Reindex Type** section, configure automatic reindexing:

- **No schedule (manual only)** — Default, requires manual reindexing
- **Every hour** — For projects with frequent work item updates
- **Daily at midnight** — For projects with regular daily changes
- **Weekly on Sunday at midnight** — For less active projects
- **Monthly on the 1st at midnight** — For archived projects
- **Custom cron expression** — Enter a custom schedule (e.g., `0 */4 * * *` for every 4 hours)

#### 6. Create Data Source

Click the **+ Create** button. Indexing begins automatically.

## What Gets Indexed

The data source indexes three types of content from each work item:

### Work Item Fields

Core work item fields are indexed as a single document per item, including title, description, type, state, priority, and other standard fields.

### Comments

When **Include comments** is on, discussion comments on each work item are indexed. Each comment includes the author's name, timestamp, and text. Comments from a single work item are grouped into one document.

When the switch is off, comments are not retrieved, processed, or indexed.

### Attachments

When **Include attachments** is on, files attached to work items are downloaded, text is extracted, and the result is indexed. An attachment that Azure DevOps reports as larger than 20 MB is skipped; one with an unknown size is downloaded and skipped as soon as it passes 20 MB. An Office file that would unpack to more than 100 MB is skipped, and so is an attachment whose link, or a redirect from it, leads away from the Azure DevOps organization host. Supported file types:

| File Type                         | Extraction Method                                      |
| --------------------------------- | ------------------------------------------------------ |
| Images (JPG, PNG, GIF, BMP, WebP) | Text extracted with the chat model                     |
| PDF                               | Text extraction; OCR via AI vision for image-only PDFs |
| Word (`.docx`)                    | Text extraction                                        |
| Excel (`.xlsx`, `.xls`, `.xlsb`)  | Sheet content as text                                  |
| PowerPoint (`.pptx`)              | Slide text extraction                                  |
| Outlook message (`.msg`)          | Message text extraction                                |
| HTML                              | Text extraction                                        |

:::note
Image OCR and image-embedded document processing require a multimodal AI model to be configured in your CodeMie instance. If no multimodal model is available, image attachments are skipped.
:::

:::info Unsupported attachments
Attachment types not listed above are skipped, and the indexing job continues without failing.
:::

## Including Comments and Attachments

The **Include attachments** and **Include comments** switches are independent and are available when creating and editing the data source.

- **Default**: when a switch is not set on the data source, the deployment setting `index_attachments` / `index_comments` applies (see [Datasources Configuration](../../../admin/configuration/codemie/datasources-configuration.md)). In the form, both switches are on by default. An explicit on or off on the data source overrides the deployment setting.
- **Effect on the index**: excluding comments and attachments keeps the index smaller and indexing faster. Including them makes their content searchable by assistants.

:::info Changing a switch triggers a full reindex
Changing either switch on an existing data source starts a full reindex automatically, even on a plain **Save**. Turning a switch off removes the already indexed comment or attachment documents. Turning it on adds them for all work items.

If the full reindex fails, it is forced again on the next run, scheduled runs included, until one succeeds. Comments or attachments that cannot be fetched are skipped, and the reindex still completes. Run a full reindex again to pick them up.
:::

## Using the Azure DevOps Work Items Data Source in Assistants

After creating and indexing the data source, connect it to an assistant to enable work item search.

1. Navigate to the **Assistants** section.
2. Click **+ Create Assistant** or edit an existing one.
3. In the **Data Source Context** section, select your Azure DevOps Work Items data source.
4. Save the assistant configuration.

The assistant can now answer questions using indexed work item fields, comments, and attachments.

:::tip
For active interaction with work items (creating, updating, searching, linking), use the [Azure DevOps Work Items tool](../../tools_integrations/tools/azure-devops/azure-devops-work-items.md) in addition to the data source.
:::
