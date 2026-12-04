---
id: favorites
title: Favorites
sidebar_label: Favorites
sidebar_position: 13
description: Save frequently used assistants, skills, workflows, and hosted applications as favorites for quick access.
pagination_prev: null
pagination_next: null
---

# Favorites

Mark assistants, skills, workflows, and hosted applications as favorites to quickly access them without searching through the full list.

## Mark an Item as a Favorite

You can favorite items from the following tabs:

- **Assistants** — **Project Assistants** or **Marketplace** tabs
- **Skills** — **Project Skills** or **Marketplace** tabs
- **Workflows** — **My Workflows** or **All Workflows** tabs
- **Applications** — any hosted application tab (**My apps**, **Project**, **Marketplace**, or **Shared with me**)

Each card has a **star icon** in the top-right corner. Click it to mark the item as a favorite:

![Favorite button on an assistant card](./images/favorite-button-on-card.png)

The star icon fills in to confirm the item is saved. Click it again to remove the item from favorites.

:::tip
Favorites are personal — only you see your favorite items.
:::

## View Favorites Within a Section

Each section (**Assistants**, **Skills**, **Workflows**, and hosted **Applications**) has a **Favorites** tab in the left panel (for workflows: **My Workflows**, **All Workflows**, **Marketplace**, **Templates**, **Favorites**). Selecting it shows only the favorite items of that section:

![Favorites tab in the Assistants section](./images/favorites-tab.png)

You can combine the Favorites tab with other filters (Project, Categories, Created By) to narrow results further:

![Favorites tab with a filter applied in the Skills section](./images/favorites-tab-filtered.png)

## Favorites Page

The **Favorites** page in the navigation sidebar collects all your favorite assistants, skills, workflows, and hosted applications in one place:

![Favorites page showing all favorite items](./images/favorites-sidebar-page.png)

:::info
The Favorites page is available when enabled by your administrator.
:::

### Filter by Type

Use the type tabs in the left panel to view a specific category:

| Tab             | Shows                             |
| --------------- | --------------------------------- |
| **All**         | All favorite items                |
| **Assistants**  | Only favorite assistants          |
| **Skills**      | Only favorite skills              |
| **Workflows**   | Only favorite workflows           |
| **Hosted apps** | Only favorite hosted applications |

You can also use the search box and additional filters (Project, Created By) to narrow the results:

![Favorites page filtered to Skills with a search applied](./images/favorites-sidebar-page-filtered.png)

### Actions on Favorite Items

On the Favorites page you can use the same actions as on the main section pages:

| Item type   | Available actions                                                                      |
| ----------- | -------------------------------------------------------------------------------------- |
| Assistants  | Start chat, edit, share, and other assistant actions via the card menu                 |
| Skills      | View details, attach to assistant, and other skill actions                             |
| Workflows   | Start Chat, Start Execution, open card, and other workflow actions via the 3-dots menu |
| Hosted apps | Open the application and the other card menu actions allowed for the user              |

## Hosted Applications

Hosted applications are starred on their cards and details pages on the **Applications** page. They appear in the **Hosted apps** section of the **Favorites** page. See [Favorite Hosted Applications](../applications/hosted-applications/favorites.md).

## Remove a Favorite

Click the filled star icon on any card — in the original section, on the **Favorites** tab, or on the **Favorites** page. A **Remove from favorites** confirmation dialog is shown. After **Remove** is selected, the item is removed from favorites and remains accessible in its original section.

## Administrator Configuration

The favorites feature is controlled by the administrator. See [Customer Feature Configuration](../../admin/configuration/codemie/customer-feature-configuration.md) for the `features:favorites` and `features:favoritesPage` settings.
