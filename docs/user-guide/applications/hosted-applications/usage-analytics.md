---
id: usage-analytics
title: Usage Analytics of Hosted Applications
sidebar_label: Usage Analytics
sidebar_position: 7
description: How opens and unique users of hosted applications are counted, and where to see them on the Marketplace card, the Analytics Insights tab, and the application Usage tab in AI/Run CodeMie
pagination_prev: user-guide/applications/hosted-applications/hosted-applications
pagination_next: null
---

# Usage Analytics of Hosted Applications

CodeMie records how often hosted applications are opened and by how many different people. Owners and administrators use these figures to see which applications are in use and which are worth further investment. The figures appear in three places, and each place has its own scope and access rules:

| Where                             | What it shows                                                    | Who sees it                                                                          |
| --------------------------------- | ---------------------------------------------------------------- | ------------------------------------------------------------------------------------ |
| Marketplace card                  | All-time unique users of a published application                 | Everyone who can see the card                                                        |
| **Insights** tab of **Analytics** | Opens and unique users per application, for the selected filters | Every user, limited by the analytics role                                            |
| **Usage** tab of the application  | Opens and unique users of one application, with a chart          | The creator, managers, project administrators, platform administrators, and auditors |

## What Is Counted

- **Opens** is the number of successful launches of an application through **Open**.
- **Unique users** is the number of different people who opened the application. A person is counted once, regardless of how many times the application is opened.

The following launches are not counted:

- **Preview** launches by managers.
- Launches that failed or were refused.

If recording an open fails, the application still opens.

The figures contain only aggregate numbers, dates, and application attributes. Names, emails, and IDs of the people who opened an application are never shown, and the lists of individual users, exports, and time spent in an application are not available.

:::note
Opens are counted from the release that introduced usage tracking. Earlier launches are not imported, so a person whose only opens happened before that release is not counted, and the days and weeks before the release show zero.
:::

## Unique Users on the Marketplace Card

A published application shows its all-time unique users on its card in the Marketplace, in the **N uses** label. The tooltip of the label shows the exact number, for example `1,250 total uses`. Large numbers are shortened on the card itself.

An application that is not published has no label.

![Marketplace card of a published hosted application with the uses label](./images/usage-marketplace-card.png)

:::info
The number in the label is the count of unique users, not the count of opens. Opening the same application several times by one person increases neither the label nor the **Unique users** figures.
:::

## Hosted Applications Usage on the Insights Tab

The **Hosted Applications Usage** widget on the **Insights** tab lists the applications that were opened within the selected filters. The widget is available only when the Hosted Applications feature is enabled for the instance.

1. Open **Analytics** and select the **Insights** tab.
2. Set the global filters: the time period, projects, and users. See [Global Filtering System](../../analytics/index.md#global-filtering-system).
3. Scroll to the **Hosted Applications Usage** widget.

The table has the following columns:

| Column           | Description                                                                                               |
| ---------------- | --------------------------------------------------------------------------------------------------------- |
| **Application**  | The application name. For applications that the viewer manages, the name links to the application details |
| **Project**      | The project of the application                                                                            |
| **Owner**        | The creator of the application                                                                            |
| **Opens**        | The number of opens within the filters                                                                    |
| **Unique users** | The number of different people who opened the application within the filters                              |

Sort the table by **Opens** or **Unique users**. The sort is always descending, and **Opens** is the default. The table is paged. Applications without opens within the filters are not listed. If no application matches, the widget shows **No hosted applications in your scope.**

An application that the viewer cannot see by name is listed as **Private application**, and a figure that cannot be read is shown as `—`.

![Hosted Applications Usage widget on the Insights tab](./images/usage-insights-widget.png)

### Who Sees What

The widget follows the visibility rules of the other Analytics tables. See [Access Permissions and Data Visibility](../../analytics/index.md#access-permissions-and-data-visibility).

| Role                   | Opens included in the widget                    |
| ---------------------- | ----------------------------------------------- |
| Platform administrator | All opens                                       |
| Auditor                | All opens                                       |
| Project administrator  | Opens by the users of the administered projects |
| Regular user           | Own opens only                                  |

Because the figures depend on the viewer, the same application can show different numbers to different roles.

## The Usage Tab of an Application

The details page of an application has a **Usage** tab next to **Details**. The tab shows the usage of one application across everyone who opened it, regardless of the analytics role of the viewer.

The **Usage** tab is available to:

- the creator of the application;
- the managers of the application;
- the administrators of the project of the application;
- platform administrators;
- auditors.

For anyone else, the tab is not shown.

To view the usage of an application:

1. Open the application details page. See [Manage a Hosted Application](./manage.md#application-details).
2. Select the **Usage** tab.
3. Select a view in the selector above the chart:
   - **Last 30 days, by day** (default);
   - **Last 6 months, by week**.

The tab shows:

- **Opens** and **Unique users** for the selected view;
- a chart of opens and unique users for every day or week of the period. Days and weeks without opens are shown as zero;
- **Unique users since tracking started**, the all-time number of different people who opened the application;
- **Last open**, the date and time of the most recent successful open, in UTC.

All dates and buckets use UTC. Weeks start on Monday.

:::note
The histogram has no marker for the start of tracking. A zero in a day or week before the release means that nothing was recorded, not that nobody opened the application. The **Unique users since tracking started** and **Last open** figures also count only from the release.
:::

![Usage tab of a hosted application, last 30 days by day](./images/usage-tab-daily.png)

![Usage tab of a hosted application, last 6 months by week](./images/usage-tab-weekly.png)

:::warning
The unique users of the individual days or weeks do not add up to the **Unique users** of the whole period. A person who opens the application on several days is counted once in the period and once in every day.
:::

### Unavailable Data

- If the period figures cannot be read, the tab shows **Period figures are temporarily unavailable; all-time figures are still shown.**
- If the usage cannot be loaded, the tab shows **Usage data couldn’t be loaded.** Select **Retry**.
- If the application does not exist or the viewer has no access to it, the tab shows **This application is not available**.

## Deleting an Application

When an application is deleted, its usage records are deleted with it, and the application no longer appears in the usage views.
