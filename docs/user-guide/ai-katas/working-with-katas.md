---
id: working-with-katas
title: Working with AI Katas
sidebar_label: Working with Katas
pagination_prev: user-guide/ai-katas/katas-overview
pagination_next: user-guide/ai-katas/project-progress
sidebar_position: 3
---

# Working with AI Katas

## Browsing the Catalog

![AI Katas Catalog](./images/katas-catalog.png)

Each Kata card displays title, difficulty level, duration, progress status, enrolled users count, and feedback.

## Filtering Katas

| Filter Type         | Options                                                           | Description                                                                                                   |
| ------------------- | ----------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------- |
| **Categories**      | All Katas / Project Progress / Global Leaderboard                 | Catalog and ranking views. **Project Progress** is shown to administrators only                               |
| **Level**           | All / Beginner / Intermediate / Advanced                          | Filter by difficulty                                                                                          |
| **Roles**           | Developer / AI Engineer / Product Manager / etc.                  | Filter by target professional role                                                                            |
| **Tags**            | Topic or technology tags                                          | Filter by topics (max 3 selections)                                                                           |
| **Progress Status** | All / Not Started / In Progress / Completed                       | Filter by learning progress of the viewer, or of the selected users                                           |
| **Project**         | Projects of the viewer (all projects for platform administrators) | Show only Katas of the selected projects                                                                      |
| **User**            | Users the viewer may select                                       | Show Katas assigned to the selected users                                                                     |
| **Shared**          | All / With Project / Not Shared                                   | Platform and project administrators only. Filter by sharing state of project Katas                            |
| **Status**          | Published / Draft / Archived                                      | Platform and project administrators only. Project administrators see only their own Drafts and Archived Katas |
| **Search**          | Keyword or topic                                                  | Find specific Katas by search term                                                                            |

:::tip
All filter preferences are automatically saved.
:::

![Project, User, and Shared filters on All Katas](./images/katas-filters-project-user.png)

### Project Katas

A Kata can belong to one project. Project Katas are published by platform and project administrators (see [Manage Katas](./manage-katas-admin.md)) and are visible as follows:

- A published Kata that is **shared** with its project appears in the catalog for the members and administrators of that project.
- A Kata that is not shared, or has no project, is visible only to its creator and platform administrators.
- Users outside the project cannot find the Kata. Opening its direct link returns the same not-found result as for a Kata that does not exist, and the Kata cannot be started.

### Project filter

The **Project** filter is a searchable multi-select. Regular users and project administrators can select the projects they belong to. Platform administrators can select any project. When projects are selected, only Katas of those projects are shown.

### Shared filter

The **Shared** radio filter is available to platform and project administrators:

| Option           | Shows                                                                           |
| ---------------- | ------------------------------------------------------------------------------- |
| **All**          | All Katas (default)                                                             |
| **With Project** | Project Katas that are shared with their project                                |
| **Not Shared**   | Project Katas that are not shared, including private Katas that have no project |

Global Katas appear only under **All**.

### User filter

The **User** filter is a searchable multi-select panel: **Search users** finds users by name or email, each user has a checkbox, and the selected names are shown comma-separated. The **Me** checkbox adds or removes the current user.

- Platform administrators can select any user. Project administrators can select members of the projects they administer. Other users can select themselves and the members of their projects.
- A Kata is assigned to a user when it is a global Kata, or when it is shared with a project the user belongs to.
- The list shows Katas assigned to at least one selected user, within the Katas the viewer has access to.
- With users selected, **Progress Status** matches a Kata when at least one selected user has that status. Without selected users, **Progress Status** reflects the viewer's own progress.

To see the Katas started or completed by the current user, select **Me** and set **Progress Status** to **In Progress** or **Completed**.

## Viewing Modes

You can work with Katas in three different modes:

### 1. Details Mode (Default)

![Details Mode](./images/kata-details-mode.png)

View Kata information and scroll through all steps in a standard details view.

### 2. Step-by-Step Mode

![Step by Step Mode](./images/kata-step-by-step-mode.png)

Complete one step at a time with progress indicators and Previous/Next navigation. Click **Step-by-Step** button to enable this mode.

### 3. Minimized Mode

![Minimized Mode](./images/kata-minimized-mode-1.png)

![Minimized Mode with Navigation](./images/kata-minimized-mode-2.png)

Collapse the Kata into a small floating window with navigation controls. This allows you to view Kata instructions and complete tasks simultaneously in other platform sections.

## Progress Tracking

- Progress automatically saved in real-time
- Status: Not Started / In Progress / Completed
- Persists across browser sessions

## Completing a Kata

1. Work through all steps
2. Click **Complete Kata** button
3. Provide feedback (optional)

## Providing Feedback

Rate Katas with like/dislike to help improve content quality. Your vote is anonymous and can be changed anytime.
