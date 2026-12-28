---
id: project-progress
title: Project Progress
sidebar_label: Project Progress
pagination_prev: user-guide/ai-katas/working-with-katas
pagination_next: user-guide/ai-katas/leaderboard
sidebar_position: 4
---

# Project Progress

Track how the members of a project progress through the Katas of that project.

:::note Access Required
**Project Progress** is available to platform administrators and to project administrators. Other users do not see it in the navigation, and opening the page directly redirects to **All Katas**.
:::

![Project Progress](./images/project-progress.png)

## Overview

Project Progress is a leaderboard-style list of the members of the permitted projects:

- Platform administrators see all projects.
- Project administrators see only the projects they administer.

Only Katas that are published and shared with a project are counted. Global Katas, drafts, archived Katas and Katas that are not shared with their project do not contribute to any count or row. Members without any progress are still listed.

## Accessing Project Progress

1. Navigate to **AI Katas**.
2. Click **Project Progress** in the **Categories** panel on the left. The entry is placed above **Global Leaderboard**.

## Filters

| Filter      | Description                                                                                                                                                                                           |
| ----------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Project** | Searchable multi-select. Empty by default, which means all permitted projects. Project administrators can select only projects they administer.                                                       |
| **User**    | Searchable multi-select with a **Me** checkbox, the same as on **All Katas**. Project administrators can select members of the projects they administer. Platform administrators can select any user. |

Changing a filter returns the list to page 1. When no selected user belongs to the permitted or selected projects, the list shows **No results found**.

## Summary Indicators

Four indicators are shown above the list, in this order:

| Indicator       | Meaning                                                                                   |
| --------------- | ----------------------------------------------------------------------------------------- |
| **Total**       | Sum of the **Total** values of all users matching the filters                             |
| **In Progress** | Sum of the **In Progress** values of all users matching the filters                       |
| **Completed**   | Sum of the **Completed** values of all users matching the filters                         |
| **Progress %**  | **Completed** divided by **Total**, rounded to a whole number (for example, 66.5% is 67%) |

The indicators cover all permitted projects, or only the selected projects when the **Project** filter is used. They do not change when moving between pages, and they are updated whenever a filter changes.

Because a Kata is counted once for every member who can see it, a Kata available to three members adds three to the **Total** indicator.

## The Members List

| Column          | Description                                                                                              |
| --------------- | -------------------------------------------------------------------------------------------------------- |
| **Rank**        | Position of the member among the permitted members                                                       |
| **User Name**   | Name of the member                                                                                       |
| **Completed**   | Number of project Katas the member completed                                                             |
| **In Progress** | Number of project Katas the member started and has not completed                                         |
| **Total**       | Number of project Katas available to the member in the selected or permitted projects, each counted once |
| **Progress**    | Percentage progress bar: **Completed** divided by **Total**, rounded to a whole number                   |

How the list is ordered and displayed:

- Members are ranked by **Completed** (highest first), then by **In Progress** (highest first). Members with equal values share a rank, and the next rank is skipped. For example, ranks read 1, 1, 3.
- Selecting users in the **User** filter shows only those rows, but each row keeps its rank from the unfiltered list.
- The progress bar is green at 100% when **Total** is greater than 0 and all Katas are completed. All other rows show a blue bar, including a blue 0% when **Total** is 0.
- The list is paginated.

When the permitted projects have no published, shared Katas, the page shows the **No project progress to show yet** message.

## Opening a Member's Katas

The **Completed**, **In Progress** and **Total** values in a row are links. Clicking one opens **All Katas** with these filters preset:

- **User**: the member of the row.
- **Project**: the projects counted in that row. When the member belongs to several counted projects, all of them are selected, limited to the permitted projects and to the **Project** filter of Project Progress.
- **Progress Status**: **All** for **Total**, **In Progress** for **In Progress**, **Completed** for **Completed**.

The number of Katas in the opened list equals the clicked value. The preset filters can be changed or cleared as usual. A value of 0 is also a link and leads to the empty state of **All Katas**. The summary indicators are not clickable.

## Related Pages

- [Manage Katas](./manage-katas-admin.md) - create project Katas and share them with a project
- [Global Leaderboard](./leaderboard.md) - ranking by global Katas
