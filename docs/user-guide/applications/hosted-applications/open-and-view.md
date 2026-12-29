---
id: open-and-view
title: Open a Hosted Application
sidebar_label: Open and View
sidebar_position: 5
description: Open a hosted application in the AI/Run CodeMie viewer, and what the viewer messages mean
pagination_prev: user-guide/applications/hosted-applications/hosted-applications
pagination_next: null
---

# Open a Hosted Application

Hosted applications open inside CodeMie, in the application viewer. The viewer shows the active version of the application, and it checks access every time the application loads a file. This page describes the viewer and its messages.

## Open an Application

Use one of these ways:

- select the application card on the **Applications** page;
- select **Open** in the card menu (**⋮**) or on the details page;
- open the share link, the application link, or a bookmark of the viewer page.

A share link first shows "Opening application...", grants access, and then opens the viewer.

![Application viewer with the application name, the Share button, and the actions menu](./images/application-viewer.png)

## The Viewer

The viewer header shows the application name and one of these lines:

- **Published by** the publisher, with the note that the content is provided by its publisher. CodeMie does not create or check the content itself;
- **Your application**, for managers;
- "Previewing a version · people with access see the active version", when a manager previews a version that is not active.

The header has these actions:

- the back arrow, which returns to the CodeMie page from which the application was opened. See [Page Addresses and Navigation](#page-addresses-and-navigation);
- **Share**, for managers;
- the actions menu (**⋮**): **Reload** loads the application again on the current page, and **Manage application** or **Application details** opens the details page.

The application can switch itself to full screen. A pop-up window that the application opens after a click, for example a presenter view, opens as a new CodeMie viewer window. It shows the same version.

:::warning
CodeMie never asks for a password inside an application. If an application shows a sign-in form, do not enter credentials, and report the application to the CodeMie administrator.
:::

## Page Addresses and Navigation

The browser address follows the page that is open inside the application. A copied address leads to that page, not to the start page of the application.

| Page in the application | Browser address                                            |
| ----------------------- | ---------------------------------------------------------- |
| Start page              | `https://<codemie-host>/apps/<application-id>/view`        |
| Another page            | `https://<codemie-host>/apps/<application-id>/view/<page>` |

The page part can include a query string and a fragment, for example `/view/docs/a?x=1#top`. The address changes without reloading the application, so the place in the application is kept.

### Share a Page

1. Move to the required page inside the application.
2. Copy the address from the browser address bar.
3. Send it to a colleague.

A colleague who can open the application opens that page directly. A colleague without access sees the same no-access result as for the plain application address, and nothing from the page is shown. The copied address does not give access. To grant access, use [Share](./share.md).

The address always opens the current active version, so it keeps working after the application is published again. The preview of a version that is not active follows the same rules, and its addresses reach only the people who can open the preview.

:::note
The **Copy share link** link from the **Share** dialog is not affected. It always opens the start page of the application.
:::

### Back, Forward, and Reload

- **Browser Back and Forward** step through the pages visited inside the application. One press moves one page, and the address matches the page.
- **Browser Back on the first page** seen during the visit leaves the application for the CodeMie page it was opened from.
- **The back arrow in the viewer header** returns to the CodeMie page from which the application was opened, skipping all pages inside the application. If the application was opened straight from a link, the arrow leads to the **Applications** catalog.
- **Browser Back after the back arrow** opens the application again on the last page seen in it.
- **Browser reload and Reload** in the actions menu open the current page again, not the start page.

### Addresses That Cannot Be Followed

- If an address names a page that the application no longer serves, the application opens on its start page, and the address changes to the start page.
- If the application moves to a page with an address that is too long or holds characters that the viewer cannot carry, the application keeps working, and the browser address keeps the last page that could be named.
- A window that the application opens, for example a presenter view, starts without a link to the window that opened it once the address follows the application. A copied address of such a window opens the page on its own.

## Viewer Messages

| Message                                            | Meaning                                                                            | What to do                                                                 |
| -------------------------------------------------- | ---------------------------------------------------------------------------------- | -------------------------------------------------------------------------- |
| **No active version yet**                          | The publisher has not activated a version.                                         | Managers: upload a version and activate it. Others: contact the publisher. |
| **This version is no longer available**            | A newer version was activated after the window opened, or the version was removed. | Select **Open the current version**.                                       |
| **This application is not available**              | The application was deleted, unpublished, or suspended, or access was removed.     | Select **Return to Applications**, or contact the publisher.               |
| **Unable to open application**                     | The application could not load.                                                    | Select **Retry**.                                                          |
| "The application is busy or unavailable right now" | Too many requests at the same time.                                                | Retry in a few seconds.                                                    |
| **Applications are busy right now** (share link)   | The share link could not be opened because the service is busy.                    | Select **Try again**.                                                      |

## Access While Viewing

- Access is checked for every file that the application loads. When a manager removes access, unpublishes, or deletes the application, the next request of an open application is refused.
- Signing out of CodeMie ends the viewing sessions of the user on all devices.
- After a manager activates a new version, an open window can show **This version is no longer available**. Select **Open the current version**.
