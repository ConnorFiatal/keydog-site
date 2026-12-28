---
title: "How We Designed KeyDog's Audit Log"
description: "Why the KeyDog audit log is append-only, how the database refuses edits, and how a hash chain makes changes visible."
date: "2025-12-16"
updated: "2026-12-27"
author: "diego-guisande"
category: "Feature"
tags: ["audit log", "compliance", "engineering", "sqlite"]
---

This post explains how the KeyDog audit log is built and what each part protects against.

## Write the change and the record together

KeyDog writes each change and its audit entry in the same transaction. If either fails, neither is saved.

The entry stores the entity, the kind of change, the time and the user. For updates it stores the old and new values.

## Make the database refuse edits

The important rules live in the database as triggers:

- Audit entries cannot be updated or deleted.
- Committed key systems cannot be changed, and cannot go back to draft.
- A key's bitting history can only be removed while its system is still a draft.

If the application has a bug, the database still refuses.

## Keep bittings out of the log

Bittings, top master keys, pinning and secret values are recorded as changed, without their contents. Entries written before that rule are masked when they are read.

## Chain the rows

A hash chain makes edits visible even when someone changes the file with another tool.

Each audit row stores a hash of its own content together with the hash of the row before it, so changing any row breaks the chain after it. The audit screen verifies the chain and shows the newest hash. Keep a copy of that hash elsewhere and you can later show that the log has not been rewritten since.

## Why this shape

We wanted a log that works on a single PC with no server and survives a restore from backup. Triggers and a chain do that in one file.
