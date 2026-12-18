---
id: create-workflow-from-template
title: Create a Workflow from a Template
sidebar_label: Create from Template
pagination_prev: user-guide/workflows/workflow-templates
pagination_next: user-guide/workflows/share-workflow-execution
sidebar_position: 5
description: Quick-start guide to creating workflows from pre-built templates
---

# Create a Workflow from a Template

Creating a workflow from scratch can be complex, especially for first-time users. AI/Run CodeMie provides predefined templates that can perform various tasks out of the box, making it easy to get started quickly.

## Steps to Create from Template

1. Navigate to the **Workflows** section in the main navigation.

2. Select **Templates** in the **Categories** list on the left (next to **My Workflows**, **All Workflows**, **Marketplace** and **Favorites**). Each template card has a **+** button:

   ![Templates category in the Workflows section](./images/templates-category.png)

3. Browse available templates and click on a template card to view its details and configuration. The **Workflow Template Details** page shows the description, the YAML with **Copy** and **Download** buttons, and a link to the template.

4. Click the **+** button on the card (or **Create Workflow** on the template details page) to create a workflow from the selected template.

5. If the template contains placeholder variables (see [Using Placeholder Variables in Templates](#using-placeholder-variables-in-templates) below), a **Configure Template Variables** dialog appears first, prompting for a value for each unique placeholder found in the template:

   ![Configure Template Variables dialog with two placeholder fields filled in](./images/configure-template-variables-dialog.png)

   Provide a value for every field and click **Apply**. The template's YAML configuration, description, start hint, and conversation starters are filled in automatically with the provided values before the create form opens.

   Clicking **Cancel** on this dialog exits the create-from-template flow and returns to the templates list, without opening a blank workflow form.

   Templates without placeholder variables skip this dialog entirely, and the create form opens pre-filled from the template as before.

6. The **Create Workflow from Template** page opens in the Visual Workflow Editor, with the template's nodes on the canvas. Click **Workflow Config** in the upper right corner and configure the workflow settings on the **Basic** tab:

### Workflow Configuration

| Field                        | Description                                                                                     |
| ---------------------------- | ----------------------------------------------------------------------------------------------- |
| **Project name**             | The AI/Run CodeMie project (pre-populated by default)                                           |
| **Shared with Project Team** | Enable to allow teammates to view and use the workflow                                          |
| **Name**                     | Unique name for the workflow (required, empty until it is entered)                              |
| **Description**              | Brief description of the workflow's features and purpose (pre-filled from the template)         |
| **Start Hint**               | Optional hint shown to users when they start a new execution                                    |
| **Conversation starters**    | Optional. Up to 4 example prompts shown in a new chat (pre-filled if the template defines them) |
| **Icon URL**                 | URL to an icon image for the workflow avatar                                                    |
| **Categories**               | Optional. Up to 3 categories that describe the workflow's use case                              |

7. Click **Save** to save the workflow, or **Save and Run** to save and run it immediately.

## Using Placeholder Variables in Templates

Some templates use placeholder variables to mark values that must be provided before the workflow can run — for example, a datasource ID or assistant ID that is specific to each project. Placeholders can appear anywhere in the template's YAML configuration: in assistant IDs, datasource IDs, transform node parameters, titles, and other fields.

A placeholder uses the syntax:

```text
${input:variable_name}
```

For example, a template might reference a datasource this way:

```yaml
datasource_ids: [ ${input:git_datasource_id} ]
```

If the same placeholder name appears multiple times in a template, it is treated as a single variable — a value is requested for it only once, and that value is substituted everywhere the placeholder appears.

When creating a workflow from a template that contains placeholders, the **Configure Template Variables** dialog lists every unique placeholder found in the template and requires a value for each before continuing. All values are substituted into the template's YAML configuration, description, start hint, and conversation starters before the workflow create form opens.

:::note
Placeholder variables (`${input:variable_name}`) are resolved once, when a workflow is created from a template. This is different from the `{{variable_name}}` syntax described in [Workflow Configuration Introduction](./configuration/introduction.md), which is resolved at workflow execution time.
:::

## Customizing Your Workflow Template

After creating a workflow from a template, you can customize it using the **Visual Workflow Editor**. The template provides a solid foundation, and you can modify it to match your specific needs.

### Using the Visual Workflow Editor

![Create Workflow from Template page in the Visual Workflow Editor](./images/create-from-template-visual-editor.png)

The Visual Workflow Editor provides an intuitive drag-and-drop interface for customizing your template. You can add, remove, and configure workflow states visually without writing YAML code.

:::tip Learn More
For detailed information about the Visual Workflow Editor interface and features, see the [Create Workflow](./create-workflow.md#building-workflows-with-the-visual-editor) guide.
:::

### Editing the Template

To customize the template workflow:

1. **Add Nodes**: Drag nodes from the left palette to the canvas
2. **Remove Nodes**: Select a node and delete it
3. **Edit Nodes**: Click any node to configure its properties:
   - Assistant selection
   - Task prompt
   - Output schema
   - Integration settings

4. **Connect Nodes**: Drag from one node's output to another node's input
5. **Rearrange Layout**: Drag nodes to reposition, or click **Beautify** for auto-layout
6. **Add Branching**: Use Conditional or Switch nodes for decision logic
7. **Configure Loops**: Use Iterator nodes to process collections

### Switching Between Editor Modes

Switch between Visual Editor and YAML editing by clicking the **YAML** button in the top right corner

:::tip Best Practice
Start with the Visual Editor for initial design, then switch to YAML only if you need fine-grained control over advanced features like Jinja templating or complex conditional logic.
:::

### Saving Your Changes

After customizing the template:

1. Click **Save** to preserve your changes
2. Or click **Save and Run** to immediately test the workflow
3. Use **Cancel** to discard changes and return to the previous version

:::warning Assistant Configuration
Ensure that assistants have the necessary permissions for their tasks. For example, if a workflow includes a Jira integration, the assistant must have access permissions to your Jira instance.
:::
