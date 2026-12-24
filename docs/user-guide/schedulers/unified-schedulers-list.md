---
id: unified-schedulers-list
title: Unified Schedulers List
sidebar_label: Unified Schedulers List
sidebar_position: 2
pagination_prev: user-guide/schedulers/schedulers
pagination_next: null
---

# Unified Schedulers List

The **Schedulers** page shows one combined list of all schedulers the current user can see. There are no separate **User** and **Project** views or switches. Every row carries a **Scope** value, and a **Scope** filter narrows the list to a single scope.

## Scheduler Scopes

| Scope       | Description                                                                        |
| ----------- | ---------------------------------------------------------------------------------- |
| **User**    | A scheduler created by a user for personal use. Only the owner can see it          |
| **Project** | A scheduler that belongs to a project. It is visible to users permitted to view it |

## The Schedulers List

In the main menu, click **Schedulers**. The list contains the following columns:

| Column              | Description                                                               |
| ------------------- | ------------------------------------------------------------------------- |
| **Name**            | The scheduler alias                                                       |
| **Resource**        | The type of resource being triggered (Assistant, Workflow, or Datasource) |
| **Project**         | The project the scheduler belongs to                                      |
| **Scope**           | **User** or **Project**                                                   |
| **Schedule**        | A human-readable description of the cron schedule                         |
| **Last run**        | Timestamp of the most recent execution                                    |
| **Last Run Status** | Outcome of the last run (Completed or Failed)                             |
| **Next run**        | Timestamp of the next scheduled execution                                 |
| **Status**          | Whether the scheduler is currently Enabled or Disabled                    |

## Visibility

The list and its filters never reveal schedulers that the current user is not permitted to view:

- **Users who can see both scopes** (for example, project admins and platform admins) see User and Project schedulers together. A **Scope** filter with the options **All** (default), **User**, and **Project** narrows the list to one scope.
- **Users who can see only their own schedulers** see User schedulers only. The **Scope** filter is not displayed.

## Filtering by Scope

1. Open the **Schedulers** page.
2. In the filter panel, select **All**, **User**, or **Project** in the **Scope** filter.

The **Scope** filter combines with the other filters (**Resource Type**, **Project**, **Resource**, **Status**, **Last Run Status**) and with the name search. **Clear all** resets the search and all filters.

## Creating and Editing Schedulers

Creating and editing a scheduler works the same way for both scopes, and permissions are unchanged. See [Creating a Scheduler](./create-scheduler.md).

After **Cancel** or **Save** in the create or edit form, the list opens with the same scope view that was selected before. The scope view does not switch to another scope.

:::note
Schedulers run only when the Trigger Engine is enabled on the CodeMie API. See the [Schedulers overview](./index.md) for details.
:::
