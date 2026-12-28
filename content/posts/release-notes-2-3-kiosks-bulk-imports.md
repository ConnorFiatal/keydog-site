---
title: "Feature notes: importing keys and doors with a preview"
description: "How KeyDog's CSV and Excel imports work: the preview, the column names it understands, and what re-importing does."
date: "2026-02-10"
hero: "/img/blog/release-notes-2-3-kiosks-bulk-imports.png"
author: "diego-guisande"
category: "Release Notes"
tags: ["release notes", "import", "csv", "excel"]
---

These notes cover how KeyDog imports existing keys and doors.

## Preview before anything is saved

KeyDog reads the file and shows how many rows would be added, which would be skipped, and the row numbers of any errors. If there is any error, nothing is written.

## Column names

The importer recognises common header names, so "Bitting" and "Key Code" map to the same field. If a column is not recognised, the preview says so.

Excel files (.xlsx) are read directly. Bittings are kept as text, so leading zeros survive the import.

## Re-importing

When you import a file again, KeyDog asks whether to update existing records. If you choose not to, existing doors are skipped and existing key symbols are rejected, so an import never silently changes a bitting.
