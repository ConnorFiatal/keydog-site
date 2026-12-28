---
title: "Worked example: loading 1,200 keys into one record"
description: "A worked example of moving a paper-and-binder key system into a single record. The figures are illustrative."
date: "2026-03-10"
updated: "2026-12-27"
author: "chad-reynolds"
category: "Worked Example"
tags: ["worked example", "K-12", "boarding school", "implementation"]
---

This is a worked example, not a customer story. The school, the counts and the timings are invented.

Take a boarding school with about 1,200 keys across nine buildings, kept in binders and a shared spreadsheet that disagree with each other.

## Day 1: Set up and decide the scope

Create the encrypted database and print its recovery sheet. Without the passphrase, nothing in the file can be read.

For most schools the order is buildings and doors, then masters, then change keys, then holders.

## Day 2: Load the buildings and doors

Enter the customer, the site and the nine buildings, then [import the door list](/blog/importing-keys-and-doors) from CSV or Excel. KeyDog previews the import with row numbers and saves nothing if there is an error.

## Day 3: Record the keys you have

Enter each key's symbol, bitting and description, or import them. KeyDog checks each bitting against the keyway's spec and rejects duplicate symbols.

Where the keys belong to a system, rebuild it from the decoded keys and any pulled-cylinder pinnings. Keys that do not fit stay on record as the customer's outside keys.

![Decoded keys on the left and the levels and top master worked out from them on the right, with sample data](/img/app/recovery.png)

## Day 4: Check the picture

Use the keying matrix and the door schedule to find doors with no key recorded and keys that open nothing.

Print the door schedule, the cutting list and a pinning sheet for any cylinder you plan to re-key.

## Weekend: Issue and return

Issue keys to staff, contractors and vendors, with a receipt for each. Keys on a ring go out as one unit. Keys that are already out can be imported from a spreadsheet.

## After the first month

- Record every return and loss the same day.
- Check the overdue report each week.
- Check the audit log before any report to the board.
