---
title: "Worked example: three key lists, one record"
description: "A worked example of combining a key tracker, a door list and a set of paper sign-out sheets into one record. Illustrative, not a customer story."
date: "2026-05-19"
hero: "/img/blog/customer-story-school-district-consolidation.png"
author: "chad-reynolds"
category: "Customer Story"
tags: ["worked example", "K-12", "school district", "consolidation"]
---

This is a worked example, not a customer story. The district and its numbers are invented to show what merging separate lists involves.

A school district keeps three lists. A key tracker holds the keys it has issued. A door list lives in a spreadsheet that was last updated two years ago. Paper sign-out sheets sit in each school office. None of them agree.

## Start with the question you need answered

Before importing anything, decide what the single record must answer. For this district it was: which keys does each person hold, and which doors does each key open? Anything not needed for those questions can wait.

## Load the doors first

Doors are the stable part. Import the door spreadsheet with the CSV import. The preview shows each row and stops on errors, so a bad row does not reach the record. Fix the file and run the import again; re-importing doors is safe.

## Match the keys to the doors

The key tracker has symbols and holders. The door list has cylinders. Connecting them is the slow part, because it needs someone to check each cylinder against the key that opens it. Keys with no matching door become a list to investigate, not a reason to drop them.

## Put the sign-outs in one place

Each sign-out sheet is a set of issues and returns. Enter them as holder records and issue or return events, with the date on the sheet. Mark any line that cannot be read, rather than guessing. An unreadable line is still a fact about the record.

## Retire the old lists, but keep them

Once the record matches the physical keys, the old lists can be retired. Keep copies. The original spreadsheets are evidence of what was known at the time, and an auditor may ask for them.

## What changes afterwards

Holders and their keys are on one screen. Overdue keys show in the same place as the desk. The audit log records every change after the import, so the record shows who did what and when.

The main lesson of this example is that consolidation is a matching exercise. The software can hold the result, but someone has to confirm each match against the lock.
