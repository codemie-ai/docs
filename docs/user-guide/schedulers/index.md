---
id: schedulers
title: Schedulers
sidebar_label: Schedulers
sidebar_position: 1
pagination_prev: null
pagination_next: user-guide/schedulers/create-scheduler
---

# Schedulers

Schedulers automate the execution of CodeMie resources — **Assistants**, **Workflows**, and **Data Sources** — on a recurring cron-based schedule. Instead of triggering resources manually, a scheduler fires them automatically at configured intervals, maintaining a full history of every run.

:::info
Schedulers run only when the Trigger Engine is enabled on the CodeMie API (`TRIGGER_ENGINE_ENABLED=true`). If your schedulers never run, contact your administrator. See [Trigger Engine configuration](../../admin/configuration/codemie/api-configuration#trigger-engine).
:::

## Schedulers List

The **Schedulers** section is accessible from the left navigation. It displays all schedulers associated with the current account, showing at a glance when each last ran, what its result was, and when it is scheduled to run next.

![Schedulers list](./images/schedulers-list.png)

Each row in the table shows:

| Column              | Description                                                               |
| ------------------- | ------------------------------------------------------------------------- |
| **Name**            | The scheduler alias (auto-generated or user-defined)                      |
| **Resource**        | The type of resource being triggered (Assistant, Workflow, or Datasource) |
| **Scope**           | **User** or **Project**                                                   |
| **Project**         | The project the scheduler belongs to                                      |
| **Schedule**        | A human-readable description of the cron schedule                         |
| **Last run**        | Timestamp of the most recent execution                                    |
| **Last Run Status** | Outcome of the last run (Completed or Failed)                             |
| **Next run**        | Timestamp of the next scheduled execution                                 |
| **Status**          | Whether the scheduler is currently Enabled or Disabled                    |

## Scheduler Scope

The list combines User and Project schedulers. Each row shows its **Scope**, and the **Scope** filter narrows the list to one scope. See [Unified Schedulers List](./unified-schedulers-list.md).

## Filtering

The left panel provides filters to narrow the list:

- **Scope** — All, User, or Project (shown only to users who can see both scopes)
- **Resource Type** — All, Workflow, Assistant, or Datasource
- **Project** — Filter by project
- **Resource** — Filter by a specific resource
- **Status** — Enabled or Disabled
- **Last Run Status** — filter by Completed or Failed outcomes

A search field at the top of the filter panel supports searching by scheduler name.

## Scheduler Actions

Each scheduler row has a **⋮** actions menu with the following options:

![Scheduler actions menu](./images/schedulers-actions-menu.png)

| Action               | Description                                        |
| -------------------- | -------------------------------------------------- |
| **Enable / Disable** | Toggle the scheduler on or off without deleting it |
| **View details**     | Open the scheduler's run history page              |
| **Edit**             | Modify the scheduler configuration                 |
| **Delete**           | Permanently remove the scheduler                   |

Disabling a scheduler stops future runs without losing the configuration or run history.
