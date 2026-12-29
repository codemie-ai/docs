---
id: skill-version-history
title: Skill Version History
sidebar_label: Version History
sidebar_position: 5
pagination_prev: user-guide/skills/skills-index
pagination_next: null
description: Browse, compare, and restore earlier versions of a skill
---

# Skill Version History

AI/Run CodeMie records changes to a skill as numbered versions. Earlier versions can be reviewed, compared and restored, so an unwanted change can be undone without rewriting the skill from memory.

## What a Version Contains

A version holds the following parts of a skill:

- Name
- Description
- Instructions
- Categories
- Toolkits
- MCP servers
- Bundled files
- Built-in subagents

Project and visibility are **not** part of a version.

A new or imported skill starts at version 1. A skill that existed before version history was introduced also has a version 1, attributed to its creator. A new version is recorded when a save changes any of the parts listed above. Publishing records a version only if it changes the categories.

No version is recorded when nothing changes, when only the visibility changes, or when a skill is removed from the Marketplace. A visibility change still updates the last-changed time, so that time can be newer than the latest version.

## Version Number and Last-Changed Time

Everyone who can see a skill can see its current version number and last-changed time:

- On the skill card
- In the **Version** property on the skill details page
- In the skill selector in chat

![Skill details page with the version number and last-changed time](./images/skill-details-version.png)

Assistants and chats always use the current version of a skill. A skill cannot be pinned to an earlier version.

## Who Can Open Earlier Versions

Only users who can edit a skill can open its history, compare versions and restore one. Users with read-only access see the current version number and last-changed time only.

:::warning Removed content stays in the history
Deleting text or a file from a skill does not remove it from earlier versions. Anyone who can edit the skill can still read it there. MCP server credentials are masked in every version.
:::

## Open Version History

1. Navigate to **Skills** → **Project Skills**.
2. Click the **three dots menu** (⋮) next to the skill and select **Edit**.
3. Click **History** at the top of the edit page.

   ![Edit Skill page with the History button](./images/skill-history-button.png)

The **Version history** window opens. Each entry in the version selector shows the version number, date and time, author and change note. The current version is marked **(current)**. For a long history, click **Load older versions** to list more entries.

The change note is set automatically:

| Change note               | Recorded when                                   |
| ------------------------- | ----------------------------------------------- |
| `Initial version`         | A skill is created or imported                  |
| `Configuration updated`   | A change to a skill is saved                    |
| `Restored from version N` | Content restored from version N is saved        |
| `Platform update`         | A platform update changes a preconfigured skill |

## Compare Versions

1. In **Select a version**, choose the version to review.
2. In **Compare with**, choose the version to compare it against. The current version is selected by default.

The version chosen in **Compare with** is on the left, and the version chosen in **Select a version** is on the right. Only the parts that differ are shown. Text is displayed side by side. Lists, such as toolkits or bundled files, mark removed items with `-` and added items with `+`.

![Version history window comparing two versions, with the version list open](./images/skill-version-compare.png)

## Restore a Version

Restoring loads an earlier version into the editor. Nothing changes for assistants or other users until the skill is saved.

1. In **Select a version**, choose a version other than the current one.
2. Click **Restore**.
3. Confirm in the **Restore this version?** dialog.

   ![Restore this version confirmation dialog](./images/skill-restore-confirmation.png)

4. Review the content in the editor.
5. Click **Save**.

Saving records the restored content as a new version at the top of the history. Earlier versions stay unchanged. Project and visibility stay as they are now.

:::warning Unsaved Changes
Restoring replaces the content in the editor, and unsaved changes are lost.
:::

**Restore** is unavailable while bundled files are still loading.

### Restoring a Published Skill

For a public skill, the history window shows how many assistants have the skill attached. Saving a restored version reaches all of them immediately, without a separate publishing step.

A Marketplace skill must keep at least one category. If the restored version has none, the save is refused. Add a category and save again.

### Unavailable Toolkits and MCP Servers

A restored version can name a toolkit or MCP server that is no longer available. The editor then shows the notice **The restored version is not saved yet and needs setup**, which lists each affected item and the reason.

The notice does not block saving. An unavailable MCP server is restored in a disabled state. Review the listed items to make sure the skill still works as intended.

## When a Save Is Refused

If the skill changes after the edit page is opened, for example because another user saves it, the next save is refused. The message **Save refused: the skill has a newer version** shows the newer version's number, date, author and change note. The edits remain in the editor.

![Edit Skill page showing the refused save message](./images/skill-save-refused.png)

To continue:

1. Click **History** and review the newer version.
2. Click **Keep my edits on the newer version**.
3. Click **Save**.

:::warning
Saving after this step replaces the content of the newer version with the content in the editor. The newer version remains in the history and can be restored.
:::

## Preconfigured Platform Skills

A platform update that changes a preconfigured skill appears in its history as a version with the note `Platform update`, and the replaced content can be restored.

Restored or edited content is kept across platform restarts while the skill template shipped with the platform stays the same. When an update ships a changed template, the template is applied again and recorded as a new version.

## Deleted Skills

Deleting a skill also deletes its version history. Versions of a deleted skill cannot be restored.

## Related Documentation

- [Manage Skills](./manage-skills.md) — Edit, export, and delete skills
- [Skills Marketplace](./marketplace-skills.md) — Publish and update public skills
- [Assistant Version History](../assistants/assistant-version-history.md) — Version history for system instructions
