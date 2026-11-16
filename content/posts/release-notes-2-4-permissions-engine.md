---
title: "Feature notes: key requests, roles and reports"
description: "How key requests move from request to hand-over, what each role can see and do, and how reports are produced and emailed in the KeyDog desktop program."
date: "2026-05-05"
hero: "/img/blog/release-notes-2-4-permissions-engine.png"
author: "diego-guisande"
category: "Release Notes"
tags: ["release notes", "requests", "roles", "reports"]
---

These notes cover three parts of the desktop program that people ask about most: how a key request is approved, what each role is allowed to do, and how reports are produced. They describe the program as it works today.

## Key requests

A staff member asks for a key, and the request goes through four steps:

1. **Submitted.** The request names the kind of key (new key, replacement, door access or other), the person and a reason.
2. **Decided.** An approver approves or denies it. A person cannot approve their own request, even if their role allows deciding requests.
3. **Fulfilled.** When the key is handed over, the request is marked fulfilled. The request history keeps who asked, who decided and when.

Approvers see requests for their own customer only. Requests can be cancelled by the person who made them while they are still pending.

Requests do not yet attach files, and nobody is notified by email when a request is decided. Those are on the list.

## Roles

Accounts are optional. An administrator turns them on, which creates the first administrator account, and then assigns each person a role.

There are five permissions: view bittings, issue keys, edit records, generate systems and manage users. The built-in roles are sets of these. Two rules always apply:

- A user without **view bittings** sees bittings redacted on every screen, in every report, in every export and in the search results.
- The audit log hides bittings and top master keys, including for entries written before that rule.

Permissions are enforced in the data layer, so the rules hold even if a screen is changed. Custom role sets are not yet offered in the interface.

## Reports

Reports cover bittings and cutting lists, keys out, the outstanding list, the audit log and exceptions such as lost or overdue keys. Each report can be printed, saved as PDF, or exported to Excel or CSV.

Reports can also be emailed as PDF attachments, using the mail settings you enter in the Integrations screen. The mail settings are for your own mail server, and the program does not send anything until you ask it to.

## Before you upgrade a live shop

If you run the shop server, check that every computer runs the same version of the program. The shop server refuses requests from a mismatched client with a message that says which side to update, so the failure is visible rather than silent.

For questions about any of these, [contact the team](/support).
