---
id: analytics-overview
title: Analytics Dashboard
sidebar_label: Analytics
sidebar_position: 8
pagination_prev: user-guide/index
pagination_next: null
---

# Analytics Dashboard

The Analytics Dashboard provides comprehensive monitoring and management of LLM usage, costs, and activity metrics across the CodeMie platform. Access real-time insights into token consumption, spending patterns, and system utilization with flexible filtering and dual visualization modes.

The Analytics Dashboard is available to every authenticated user; it is not gated behind an
Enterprise package. On deployments running without Elasticsearch (for example,
[CodeMie Standalone](../standalone/index.md)), the dashboard loads normally and shows an empty
state instead of an error.

## Personal Spending Widget

The Personal Spending widget gives you a real-time view of your LLM budget consumption
without leaving the platform. It is located at the top of the **Settings → Profile** page.

![Personal Spending widget](./images/personal-spending-widget.png)

The widget displays:

| Field                 | Description                                                     |
| --------------------- | --------------------------------------------------------------- |
| **Current Spending**  | Your total LLM spend to date in the current budget period (USD) |
| **Budget Reset Date** | The exact date and time when your budget counter resets         |
| **Time Until Reset**  | Days, hours, and minutes remaining until the next budget reset  |

A circular progress chart visualizes how much of your total budget has been consumed.
The chart fills as spending increases toward the configured limit.

:::tip
If the widget shows no data, your administrator has not configured a budget limit for your
account via LiteLLM. Contact your administrator to set up budget tracking.
:::

:::info Platform Admins and Auditors: viewing another user's spending
Platform Admins and Auditors can view the budget spending for any individual user directly from the
[Users Management](../project-user-management/users.md#budget-spending) page. Open the
User Details panel for the target user to see their spending across all budget categories.
:::

### Accessing the Widget

1. Click your **profile icon** or **Settings** in the bottom-left navigation.
2. Select **Profile** from the settings menu.
3. The **Your personal spending** section appears at the top of the page.

## Accessing the Analytics Dashboard

To access the Analytics Dashboard:

1. Click on the **Analytics** icon in the left sidebar navigation.

![Analytics Dashboard Overview](./images/analytics-dashboard-overview.png)

The dashboard opens on the **Insights** tab, which shows platform and CLI analytics on one page:

- **Summary Metrics** — key cost and usage figures: total money spent, platform LLM cost,
  ELI cost, re-ranking cost, token counts (input, cached input, output, re-ranking), unique
  active users, unique assistants invoked, and unique workflows invoked. When CLI analytics is
  enabled, a **CLI** group shows the CLI usage overview next to the overall figures.
- **Spending Over Time**, **Money Spent Breakdown** and **LLM Usage** — where the money goes, by
  source, project, user and model. See [Spend Inventory](./spend-inventory.md).
- **Users** — **Platform Users** and **CLI Users**, with a switch between them.
- **Platform Activity** — top assistants and workflows, assistant chats, workflow executions,
  and marketplace publications.
- **CLI Usage** — usage by coding agent (with user enrichment enabled, also primary skill and top
  countries by cost), and CLI spend by classification and top spenders for users or projects.

Each section appears only when the feature behind it is enabled for the instance, and loads when
you scroll to it.

:::tip
To view your personal spending against your budget limit, go to
[**Settings → Profile**](#personal-spending-widget).
A shortcut link is also available at the top of the Analytics Dashboard.
:::

## Access Permissions and Data Visibility

The Analytics Dashboard data visibility depends on your user role:

### Regular Users

Regular users without admin privileges:

- View only **personal statistics** (your own usage and costs)
- Access data related to your individual activity
- Monitor your own assistants, workflows, and tool usage

### Platform Admin

Platform Admins (`is_admin = true`) have full access to analytics data across the entire CodeMie platform:

- View statistics for **all projects** in the organization
- View statistics for **all users** using CodeMie
- Access complete platform-wide usage and cost metrics
- Monitor all assistants, workflows, tools, and integrations

### Project Admin

Project Admins have limited access to analytics data scoped to their managed projects:

- View statistics only for **projects where you are a Project Admin**
- View data for **all users** within your managed projects
- Monitor usage and costs specific to your projects
- Access project-level metrics for assistants and workflows

### Auditor

Users with the Auditor flag have the same analytics visibility as Platform Admins:

- Access all dashboard tabs: **Insights**, **AI/Run Adoption**, and **Leaderboard**
- View statistics for **all projects** in the organization
- View statistics for **all users** using CodeMie
- Access the full **Summary Metrics** panel
- Use the **User filter** to search and filter data across all platform users

:::info
To view analytics for projects or other users, Platform Admin, Project Admin, or Auditor
access is required. Contact an administrator to obtain broader access to analytics data.
:::

## Global Filtering System

The Analytics Dashboard features a powerful filtering system that allows you to narrow down data across all dashboard sections simultaneously.

### Available Filters

**Time Period Filter**

- **Presets**: Quick selection options
  - Last Hour
  - Last N Hours (customizable)
  - Last N Days (customizable)
  - Last Month
- **Custom Range**: Select specific start and end dates with time
  - Start Date: Choose date and time
  - End Date: Choose date and time

**User Filter**

- Multi-select dropdown with autocomplete
- Filter by specific users or select "Me" to view your own activity
- Combine multiple users for comparison

**Project Filter**

- Multi-select dropdown with autocomplete
- Filter analytics by specific projects
- View project-specific usage and costs

### Filter Behavior

- **Combined Filtering**: All active filters work together to refine data
- **Persistent Selections**: Filter choices remain active as you navigate between dashboard sections
- **Clear All**: Reset all filters with a single action using the "Clear all" button

## Routing Analytics

When enabled, the **Routing Analytics** section shows routing costs, estimated savings,
router distribution, activity by tier, and the paths from routers to served models.
See [Routing Analytics](./routing-analytics.md) for an explanation of the dashboard.

## Context Compression

When Headroom context compression is enabled for the instance, the **Insights** tab shows the
**Context Compression** section with original, compacted and saved tokens and savings over time. See [Context Compression (Headroom)](../assistants/context-compression.md#in-analytics).

## Spend Inventory

The **Insights** tab is the Spend Inventory: total AI spend across assistants, workflows, data
source indexing, and CLI, broken down by source, project, user, and model. See
[Spend Inventory](./spend-inventory.md) for a walkthrough of each section.

## AI Attribution

The **AI Attribution** tab breaks down AI coding sessions by user, repository, model, and tool:
what each session cost, how efficiently it used context, and whether it changed any code.
See [AI Attribution](./ai-attribution.md) for a walkthrough of each screen.

## AI Champions Leaderboard

The Analytics Dashboard includes an **AI Champions Leaderboard** tab that ranks users by
their overall AI platform engagement score. Scores are calculated across six dimensions —
from daily platform usage to CLI-based agentic engineering — and users are grouped into
tiers from Newcomer to Pioneer.

Platform admins and Auditors can browse the full ranked leaderboard with filters and drill into
individual user profiles. Regular users can view their own score and tier.

See [AI Champions Leaderboard](./ai-champions-leaderboard.md) for the full overview.
