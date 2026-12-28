---
id: share
title: Share a Hosted Application
sidebar_label: Share
sidebar_position: 4
description: Share a hosted application with a project, named colleagues, a link, or the whole organization in AI/Run CodeMie
pagination_prev: user-guide/applications/hosted-applications/hosted-applications
pagination_next: null
---

# Share a Hosted Application

New applications are private: only their managers can open them. Managers choose who else can open the **active version**. This page describes the four ways to share and how to remove access.

People with access can open the application, but cannot edit it, share it further, or see other versions. Managers can also allow named people to download the original upload of the live version; see [Download Access](#download-access). Only internal, signed-in users of the organization can open a hosted application. CodeMie does not notify people about shares, so send them the link.

## Ways to Share

| Way         | Who can open                                       | Where they find it                           |
| ----------- | -------------------------------------------------- | -------------------------------------------- |
| Project     | All members of the application's project           | **Project** tab                              |
| People      | Colleagues added by name                           | **Shared with me** tab                       |
| Link        | Every signed-in colleague who opens the share link | **Shared with me** tab, after the first open |
| Marketplace | Everyone in the organization                       | **Marketplace** tab                          |

The ways can be combined.

### Project

Turn on **Shared with project** when creating the application, or later with **Edit**. Members of the application's project then see it on the **Project** tab.

### People

1. Open the application and select **Share**, or select **Share** in the card menu (**⋮**).
2. In the search field, type at least two characters of a colleague's name or email, and select the person. People who already have access are not listed.
3. Add more people if necessary, and select **Save**.

![Share dialog with a search field, share link controls, and the people with access](./images/share-dialog-new.png)

The **People With Access** list shows everyone who has access by name or by link. People who joined through the share link have a **via link** tag.

### Download Access

Download access lets a named person download the original upload of the live version, to change the files and build on them. It is granted per person and is separate from opening the application. Managers who can share the application grant, change, and stop download access in the CodeMie UI.

1. Open the **Share** dialog and open the **Access** list of a person in **People With Access**.
2. Select **View and download**. The **Allow download?** dialog states that the person receives the full original upload of the live version and of every future live version, including files that the live site does not serve.
3. Select **Allow download**. Select **Cancel** to keep the access unchanged.

![Allow download confirmation in the Share dialog, before download access is granted to a person](./images/granting-download-access-to-user.png)

Other points:

- Only people added by name can receive download access. People who joined through the share link have no **Access** list; add them by name to grant download.
- The grant follows the live version. When a new version becomes live, the person downloads it without a new grant.
- A person with download access can download the live version only, from the **Download live version** item in the menu (**⋮**), or with `codemie sdk hosted-apps download <app-id>`. Other versions remain available to managers only.
- To stop download, open the **Access** list of the person and select **View only**. The change applies at once and needs no confirmation. The person keeps view access.
- Changes to download access are recorded in the platform activity log, with the person who made them and the time.

### Share Link

Select **Copy share link** in the **Share** dialog. The first copy creates the link and copies it to the clipboard. Send the link to colleagues. A signed-in colleague who opens it gets lasting access, appears in **People With Access** with a **via link** tag, and finds the application on the **Shared with me** tab.

The link has no expiry date. To stop it, select **Revoke link** and confirm in the **Revoke the share link?** dialog:

- people who joined through the link lose access;
- people added by name keep access;
- the next **Copy share link** creates a new link.

:::note
The **Application link** on the details page is a different link. It is the permanent address of the application. Copying it does not give anybody access.
:::

### Marketplace

Select **Publish to Marketplace** in the card or details menu, and confirm with **Publish**. Everyone in the organization can then find the application on the **Marketplace** tab. There is no review step, so check the application before publishing it.

To stop it, select **Remove from Marketplace** and confirm with **Remove**. Project members, people added by name, and people who joined through the link keep their access.

An application can be in the Marketplace before it has an active version. Its card then shows **No active version yet**, and nobody can open it.

## Remove Access

| To remove                           | Do this                                                        |
| ----------------------------------- | -------------------------------------------------------------- |
| One person                          | In the **Share** dialog, select **Remove** next to the person. |
| Download access of one person       | In the **Access** list of the person, select **View only**.    |
| Everybody who joined through a link | Select **Revoke link**.                                        |
| Project members                     | Turn off **Shared with project** with **Edit**.                |
| The organization                    | Select **Remove from Marketplace**.                            |

A person removed while the share link is still active can come back through the link. Revoke the link to stop this.

Access changes apply at once. An application that is already open stops loading new content for a person who lost access.

While an application is suspended, managers can remove access and stop download, but cannot add access or allow download. People with download access cannot download the application. See [Suspension](./manage.md#suspension).
