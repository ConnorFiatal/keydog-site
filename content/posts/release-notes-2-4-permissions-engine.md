---
title: "Feature notes: key requests, roles and reports"
description: "How key requests move from request to hand-over, what each permission allows, and how reports are produced and emailed."
date: "2026-05-05"
hero: "/img/blog/release-notes-2-4-permissions-engine.png"
author: "diego-guisande"
category: "Release Notes"
tags: ["release notes", "requests", "roles", "reports"]
---

These notes cover key requests, roles and reports.

## Key requests

1. **Submitted.** The request names the kind of key, the person and a reason.
2. **Decided.** An approver approves or denies it. Nobody can approve their own request.
3. **Fulfilled.** The key is handed over, and the history keeps who asked, who decided and when.

Approvers see requests for their own customer only. Requesters can cancel a request while it is pending.

Clients can also make and approve requests in the client portal, and get an email when a request is updated.

## Roles

Accounts are optional on Desktop. An administrator turns them on and gives each person a role.

There are five permissions: view bittings, issue keys, edit records, generate systems and manage users. The built-in roles are starting points, and you can change the permissions for each person.

- A user without **view bittings** sees bittings redacted on every screen, report, export and search result.
- The audit log hides bittings and top master keys from everyone.

## Reports

Reports cover bittings and cutting lists, keys out, the audit log and exceptions such as lost or overdue keys. Custom reports let you choose the columns, filters and sort order.

Each report can be printed, saved as PDF, exported to Excel or CSV, or emailed from your own mail server.

## Before you upgrade a live shop

On Self Hosted, check that every computer runs the same version. The server refuses a mismatched program and says which side to update.

For questions, [contact support](/support).
