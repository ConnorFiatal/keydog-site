---
title: "Importing Keys and Doors from a Spreadsheet"
description: "What KeyDog can import from CSV and Excel, the order to do it in, and how to fix the errors the preview shows."
date: "2026-02-10"
updated: "2026-12-27"
author: "diego-guisande"
category: "Feature"
tags: ["import", "csv", "excel", "getting started"]
---

KeyDog imports keys, doors and people from CSV or Excel files, and shows a preview before anything is saved.

## What you can import

| File | Needs at least | Notes |
| --- | --- | --- |
| Keys | A bitting column | Each bitting is checked against the keyway's spec |
| Doors | A door name | Can include the building, floor, room, cylinder type and key |
| Keys already out | A key symbol, and a holder name or employee ID | Keeps the real issue and due dates |
| Door hardware | A door name | Itemised hardware for each door |

KeyDog also imports people rosters, factory bitting lists and key cabinet logs.

## The order to do it in

1. Create the customer and the site.
2. Import the keys.
3. Import the doors. If your door list names the key for each door, that key has to be on record first.
4. Import the keys already out. KeyDog can add missing people from this file.

If the keys belong to a master key system with no records, rebuild the system in Recovery first.

## Column names

KeyDog recognises common header names. "Bitting", "Cuts" and "Key Code" all map to the bitting, and "Door No", "Opening" and "Name" all map to the door name.

A column it does not recognise is ignored, so check a few records after the first import.

In Excel, format the bitting column as text so that leading zeros are kept.

## Reading the preview

The preview shows how many rows would be added, which would be skipped, and the row number of each problem. If any row has an error, nothing is written.

Common errors:

- **The symbol is already used.** The customer already has a key with that symbol.
- **The bitting breaks the spec.** It has the wrong number of cuts, or a depth the keyway does not have.
- **No key with that symbol.** The door or issue row names a key that is not on record.

## Importing again

For keys and doors, KeyDog asks whether to update existing records.

- **If you do not update,** existing doors are skipped and existing key symbols are reported as errors.
- **If you update,** existing records take the values in the file. An import cannot change the bitting of a key that belongs to a system.

Keys already out can be imported twice safely. Rows that match a key already out to that person are skipped.
