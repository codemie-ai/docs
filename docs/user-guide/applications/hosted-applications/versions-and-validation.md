---
id: versions-and-validation
title: Versions and Validation
sidebar_label: Versions and Validation
sidebar_position: 2
description: Security checks, version statuses, preview, activation, and rollback of hosted applications in AI/Run CodeMie
pagination_prev: user-guide/applications/hosted-applications/hosted-applications
pagination_next: null
---

# Versions and Validation

Every upload creates a new version of the application. CodeMie checks each version for security before anybody can open it. Managers then preview the version and decide when it becomes live. This page describes the version statuses, the security checks, and how to activate or roll back a version.

Versions are managed on the application details page. To open it, select **Details** in the card menu (**⋮**), or select a card that has no active version yet. Only managers see the **Versions** section.

![Application details page with a Ready and Selected version and the Overview panel](./images/application-details-page.png)

## Version Statuses

| Status          | Meaning                                                                                                                   | What to do                                                            |
| --------------- | ------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------- |
| **Uploading**   | The file is being transferred.                                                                                            | Wait, or select **Stop and close**.                                   |
| **Queued**      | The upload is complete and waits for the security checks. The checks of the whole deployment run a few uploads at a time. | Wait.                                                                 |
| **Checking**    | CodeMie validates the files and scans them for malware and credentials. A large ZIP can take several minutes.             | Wait.                                                                 |
| **Needs setup** | The ZIP has more than one possible site folder or start page.                                                             | Select **Choose configuration**. See [Needs Setup](#needs-setup).     |
| **Ready**       | The version passed the checks.                                                                                            | **Preview** it, and **Activate version** to make it live.             |
| **Rejected**    | The version failed the security checks and can never be published.                                                        | Read **Validation details**, fix the files, and upload a new version. |
| **Failed**      | The checks did not finish because of a temporary platform condition.                                                      | Select **Retry** (up to 3 times), or upload the file again.           |
| **Canceled**    | A manager canceled the version.                                                                                           | None.                                                                 |

Two tags mark special versions:

- **Active**: the live version. All people with access see this version.
- **Selected**: the version that managers work on. The first version that passes the checks becomes **Selected**. Activating a version also makes it **Selected**. Managers see the cover of the **Selected** version on the card.

A **Ready** version can show "This version is unavailable under the current security policy". This happens after the administrator upgrades CodeMie to a stricter policy. Upload the files again to create a new version.

## Security Checks

Open the version menu (**⋮**) and select **Validation details**. The **Version N · Security checks** dialog shows:

- the status, the number of files, and their size;
- the errors that rejected the version, under **This version cannot be published**;
- the warnings, under **Findings**, with the file path and a hint for each. Select **Load more findings** to see all of them;
- the result of the malware scan with ClamAV.

![Security checks of a ready version, with the malware scan result](./images/version-security-checks.png)

The checks never show the value of a credential that they find.

![Security checks of a rejected version with the reason and how to fix it](./images/rejected-version-checks.png)

### Rejection Reasons

| Reason                                       | How to fix it                                                                                                                                                        |
| -------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Malware detected                             | Upload a clean file.                                                                                                                                                 |
| A credential was found                       | Remove the private key or access token, revoke it, and upload again.                                                                                                 |
| Only browser build files are allowed         | Remove server code, source maps, `node_modules`, package files, hidden files, and unsupported file types. See [Allowed Files](./create-and-upload.md#allowed-files). |
| A text file is not valid UTF-8               | Save the file as UTF-8 and upload again.                                                                                                                             |
| Unsafe SVG                                   | Export the SVG again as plain SVG, without `DOCTYPE` or entity declarations.                                                                                         |
| The file is not an HTML document             | Upload an `.html` file or a ZIP of the build.                                                                                                                        |
| No HTML page was found                       | Include an `index.html`.                                                                                                                                             |
| The ZIP is damaged or unsupported            | Create it again with a standard ZIP tool, without links, device files, or encryption.                                                                                |
| Unsafe path in the ZIP                       | Zip the build folder again. Paths cannot contain `../`, start with `/`, or use backslashes.                                                                          |
| Two paths differ only in letter case         | Rename one of the files.                                                                                                                                             |
| Too many files, too large, or too compressed | Remove files that the application does not use. See [What Can Be Uploaded](./index.md#what-can-be-uploaded).                                                         |
| The scanner could not scan the whole upload  | Upload a smaller or simpler bundle. This is a scanner limit, not a malware finding.                                                                                  |

If the malware scanner is unavailable or its signatures are out of date, the version waits or fails. A version is never accepted without a complete scan.

## Needs Setup

A ZIP stops at **Needs setup** when CodeMie cannot decide which folder is the site or which HTML page to open first. Open the version menu (**⋮**), select **Choose configuration**, and set:

- **Site root**: the folder that holds the built site, for example `dist`;
- **HTML entrypoint**: the page to open first, for example `index.html`;
- **Navigation**: **Static pages / hash routing**, or **Single-page app with history routing**.

![Needs setup dialog with Site root, HTML entrypoint, and Navigation](./images/needs-setup-dialog.png)

Select **Validate configuration**. The version becomes **Ready** when the checks pass.

With **Single-page app with history routing**, a link to a route such as `/reports/2026` opens the start page, and the application shows the route. A missing file, such as an image, still gives a "not found" error. With **Static pages / hash routing**, a folder link such as `docs/` opens `docs/index.html`.

## Preview and Activate

1. When a version is **Ready**, select **Preview** to open it. Only managers can preview, and only managers see versions that are not active.
2. Select **Activate version** and confirm in the **Activate this version?** dialog.

The version becomes **Active** at once for all people with access. The application link does not change. A version that failed, was canceled, or is still in progress never replaces the active version.

When at least one person has download access, the **Activate this version?** dialog states that people with download access can download this version's full original upload, including files the live site does not serve, and lists their names. Activation is not blocked by this reminder.

The dialog has one of two views:

![Activate this version confirmation when no person has download access](./images/no-users-activate-version.png)

![Activate this version confirmation when people have download access, with their names](./images/user-present-activate-version.png)

To roll back, activate an earlier **Ready** version.

To stop a version that is not needed, open its menu (**⋮**), select **Cancel version…**, and confirm. A version can be canceled until it passes the checks.

## Download a Version

CodeMie keeps the original file of every retained version, an HTML file or a ZIP. Managers can download it to change the content and upload it again as a new version. The file is saved with the name and type that it had at upload.

Managers (the owner of the application, the administrators of its project, and platform administrators) see the download action for every retained version. People with download access see **Download live version** for the live version only; see [Download Access](./share.md#download-access). People who can open the application but have no download access, such as project members, people shared with by name without download access, and marketplace viewers, do not see the action.

### Download the Active Version

1. Open the menu (**⋮**) of the application card, the application details page, or the application viewer.
2. Select **Download live version**.

The original file of the **Active** version is saved. The menu has no **Download live version** item when the application has no active version. In that case, a manager downloads a version from the version list.

### Download Any Other Version

Only managers can download a version other than the live version.

1. Open the application details page.
2. In the **Versions** section, open the menu (**⋮**) of the version.
3. Select **Download**.

Only versions with the **Ready** or **Active** status can be downloaded.

### Versions That Cannot Be Downloaded

**Download** is not shown for versions that have not passed the security checks, that is, versions with any status other than **Ready** or **Active**:

- **Uploading**, **Queued**, **Checking**, and **Needs setup**: the version has not passed the checks yet;
- **Rejected**: the version failed the security checks;
- **Failed**: the checks did not finish;
- **Canceled**: a manager canceled the version.

:::note
The restriction on **Rejected** versions is deliberate. A rejected file can contain malware or a credential, and saving it to a local machine could put the machine at risk. To fix a rejected version, read **Validation details** and prepare the files again from the source project, or download the last **Ready** version and change it, if that version is still retained. See [Rejection Reasons](#rejection-reasons).
:::

If the download fails, for example because of a network error, an error message is shown and no partial file is saved. Select **Download** again to retry.

A version can be downloaded only while it is retained. See [Version Retention](#version-retention).

## Version Retention

CodeMie keeps these versions:

- the **Active** version and the **Selected** version;
- the 10 newest versions that passed the checks.

Older accepted versions are removed automatically. Rejected, failed, and canceled versions are removed after 30 days. An application can have up to 100 versions at a time.
