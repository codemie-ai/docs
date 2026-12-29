---
id: release-notes
title: Release Notes
sidebar_label: Release Notes
sidebar_position: 5
pagination_prev: user-guide/getting-started/help-center
pagination_next: null
---

# Release Notes

The **Release Notes** page provides an overview of the latest platform updates, including new features, improvements, and bug fixes shipped in each CodeMie release. It is accessible from the [Help Center](./help-center.md) via the **See What's New** button.

## Overview

Each release entry is identified by a version number and the date it was deployed. The latest release is marked with a **LATEST** badge. Releases are listed in reverse chronological order — the most recent version appears first.

![Release Notes version header showing version 2.50.0 with deployment date](./images/release-notes-version-overview.png)

A release entry is organized into two main sections:

- **Highlights** — New capabilities and major improvements introduced in the release.
- **Fixes** — Resolved issues and stability improvements.

Each item in Highlights and Fixes includes a short description and may include a link to the relevant documentation.

## Accessing Release Notes

To open the Release Notes page:

1. Click **Help** (the question mark icon) in the bottom-left sidebar.
2. On the Help Center page, locate the **Product Updates** section.
3. Click **See What's New**.

## Automatic Release Notifications

When a new version of CodeMie is released, a **New CodeMie Release** pop-up appears the next time the application is opened. It summarizes what is new and offers two actions:

- **Dismiss** closes the pop-up and counts the release as viewed, so the pop-up does not return for that release. The release remains available at any time on the Release Notes page.
- **View Release Notes** opens the Release Notes page, which shows the latest release.

![The New CodeMie Release pop-up with the Dismiss and View Release Notes buttons](./images/release-popup.png)

## Turning Automatic Notifications Off

Automatic notifications can be switched off for users who do not want to be notified about new releases:

1. Open **Release Notes** in CodeMie.
2. In the left panel, scroll below the list of releases to the last item, **Show in-app notifications for new releases**. The toggle is on by default.
3. Switch the toggle off.

![The Show in-app notifications for new releases toggle in the left panel of the Release Notes page, below the releases list](./images/release-notes-toggle.png)

![The tooltip shown when hovering over the (i) icon next to the toggle](./images/release-notes-toggle-tooltip.png)

From the next time CodeMie is opened, the **New CodeMie Release** pop-up no longer appears for new releases.

### Good to know

- **Browser only.** The setting is stored in the current browser. In another browser or on another device, the toggle must be switched off separately. Other tabs of the same browser follow the change.
- **Guided tour offer.** The tour offer shown inside the **New CodeMie Release** pop-up is turned off together with it. The separate **Guided Tour Available** pop-up shown on the first visit is not affected by this toggle.
- **Release notes stay available.** Every release is still listed on the Release Notes page. The page is also reachable through **Help** (the question mark icon in the bottom-left sidebar) > **Product Updates** > **See What's New**.
- **Blocked browser storage.** If the browser blocks storage, the setting cannot be saved and CodeMie shows the message `Could not save the setting. Your browser blocked storage.` Allowing site storage for CodeMie and trying again resolves the issue.

## Turning Automatic Notifications Back On

1. Open **Release Notes** in CodeMie.
2. In the left panel, switch **Show in-app notifications for new releases** on.

The pop-up does not reappear for releases that were already viewed. It is shown again for the next release that has not yet been viewed.

## Release History

The platform exposes deployment version history through the `/v1/deployment-versions` API endpoint. The response includes the version string and the UTC timestamp of when each version was deployed:

```json
{
  "deployments": [
    {
      "version": "2.50.0",
      "deployedAt": "2026-09-14T08:49:31.760636Z"
    },
    {
      "version": "2.49.0",
      "deployedAt": "2026-09-10T13:17:26.813753Z"
    }
  ]
}
```

The in-app Release Notes page renders this data alongside the corresponding feature and fix details for each version.

:::info
Release history is limited to the versions deployed in the current environment. Earlier versions not present in the deployment history are not shown in the in-app Release Notes view.
:::

## Admin Release Notes

For information about third-party component updates and configuration changes affecting administrators, see the [Admin Release Notes](../../admin/update/release-notes/release-notes.md).
