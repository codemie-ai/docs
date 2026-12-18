---
id: favorites
title: Favorite Hosted Applications
sidebar_label: Favorites
sidebar_position: 7
description: Star hosted applications to find them quickly on the Favorites tab of the Applications page
pagination_prev: user-guide/applications/hosted-applications/hosted-applications
pagination_next: null
---

# Favorite Hosted Applications

Hosted applications can be starred as favorites. Starred applications from any tab are collected on the **Favorites** tab of the **Applications** page, so they can be opened without searching through **My apps**, **Project**, **Marketplace**, or **Shared with me**.

Favorites are personal. Starring an application does not change it, does not notify its creator, and is not visible to other users.

:::info Availability
Favorites for hosted applications are available when the Favorites feature and the Hosted Applications feature are both enabled for the deployment. With Hosted Applications disabled, the star and the **Hosted apps** section are not shown, while favorite assistants, skills, and workflows keep working. External accounts do not see favorites. If the star icon and the **Favorites** tab are missing, ask the CodeMie administrator. See [Hosted Applications](./index.md).
:::

## Add an Application to Favorites

1. Open **Applications** in the main menu.
2. Find the application on any hosted tab.
3. Select the **star** icon on the application card, or the star in the actions of the application details page.

The star is filled and the application is saved immediately. No confirmation is requested.

## Remove an Application from Favorites

1. Select the filled **star** icon on the card or on the details page.
2. In the **Remove from favorites** dialog, select **Remove**.

The dialog states that the application will be removed from the favorites and can be added back at any time. Removing a favorite does not delete the application.

## View Favorites

Select the **Favorites** tab on the **Applications** page. The tab is the last hosted tab, after **Shared with me**. The page is titled **Favorites** with the subtitle "Hosted applications you starred."

Applications are listed with the most recently updated first. Each card works as it does on the other tabs: select it to open the application, or use the card menu (**⋮**) for the actions allowed for the current user.

Favorite hosted applications are also listed on the **Favorites** page in the main menu, in the **Hosted apps** section, together with favorite assistants, skills, and workflows. The **Favorites** page is available when the administrator enables it (`features:favoritesPage`). See [Customer Feature Configuration](../../../admin/configuration/codemie/customer-feature-configuration.md). See [Favorites](../../assistants/favorites.md).

### Search and Filters

The filters narrow the favorites list and are kept in the page address, so a filtered view can be bookmarked or shared:

| Filter                  | Behavior                                                                         |
| ----------------------- | -------------------------------------------------------------------------------- |
| **Search**              | Finds favorites by name or description.                                          |
| **Project**             | Shows applications that belong to the selected projects.                         |
| **Created by**          | Lists the creators of favorites from all tabs, not only one tab.                 |
| **Categories**          | Shows applications in the selected categories.                                   |
| **Shared with project** | **All**, **Yes**, or **No**: whether the application is shared with its project. |

There is no **Status** filter on this tab.

### Empty and Error States

| Message                           | Meaning                                                           |
| --------------------------------- | ----------------------------------------------------------------- |
| **No favorites yet**              | No hosted application has been starred.                           |
| **No matching favorites**         | Favorites exist, but none matches the current search and filters. |
| **Couldn't load your favorites.** | The list failed to load. Select **Retry**.                        |

## Applications That Are Not Listed

The saved favorites keep the application identifiers, but the **Favorites** list shows only applications that the current user can still read. An application is hidden, and nothing indicates that it exists, when it:

- was deleted or purged;
- is no longer shared with the current user, or was made private;
- is suspended, and the current user does not manage it.

A suspended application is still listed for the people who manage it (the creator, the administrators of its project, and platform administrators). Its card shows the **Suspended** badge, as in the catalog.

Hidden favorites are not deleted. If access is restored, the application appears in the list again, and the star does not need to be set again.

:::note
When the favorites of the same account are edited in two browser tabs at once, the later change wins.
:::
