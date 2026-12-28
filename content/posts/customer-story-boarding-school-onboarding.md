---
title: "Worked example: loading 1,200 keys into one record"
description: "A worked example of moving a paper-and-binder key system into a single record, one building at a time. The figures are illustrative."
date: "2026-03-10"
hero: "/img/blog/customer-story-boarding-school-onboarding.png"
author: "chad-reynolds"
category: "Customer Story"
tags: ["worked example", "K-12", "boarding school", "implementation"]
---

This is a worked example, not a customer story. The school, the counts and the timings below are invented to show the steps. Use it as a plan to adapt, not as a result to quote.

Take a boarding school with about 1,200 keys across nine buildings, kept in binders and a shared spreadsheet. Nobody trusts the spreadsheet, and the binders disagree with each other.

## Day 1: Set up and decide the scope

Create the encrypted database and print its recovery sheet. Keep the passphrase somewhere two people can reach. Without it, nothing in the file can be read.

Decide what goes in first. For most schools that is the buildings and doors, then the masters, then the change keys. Holders and issue records can follow once the keys are settled.

## Day 2: Load the buildings and doors

Enter the customer, the site and the nine buildings. Import the door list from a spreadsheet using the CSV import. KeyDog shows a preview with row numbers and stops on any error, so you can fix the file and run it again. Re-importing a corrected file is safe for doors.

## Day 3: Record the keys you have

For keys already cut, enter the symbol, bitting and description, or import them from a CSV. KeyDog checks each bitting against the spec for the keyway, and it warns when a key's symbol already exists for the customer.

Where the keys belong to a system, the best route is to rebuild it from the decoded keys and any pulled-cylinder pinnings, then review the reading before saving. Keys that do not fit the reading stay on record as the customer's outside keys.

## Day 4: Check the picture

Run the keying matrix and the door schedule. Look for doors with no key recorded and keys that open nothing. Each gap becomes a task: find the key, find the cylinder, or accept that the door is outside the system.

Print the packet: door schedule, cutting list and a pinning sheet for any cylinders you plan to re-key.

## Weekend: Issue and return

Issue keys to holders at the desk, with a receipt for each. Holders include staff, contractors and vendors, and each issue records the date, the due-back date and the person who handed it over. Keys on a ring go out as one unit.

## After the first month

The record is only useful if it stays current. A short routine helps:

- Every return and loss is recorded the same day.
- The overdue report is checked each week.
- The audit log is checked before any report to the board.

The point of this example is the order of the work. Load what you can verify first, rebuild what is missing second, and only then start re-keying.
