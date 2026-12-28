---
id: manage-katas-admin
title: Manage Katas
sidebar_label: Manage Katas
pagination_prev: user-guide/ai-katas/leaderboard
pagination_next: null
sidebar_position: 6
---

# Manage Katas

Create, edit, publish, clone, and archive AI Katas.

:::warning Access Required
Creating and managing Katas requires one of these roles:

- **Platform administrators** ([isAdmin](/user-guide/getting-started/glossary.md#jwt-attributes) role) create global and project Katas, and edit, publish, archive, and delete any Kata.
- **Project administrators** create Katas for the projects they administer and manage only the Katas they created. They cannot make a Kata platform-wide and cannot delete Katas.

Other users do not see **+ Create Kata**. Opening the create page directly shows the access-denied message and returns to **All Katas**.
:::

## Creating a Kata

1. Navigate to **AI Katas**
2. Click **+ Create Kata**
3. Fill in the creation form, including the placement fields described in [Scope, Project, and Sharing](#scope-project-and-sharing)

![Create Kata Form](./images/create-kata-form.png)

### Required Fields

| Field                     | Description                                        |
| ------------------------- | -------------------------------------------------- |
| **Title** \*              | Clear, descriptive name (50-70 characters)         |
| **Description** \*        | Detailed learning objectives and outcomes          |
| **Level** \*              | Beginner / Intermediate / Advanced                 |
| **Duration (minutes)** \* | Estimated completion time                          |
| **Steps (Markdown)** \*   | Step-by-step instructions with markdown formatting |

### Optional Fields

| Field            | Description                                        |
| ---------------- | -------------------------------------------------- |
| **Tags**         | Up to 3 topic tags (e.g., `getting-started`)       |
| **Target Roles** | Up to 3 professional roles (e.g., `developer`)     |
| **Image URL**    | HTTPS URL to Kata card image (400x300 - 800x600px) |
| **Links**        | Reference materials and documentation              |
| **References**   | Additional reading materials                       |

### Writing Effective Steps

Use markdown editor features:

- **Headers**: Organize content with `##` and `###`
- **Lists**: Numbered or bulleted lists
- **Code Blocks**: Syntax highlighting for code examples
- **Images**: Embed screenshots using markdown
- **Links**: Reference external resources

**Example Structure:**

```markdown
### Instructions

1. **Open an existing assistant** in your workspace that you'd like to improve:
   - Navigate to your assistants list
   - Choose an assistant that hasn't been performing as expected or has poor prompt
   - Or create a new assistant if you want to start fresh

2. **Access the edit page**:
   - Go on the assistant's edit page
   - Locate the **System Instructions** section (this is your assistant's prompt)

3. **Launch Refine with AI**:
   - Find the **"Refine with AI"** action button above the System Instructions section
   - Click it to open the refinement dialog
```

## Scope, Project, and Sharing

Every Kata is either global (visible to all users) or belongs to a single project. Placement is set on the create and edit pages.

| Field                  | Description                                                                                                                                       |
| ---------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Scope**              | Platform administrators only. **All** makes the Kata global; **Project** places it in a project. Shown above all other fields, **All** by default |
| **Project**            | Single-select, clearable. Project administrators can choose only projects they administer. Platform administrators can choose any project         |
| **Share with project** | Makes the published Kata visible to the members of the selected project. On by default whenever a project is selected                             |

![Create Kata form as a project administrator](./images/kata-create-project-admin.png)

### Defaults and behavior

- **Project administrators**: **Project** is initially set to the first of the administered projects and **Share with project** is on. The Kata is always a project Kata.
- **Platform administrators**: with **Scope** set to **All**, the **Project** and **Share with project** fields are hidden and the Kata is visible to everybody. Switching **Scope** to **Project** preselects the first project of the list and turns **Share with project** on, the same as for project administrators, and the **Project** list offers all projects. Switching back to **All** clears the project and turns sharing off.
- **Clearing Project**: sharing is turned off, the toggle is disabled, and the saved Kata is visible only to its creator and platform administrators.
- **Share with project off**: a published Kata is visible only to its creator and platform administrators, even when a project is selected.

![Create Kata form with the Scope switch set to Project](./images/kata-create-scope-switch.png)

| Setting                       | Who can see the published Kata                                                  |
| ----------------------------- | ------------------------------------------------------------------------------- |
| Scope **All**                 | Everybody                                                                       |
| Project selected, sharing on  | Members and administrators of the project, the creator, platform administrators |
| Project selected, sharing off | The creator and platform administrators                                         |
| No project                    | The creator and platform administrators                                         |

A Kata belongs to at most one project. Existing progress is kept when a Kata is moved between scopes or projects, and the [Global Leaderboard](./leaderboard.md) and [Project Progress](./project-progress.md) counts reflect the new placement immediately.

## Publishing and Status

### Save as Draft

- Save without publishing
- Visible only to the creator and platform administrators
- Use for review and refinement

### Publish

- Make the Kata available to its audience: all users for a global Kata, or the project members for a shared project Kata
- Requires all required fields to be completed
- Kata appears in the catalog for that audience

### Cancel

- Discard changes and exit
- Unsaved changes will be lost

## Editing Katas

1. Open the Kata details page
2. Click the **Edit** button
3. Modify fields
4. Save as draft or publish changes

Platform administrators can edit every Kata that is not archived. Project administrators are offered **Edit** only on Katas they created; opening the edit URL of another creator's Kata is denied and returns to **All Katas**.

The edit page contains **Project** and **Share with project**, and **Scope** for platform administrators. An existing Kata is assigned to a project, moved between projects, or removed from a project only on its edit page. Project administrators can choose only projects they administer.

:::tip
Test all steps yourself before publishing to ensure instructions work correctly.
:::

## Actions by Role

| Action                  | Platform administrator   | Project administrator          |
| ----------------------- | ------------------------ | ------------------------------ |
| Create                  | Global and project Katas | Katas of administered projects |
| Edit                    | Any non-archived Kata    | Own Katas                      |
| Publish / Move to Draft | Any Kata                 | Own Katas                      |
| Archive                 | Any Kata                 | Own Katas                      |
| Clone                   | Yes                      | Yes                            |
| Delete                  | Yes                      | No                             |

## Cloning Katas

1. Open the Kata to copy
2. Click **Clone**
3. Modify title, description, and steps
4. Choose the placement of the clone and save as draft or publish

A clone gets its own placement and does not inherit the project or sharing of the source Kata. A Kata belongs to one project; to offer the same content in several projects, clone it once per project and assign each clone to its project.

Use cloning to create variations or customize content for different audiences.

## Archiving Katas

:::note
Katas cannot be permanently deleted - they can only be archived. Archived Katas can be cloned at any time to create new versions.
:::

To archive a Kata:

1. Open the Kata details page
2. Click **Archive**
3. Confirm the action

Archived Katas are removed from the catalog but remain accessible to administrators and to their creator. Archived Katas can be cloned to restore or modify content.

## Best Practices

- **Test Before Publishing**: Complete each Kata yourself
- **Clear Instructions**: Write for your target audience's skill level
- **Update Regularly**: Keep content current with platform changes
- **Monitor Feedback**: Review likes/dislikes and improve low-rated Katas
- **Consistent Style**: Maintain uniform formatting across Katas
