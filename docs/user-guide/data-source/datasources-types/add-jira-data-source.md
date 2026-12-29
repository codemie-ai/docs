---
id: add-jira-data-source
title: Add and Index Jira Data Source
sidebar_label: Add and Index Jira Data Source
pagination_prev: user-guide/data-source/datasources-types/add-confluence-pages
pagination_next: user-guide/data-source/datasources-types/add-xray-data-source
---

# Add and Index Jira Data Source

Connect and index Jira projects as data sources.

Jira is a powerful project management and issue tracking data source in AI/Run CodeMie, enabling assistants to access project information, track issues, and manage tasks. This guide walks you through the process of adding and indexing Jira projects.

## Prerequisites

:::note Required Integration
This data source requires you to have at least one Jira integration added to AI/Run CodeMie. For more details, please refer to the [Integrations Overview](../../tools_integrations/integrations/index.md) guidelines.
:::

Before adding a Jira data source, ensure you have:

- Configured Jira integration with API token or personal access token
- Access to the Jira project you want to index
- Appropriate permissions to read Jira issues
- Knowledge of JQL (Jira Query Language) for filtering

:::danger JQL Required
Jira data sources require a valid JQL query. Test your JQL in Jira before adding the data source to avoid indexing errors.
:::

## Adding a Jira Data Source

To add Jira as a data source with AI/Run CodeMie platform, follow these detailed steps:

![Jira Data Source Form](./add-jira-data-source/jira-datasource-form.png)

### Step-by-Step Process

#### 1. Preparation

Before adding a new Jira data source, you need to generate integration with Jira on the Integration tab.

**How to create a Jira integration:**

- Navigate to the Integrations section
- Add a new Jira integration
- Provide your Jira URL and API token
- Save the integration for use in data sources

**Refer to the [Integrations Overview](../../tools_integrations/integrations/index.md) guidelines for detailed integration setup instructions.**

#### 2. Navigate to Data Sources

Navigate to the **Data Sources** section in AI/Run CodeMie.

#### 3. Create New Data Source

Click the **+ Create Datasource** button and add all required data according to recommendations.

#### 4. Select Source Type

- Select Project: Select the name of the project with which you want to associate that DataSource.
- Name: Alias for file for quick search in datasource list.
- Description: Description for this datasource
- Choose Datasource Type: **Jira** source type in the add new data source window.
- JQL Query: Add **JQL expressions** to filter the data you want to index. This field is required.
- Select integration for Jira: Choose integration.
- Include attachments: Index text extracted from issue attachments. Off by default.
- Include comments: Index issue comments. Off by default.

See [Including Comments and Attachments](#including-comments-and-attachments) for details.

**Common JQL Example:**

```
project = "projectKey" AND assignee = "John Doe"
```

:::tip JQL Quick Start

- Use `project = KEY` to index entire projects
- Add `AND status != Done` to exclude completed issues
- Use `AND created >= -30d` to index recent issues only
  :::

This example filters:

- Issues in the projectKey project
- Assigned to John Doe

:::tip JQL Resources
For more information on writing JQL expressions, refer to the [Atlassian JQL documentation](https://www.atlassian.com/software/jira/guides/jql/cheat-sheet#intro-to-jql).
:::

#### 5. Configure Reindex Schedule (Optional)

In the **Reindex Type** section, configure automatic reindexing:

- **Scheduler**: Choose your preferred reindexing schedule
  - **No schedule (manual only)** - Default, requires manual reindexing
  - **Every hour** - Recommended for active projects with frequent issue updates
  - **Daily at midnight** - For projects with regular daily activity
  - **Weekly on Sunday at midnight** - For less active projects
  - **Monthly on the 1st at midnight** - For archived or completed projects
  - **Custom cron expression** - Enter custom cron expression (e.g., `0 */4 * * *` for every 4 hours)

#### 6. Create Data Source

Click the **+ Create** button to create the Jira data source. Indexing will begin automatically based on your scheduler configuration.

## Including Comments and Attachments

The **Include attachments** and **Include comments** switches are independent and are available when creating and editing a Jira data source. Both are off by default, so issue comments and attachments are not indexed unless a switch is turned on.

- **Include comments**: each comment becomes its own searchable document. Comments restricted to a Jira group or project role, and internal Jira Service Management replies, are skipped.
- **Include attachments**: the extracted text of each attachment becomes its own document. Attachments larger than 20 MB, or with an unknown size, are skipped. An Office file that would unpack to more than 100 MB is skipped, and so is an attachment whose download Jira redirects away from the Jira URL of the integration. Supported file types are PDF, DOCX, XLSX, XLS, XLSB, PPTX, Outlook MSG, HTML, and images (JPG, PNG, GIF, BMP, WebP). Text in images is extracted with the chat model. Other file types are skipped.

Excluding comments and attachments keeps the index smaller and indexing faster. Including them makes their content searchable by assistants.

:::info Changing a switch triggers a full reindex
Changing either switch on an existing data source starts a full reindex automatically, even on a plain **Save**. Turning a switch off removes the already indexed comment or attachment documents. Turning it on adds them for all issues.

If the full reindex fails, including when a temporary error occurs while fetching comments or attachments, it is forced again on the next run, scheduled runs included, until one succeeds.
:::

:::note Additional fields
If **Comment** or **Attachment** is listed in the data source's additional fields, the matching switch also controls that field: when the switch is off, the field's content is not added to the issue document. Data sources created before the switches existed keep indexing the field as before, until the switch is changed. To stop indexing it on such a data source, remove the field from the additional fields.
:::

## Error Handling for Jira Data Sources

### Common Errors

#### Incorrect JQL Expression

**Symptom**: Error message appears at the top of the Add data source window

![Jira JQL Error](./add-jira-data-source/jira-jql-error.png)

**Cause**: The JQL expression syntax is invalid or references non-existent projects/fields

**Solutions:**

1. Verify JQL syntax is correct
2. Check that project keys are spelled correctly
3. Ensure field names exist in your Jira instance
4. Test JQL in Jira search before using in AI/Run CodeMie
5. Simplify complex expressions to identify the issue

**Example of common JQL mistakes:**

```
# ❌ Incorrect - Project key without quotes when containing spaces
project = My Project AND type = Bug

# ✅ Correct - Project key with quotes
project = "My Project" AND type = Bug

# ❌ Incorrect - Invalid field name
project = projectKey AND issueType = Bug

# ✅ Correct - Valid field name
project = projectKey AND type = Bug

# ❌ Incorrect - Wrong operator
project = projectKey AND status EQUALS "In Progress"

# ✅ Correct - Correct operator
project = projectKey AND status = "In Progress"
```

:::info Common JQL Operators

- `=` : equals
- `!=` : not equals
- `IN` : matches any value in a list
- `>`, `<`, `>=`, `<=` : comparison operators
- `~` : contains (text search)
  :::

#### Expired Authorization Token

**Cause**: The API token used in the Jira integration has expired or been revoked

**Solutions:**

1. Navigate to the Integrations section
2. Locate your Jira integration
3. Generate a new API token in Jira
4. Update the integration with the new token
5. Retry creating the data source

#### Connection Timeout

**Cause**: Cannot establish connection to Jira server

**Solutions:**

- Check network connectivity to Jira
- Verify Jira URL is correct in integration
- Ensure Jira server is accessible
- Review firewall settings
- Try again after a few minutes

#### Permission Denied

**Cause**: Insufficient access to Jira project or issues

**Solutions:**

- Verify integration has read access to the project
- Check Jira project permissions
- Ensure API token has appropriate scopes
- Request access from Jira project administrator

## Using Jira Data Source in Assistants

After successfully creating and indexing your Jira data source, you can connect it to any assistant to provide access to project and issue information.

### Adding Data Source to Assistant

1. Navigate to **Assistants** section
2. Click **+ Create Assistant** or edit an existing assistant
3. In the **Data Source Context** section, click the dropdown menu
4. Select your Jira data source from the list
5. Save the assistant configuration

Now your assistant can access and analyze issues from the indexed Jira project, enabling it to:

- Answer questions about project status and issues
- Summarize sprint progress and backlog items
- Identify blockers and dependencies
- Provide insights on issue distribution and priorities
- Help with project planning and tracking

Your Jira projects are now configured and ready to enhance your assistants with project and issue tracking knowledge.
