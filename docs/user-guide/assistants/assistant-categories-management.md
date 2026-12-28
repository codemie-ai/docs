---
id: assistant-categories-management
title: Assistant Categories Management
sidebar_label: Assistant Categories
sidebar_position: 10
pagination_prev: user-guide/assistants/marketplace-publishing
pagination_next: user-guide/assistants/clone-assistant-from-marketplace
---

# Assistant Categories Management

Organize assistants, workflows, hosted apps and skills using one shared list of platform categories for better structure and filtering.

:::warning Access Required
This functionality is only available to users with the [isAdmin](/user-guide/getting-started/glossary.md#jwt-attributes) permissions.
:::

## Category Interface

![Category Management Interface](./images/assistant-categories/category-list-view.png)

Each category displays:

- **Category Name**
- **Usage**: one count per category that covers every item type carrying it. Each counter label and tooltip names what is counted:
  - **Assistants**: marketplace assistants (clickable, opens the filtered list of marketplace assistants) and project assistants (display-only)
  - **Workflows**: marketplace and project workflows
  - **Hosted apps**: marketplace and project hosted apps
  - **Skills**: marketplace and project skills. Each skill counter is clickable: the project skill count opens the project **Skills** list and the marketplace skill count opens the **Skills** marketplace, with only the category filter applied
- **Actions**: Edit and Delete buttons

:::note
Where a project counter and a marketplace counter appear side by side for the same item type, the marketplace counter carries a star to tell the two icons apart.
:::

### How Usage Is Counted

- Marketplace (public) and project items are counted for each type.
- Deleted hosted apps are not counted.
- The admin list, the per-category statistics and the delete check use the same counts. A category shown as unused can be deleted, and a category that is refused on delete is shown as used.

## Create/Edit Category

1. Click **Add Category**

![Create Category Modal](./images/assistant-categories/category-create-modal.png)

2. Enter:
   - **Category Name** (required)
   - **Description** (optional)
3. Click **Create**/**Save**

:::warning
When editing a category that is in use, a warning displays showing:

- Number of items that will be affected
- Reminder that changes may impact assigned assistants, workflows, hosted apps and skills
  :::

## Delete Category

**Delete is disabled** for categories that are in use by assistants, workflows, hosted apps or skills. If a deletion is attempted for such a category, it is refused with an error that lists the number and up to 10 names of the items using the category.

To delete:

1. Reassign all assistants, workflows, hosted apps and skills to other categories
2. Click **Delete** button (trash icon)
3. Confirm deletion
