---
id: send-to-hosted-applications
title: Send Workspace Files to Hosted Applications
sidebar_label: Send to Hosted Applications
sidebar_position: 3
description: Publish an HTML page or a static site from the agent workspace of a chat as a new hosted application or as a new version of an existing one
pagination_prev: user-guide/assistants/agent-workspace/agent-workspace
pagination_next: null
---

# Send Workspace Files to Hosted Applications

Assistants often produce HTML pages and small static sites in the [agent workspace](./index.md) of a chat. The **Send to hosted applications** action publishes such a page or site directly from the **Agent workspace** dialog, as a new [hosted application](../../applications/hosted-applications/index.md) or as a new version of an existing one. The files do not need to be downloaded, zipped, and uploaded again by hand.

The send only creates the application or the version. The security checks, the choice of the site root and entry file, and the activation stay on the application page, exactly as for a version uploaded from a computer. Nothing goes live from the chat.

## Requirements

- Hosted applications are enabled on the platform.
- The account is a regular CodeMie account with a verified sign-in. External accounts cannot create hosted applications.
- The chat belongs to the user who sends the files. The workspace of another person's chat cannot be sent.
- For a new version, the user manages the target application. See [Who Can Do What](../../applications/hosted-applications/index.md#who-can-do-what).

When the account cannot create hosted applications, the dialog shows a plain file list without the **Send to hosted applications** buttons, folders, and the workspace root row.

## What Can Be Sent

With the send action available, the **Agent workspace** dialog groups the files into folders based on their paths and adds a **Workspace root** row. The **Send to hosted applications** button (share icon) appears next to:

| Item                      | What is sent                                                                                |
| ------------------------- | ------------------------------------------------------------------------------------------- |
| An `.html` or `.htm` file | That one file.                                                                              |
| A folder                  | The files in the folder, packed into one ZIP. The folder content is placed at the ZIP root. |
| The **Workspace root**    | All files of the workspace, packed into one ZIP.                                            |

![Agent workspace dialog with the Send to hosted applications button next to the Workspace root row, the folders, and the HTML files](./images/workspace-send-buttons.jpg)

Other file types, including `.zip` files, do not offer the action. A folder exists only while it holds at least one file, so a folder whose files were all deleted is not shown.

## Send a Single HTML File

1. Open a chat with an assistant and click **Browse files** in the chat header.
2. Click the **Send to hosted applications** button next to the HTML file. The **Send to hosted applications** dialog opens.
3. In **Send as**, select **New application** or **New version**.
4. Fill in the fields (see the next sections) and click **Send**.

When the send succeeds, the dialog closes and the application page opens.

### New Application

![Send to hosted applications dialog with the New application option, the application name, the description, and the project](./images/send-dialog-new-application.jpg)

| Field                | Description                                                                                                                                         |
| -------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Application name** | Required, up to 120 characters. Defaults to the file name without the extension, the folder name, or the chat name when the workspace root is sent. |
| **Description**      | Required, up to 2,000 characters.                                                                                                                   |
| **Project**          | Required. Only projects that the user has access to are listed. The project of the chat's assistant is preselected when the user has access to it.  |

The assistants that are provided by the platform for all users, such as **AI/Run Chatbot**, **AI/Run FAQ**, and **Prompt Engineer**, do not preselect a project.

### New Version

Select an application in the **Application** list. The list contains only the applications that the user manages. When there are none, the dialog shows **You do not manage any hosted applications yet.** Select **Load more applications** to see further entries.

The new version is added to the application. The active version does not change until a manager activates the new one.

### Pages That Refer to Other Files

When an HTML page refers to other workspace files, such as styles, scripts, or images, those files are not part of a single-file send. The dialog checks the page and shows **This page references other workspace files that will not be sent:** with the list of files. The **Send the folder instead** button switches to sending the folder that holds the page. When some of the referenced files are outside the page's folder, the button reads **Send the whole workspace instead**.

![Send to hosted applications dialog with the warning about workspace files that the page references and the Send the folder instead button](./images/send-dialog-html-references-warning.jpg)

If the page cannot be read, the dialog shows **Could not check this page for files it depends on. Files stored next to it will not be sent.**

## Send a Folder or the Workspace Root

Sending a folder or the workspace root works the same way as sending a file, with one addition: the dialog first lists the files that will be packed, before the choice between **New application** and **New version**.

The list is titled **Files to send (N of M)** and shows the paths relative to the folder.

![Send to hosted applications dialog for the workspace root with the Files to send list, where a file uploaded to the chat is cleared](./images/send-dialog-folder-checklist.jpg)

- Every file starts selected, and any file can be left out by clearing its checkbox.
- Files that the user uploaded to the chat are tagged **(uploaded to chat)** and start cleared, so that they are not published by accident. They can be selected manually.
- Files that are never packed are disabled and tagged **(not packed)**. See [Packing Rules](#packing-rules).
- **Send** is disabled while no file is selected.

On confirmation, CodeMie packs exactly the selected files into one ZIP and uploads it. The site root and the entry file are chosen on the application page, as for any ZIP.

## Packing Rules

The same rules apply to every folder send, so the same folder always produces the same site.

| Rule                     | Behavior                                                                                                                                                                                                                                                    |
| ------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| ZIP root                 | The content of the selected folder is placed at the ZIP root. Paths inside the ZIP are relative to the folder. The workspace root is packed without a prefix.                                                                                               |
| Files outside the folder | Never packed.                                                                                                                                                                                                                                               |
| Deleted files            | Never listed or packed.                                                                                                                                                                                                                                     |
| Excluded files           | `__MACOSX/` content, `.DS_Store`, hidden files and folders (names that start with `.`), source maps (`.map`), and `.zip` files are not packed. A message lists them after the send, for example **Not included in the application:** followed by the paths. |
| Empty folders            | Not created. Only listed files are packed.                                                                                                                                                                                                                  |
| Letter-case collisions   | Two paths that differ only in letter case cannot be packed together, and the send is refused.                                                                                                                                                               |
| Empty files              | A selected empty file refuses the send.                                                                                                                                                                                                                     |
| Source                   | Files are sent as they are. CodeMie does not build or compile anything.                                                                                                                                                                                     |

After packing, the usual hosted application checks apply. A rejected file type, for example `.wasm` or `.pdf`, is reported on the application page. See [Prepare the Files](../../applications/hosted-applications/create-and-upload.md#prepare-the-files).

## Limits and Refusals

The send uses the limits of hosted applications: [Limits](../../applications/hosted-applications/index.md#limits) and [What Can Be Uploaded](../../applications/hosted-applications/index.md#what-can-be-uploaded). The limits are checked before the files are uploaded. When one is exceeded, nothing is created or uploaded, and the dialog names the limit.

| Situation                                                    | Message in the dialog                                                       |
| ------------------------------------------------------------ | --------------------------------------------------------------------------- |
| Too many applications                                        | You can keep up to 500 applications; delete applications you no longer need |
| Too many uploads in progress                                 | You can have up to 4 uploads in progress; finish or cancel one first        |
| Too many versions in the application                         | Remove retained versions before creating another version                    |
| Storage quota exceeded                                       | Not enough application storage is available                                 |
| HTML file, a file, the ZIP, or the file count over the limit | A message that names the limit, for example the limit of 5000 files         |
| Many sends running at the same time                          | Too many workspace sends are running; retry in a moment                     |

## Interrupted and Repeated Sends

- A double click on **Send**, or a retry after a network error, never creates a second application or version for the same send.
- A version holds the bytes that were sent. Later edits to the workspace files do not change an existing version. Sending again after an edit creates the new content as a new version, and an earlier unfinished version of the same send is cancelled.
- When a send fails after it started, the unfinished version is cancelled, so it does not occupy one of the 4 upload slots. An application created by the same send is removed.
- When such an application cannot be removed, the message names it, and the dialog shows **The application was created. Open it** with a link to the application.

## Publish from an Assistant

An assistant can publish the files it wrote in the workspace without the **Agent workspace** dialog. The **Hosted Applications** toolkit offers two tools:

| Tool                   | Result                                                                                                                           |
| ---------------------- | -------------------------------------------------------------------------------------------------------------------------------- |
| Create Hosted App      | Creates a hosted application from a workspace HTML file or folder. The file or folder becomes the first version.                 |
| Add Hosted App Version | Adds a version from a workspace HTML file or folder to an application that the user manages. The active version does not change. |

The toolkit is offered only when hosted applications are enabled and the user can create them. When the feature is off, the toolkit is not listed in Tools Configuration. An assistant that already has the toolkit gets no hosted application tools.

### Add the Toolkit to an Assistant

1. Open the assistant in the editor and select the **Hosted Applications** toolkit in **Tools Configuration**. The toolkit offers two tools: **Create Hosted App** and **Add Hosted App Version**.
2. Save the assistant.
3. Start a chat and ask the assistant to build the page and publish it, for example "Build a dashboard page and publish it as a new application."

![Tools Configuration with the Hosted Applications toolkit offering the Create Hosted App and Add Hosted App Version tools](./images/hosted-apps-management-assistant-tools.png)

### Choose the Project and the Application

- **Create Hosted App** uses the project that the user names. When no project is named, the project of the chat's assistant is used if the user has access to it. Otherwise the assistant lists the projects that the user can access and asks for one.
- **Add Hosted App Version** takes an application that the user manages. The application is identified by the link to its page, its identifier, or an application created earlier in the same chat or workflow run. The tools do not search applications by name.

### Confirmation Before Publishing

The write tools follow the **Tool Calls** policy of the assistant. With **Manual** or **Guarded**, the call waits for **Allow** or **Deny** in the chat. When the user denies it, nothing is created or uploaded. With **Auto**, the tools run without asking.

Nothing goes live from the tools. The reply contains the link to the application page and the status of the version. The version is checked, the site root and entry file are chosen, and the version is activated on the application page, as described in [Versions and Validation](../../applications/hosted-applications/versions-and-validation.md).

### Workflows and Scheduled Runs

A workflow step that uses the toolkit publishes as the user who started the run. A scheduled or triggered run publishes as the owner of the trigger. The publishing user must still be active and must still have the rights that the write needs. Otherwise the step is refused with the reason and nothing is uploaded.

### Repeated Calls and Refusals

- A repeated call with the same target, the same workspace path, and the same file content within the same chat or workflow run returns the existing application or version. No second one is created.
- When a limit is exceeded, the tool returns the limit in words that the assistant passes to the user. Nothing is uploaded. The limits are listed in [Limits and Refusals](#limits-and-refusals).

## Not Included

- The HTML page is not rendered in the workspace preview. The result is checked on the application page before the version is activated.
- A ready-made `.zip` file from the workspace cannot be sent as a site. Sending the folder with its content covers this case.
- The tools do not make a version live, roll back a version, delete applications, or change sharing.

## Next Steps

After the send, the application page shows the scan and validation progress of the version. Continue with [Versions and Validation](../../applications/hosted-applications/versions-and-validation.md) to choose the site root, review the security checks, and activate the version.
