---
title: "Feature notes: importing keys and doors with a preview"
description: "How KeyDog's CSV and Excel imports work: the preview with row numbers, the dry run that stops on errors, the column names it understands, and what re-importing does."
date: "2026-02-10"
hero: "/img/blog/release-notes-2-3-kiosks-bulk-imports.png"
author: "diego-guisande"
category: "Release Notes"
tags: ["release notes", "import", "csv", "excel"]
---

Moving existing records into KeyDog is usually the first job, and the one most likely to go wrong. These notes cover how the import works today, so you know what the preview is telling you before you click OK.

## Preview before anything is saved

Every CSV import runs as a dry run first. KeyDog reads the file, applies the rules, and shows what would happen: how many rows would be added, which would be skipped, and the row numbers of any errors. If there is any error, the import stops and nothing is written.

Fix the file, run the import again, and the preview shows the new result. This keeps a half-finished import from leaving the records in a state nobody can explain.

## Column names

The importer understands common header names, so a spreadsheet from another keying program often works without editing. Headers are matched by alias, so a column called "Bitting" or "Key Code" maps to the same field. If a column is not recognised, the preview says so.

Excel files (.xlsx) are read directly. Bittings are kept as text, so leading zeros survive the import.

## Re-importing

Re-importing doors is safe. A door that already exists is matched and left alone, so you can correct a list and run it again. Keys are different: an existing key symbol is rejected rather than overwritten, so an import will not silently change a bitting you have already recorded. If a key needs to change, change it in the key record, where the change is logged.

## Known limits

- Re-importing does not yet update an existing row with corrected values. A correction means editing the row in the program. We have this on the list to change.

If an import preview shows something you do not expect, stop and check the source file before you continue. The preview is only as good as the file it reads.
