---
id: data-source-overview
title: Data Source Overview
sidebar_label: Data Source Overview
pagination_prev: user-guide/index
pagination_next: user-guide/data-source/data-source-overview/indexing-data-sources
---

# Data Source Overview

Understanding data sources and their role in the platform.

The Data Source functionality in AI/Run CodeMie platform serves to incorporate various types of data into the platform, expanding the range of tasks the assistant can help with and enhancing its ability to provide relevant and accurate answers.

## Supported Data Source Types

You can add various types of Data Sources to AI/Run CodeMie platform, such as:

- **Code (Git)**: Git repositories for code analysis and development tasks. A **Content Processing Strategy** option lets a Git data source index Markdown-based FAQ content instead of code — see [Git FAQ Data Source](../datasources-types/add-git-data-sources.md#git-faq-data-source)
- **Confluence**: Confluence pages for documentation and knowledge base
- **Jira**: Jira spaces for project management and issue tracking
- **X-ray**: Xray test cases for test management and QA workflows
- **File**: Various file formats (Max size: 100Mb)
  - Supported formats: PPTX, DOCX, XLSX, PDF, CSV (others as plain text)
- **Google Docs**: Google documents for collaborative documentation
- **Azure Devops Wiki**: Azure DevOps wiki pages for team documentation
- **Provider**: Connect indexed repositories with external analysis toolkits for advanced code exploration
- **SharePoint**: SharePoint pages, documents and lists, with optional read-only access — see [SharePoint Data Source](../datasources-types/add-sharepoint-data-source.md)

## Adding a Data Source

To add a data source, follow these steps:

### 1. Navigate to Data Sources

Navigate to the **Data Sources** section:

![Data Sources Menu](./images/data-sources-menu.png)

### 2. Create New Data Source

Click the **+ Create Datasource** button:

![Create Datasource Button](./images/create-datasource-button.png)

### 3. Configure Data Source

In the **Add new data source** window, fill in the required fields:

#### Project

Select the code name of your project.

#### Data Source Name

Specify the relevant and distinctive name associated with the data source.

:::tip Naming Best Practices
Use lowercase letters, hyphens, and underscores only. Example: `customer-docs-2024`
:::

:::warning Data Source Naming Restrictions
Be aware about the following naming restrictions:

1. All letters must be lowercase
2. Only symbols `-`, `_` are allowed
3. It's not recommended to start Data Source Name with `_` (underscore) or `-` (hyphen)
4. Data Source Name can't contain spaces, commas, or the following characters: `"`, `*`, `:`, `+`, `/`, `\`, `|`, `?`, `#`, `>`, or `<`
5. Character limitations: Data source name must be between 4 and 25 characters
   :::

#### Description

Specify brief description that underlines data source features.

#### Shared with Project

Decide whether you want your project team members to use the data source or not.

#### Data Source Type

Specify data source type. It can be:

- Git repository
- Confluence page
- Jira space
- X-ray test cases
- File (PPTX, DOCX, XLSX, PDF, CSV, and others as plain text)
- Google document
- SharePoint site

:::tip
The **Data Source Type** dropdown is sorted alphabetically and includes a scrollbar, making it easy to locate the required type even when many options are available.
:::

## Filtering Data Sources

As you work with CodeMie, the number of data sources will increase. To simplify navigation between data sources, use the **filters**. You can filter datasources by:

- **NAME**: Filter by data source name
- **TYPE**: Filter by data source type (Git, Git FAQ, Confluence, Jira, X-ray, File, Google Docs)
- **PROJECT**: Filter by project
- **CREATED BY**: Filter by creator
- **STATUS**: Filter by indexing status

![Data Source Filters](./images/datasource-filters.png)

## Data Source Visibility

Indexed repositories within the project space are visible to all members of the assigned project but not to the users assigned to other projects. The **Shared with Project** option determines whether this data source will be available to all project participants or will be private – visible only to the user who created it. By default, the data source will be available to all project participants.

:::warning Privacy Note
Private data sources are only visible to their creator. Ensure you share critical data sources with your team by enabling "Shared with Project".
:::

## Moving Data Sources Between Projects

You can move a data source from one project to another by changing its project assignment during editing:

1. Navigate to the **Data Sources** section.
2. Click the **Actions** button (⋮) next to the data source and select **Edit**.
3. Change the **Project** field to the desired target project.
4. Click **Save**.

The data source moves to the new project along with all its indexed content. The data source name must be unique within the target project.

:::warning Assistant Configuration
After moving a data source, any assistants in the original project that referenced it will lose access. You may need to update assistant configurations in the original project or move the related assistants to the same target project.
:::

:::warning Integrations
Integrations are not transferred between projects regardless of their level (project or user). If the data source relied on integrations (e.g., Git, Confluence, Jira connections), you will need to recreate them in the target project, or transfer them with the [Transfer Integrations](../../api/settings-transfer.md) API (platform Admin or Maintainer role required).
:::

:::info
You can only move a data source to a project you have access to.
:::

## Best Practices

### Data Source Naming

- Use descriptive, meaningful names
- Follow lowercase convention
- Use hyphens or underscores for word separation
- Keep names concise (4-25 characters)

### Data Source Organization

- Use consistent naming conventions across your project
- Add clear descriptions to help team members understand the purpose
- Regularly review and clean up unused data sources
- Use filters to organize and find data sources quickly

### Data Source Management

- Share data sources with the team when appropriate
- Keep data sources up-to-date with regular reindexing
- Monitor indexing status to ensure data is current
- Document data source purposes in descriptions

## Use Cases

Data sources enable various use cases:

- **Code Analysis**: Index Git repositories for code review and analysis
- **Documentation Search**: Index Confluence pages for quick documentation access
- **Issue Tracking**: Index Jira spaces for issue and project management
- **Test Management**: Index X-ray test cases for QA workflows and test coverage analysis
- **File Processing**: Index documents for content analysis and extraction
- **Knowledge Management**: Combine multiple data sources for comprehensive knowledge base

## Next Steps

After creating data sources, you can:

- [Index data sources](./indexing-data-sources.md) to make them available to assistants
- [Configure assistants](../../assistants/) to use specific data sources
- [Set up integrations](../../tools_integrations/integrations/index.md) for external services
- [Create workflows](../../workflows/) that leverage multiple data sources

:::tip
The quality of assistant responses directly correlates with the quality and comprehensiveness of indexed data sources. Ensure your data sources are well-organized and regularly updated for optimal results.
:::

Now you're ready to add and manage data sources in AI/Run CodeMie to enhance your assistant capabilities.
