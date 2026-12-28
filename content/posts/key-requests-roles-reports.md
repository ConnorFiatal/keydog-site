---
title: "Key Requests, Roles and Reports in KeyDog"
description: "How a key request moves from request to hand-over, what each role can do, and how reports are produced and emailed."
date: "2026-05-05"
updated: "2026-12-27"
author: "diego-guisande"
category: "Feature"
tags: ["requests", "roles", "reports", "client portal"]
---

How KeyDog handles a key request, what each role allows, and what you can report on.

## Key requests

1. **Submitted.** Staff ask through KeyDog and clients ask through the client portal. The request names what is needed, who it is for and why.
2. **Decided.** An approver approves or denies it. Nobody can approve their own request.
3. **Handed over.** The key is issued, and the request keeps who asked, who decided and when.

Approvers see requests for their own customer only. Requesters can cancel a request while it is pending.

Client portal requests that add access to a door or name a master key also need a phone call to a number you already have on file.

Clients get an email when a request is updated. The email never includes the details.

## Roles

Accounts are optional on Desktop and required on Self Hosted and KeyDog MAX.

| Role | View bittings | Issue keys | Edit records | Generate systems | Manage users |
| --- | --- | --- | --- | --- | --- |
| View only | No | No | No | No | No |
| Issue keys | No | Yes | No | No | No |
| Edit records | No | Yes | Yes | No | No |
| Locksmith | Yes | Yes | Yes | Yes | No |
| Administrator | Yes | Yes | Yes | Yes | Yes |

There is also a staff role that can only make requests. You can change the permissions for each person.

A user who cannot view bittings sees them redacted on every screen, report, export and search result. The audit log hides bittings and top master keys from everyone.

## Reports

Reports cover bittings and cutting lists, keys out, the audit log and exceptions such as lost or overdue keys. Custom reports let you choose the columns, filters and sort order.

Each report can be printed, saved as PDF, exported to Excel or CSV, or emailed from your own mail server.
