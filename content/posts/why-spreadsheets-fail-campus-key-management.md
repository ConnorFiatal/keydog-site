---
title: "Why Spreadsheets Fail for Key Systems"
description: "Every shop and every facilities team starts with a spreadsheet for keys. Here is where it breaks down, what a key record needs to do instead, and how to tell whether a tool does it."
date: "2025-11-04"
author: "chad-reynolds"
category: "Industry"
tags: ["key control", "facilities management", "spreadsheets"]
---

Almost every key system starts in a spreadsheet. It is free, everyone can open it, and for the first fifty keys it works. A locksmith keeps a master list of bittings. A facilities office keeps a list of who has what. Then the system grows, and the spreadsheet starts to lie.

This post looks at where that happens, and what a key record needs to do.

## Where it breaks

**Two copies disagree.** The bittings sheet says one thing, the issue sheet says another, and the lock says a third. Nobody knows which to trust, so people trust whichever one they remember.

**Nothing enforces a rule.** A spreadsheet will happily accept a bitting that breaks the spec for the keyway, a symbol that already belongs to another key, or a master that opens a door it should not. Those mistakes are found when a key is cut, or when a lock refuses it.

**Changes leave no trace.** When a value is overwritten, the old one is gone. You cannot tell who changed a bitting, when, or why. An audit becomes a day of guessing.

**Two people cannot edit it at once.** Someone saves a copy, someone else saves a different copy, and the merge is done by hand.

**It does not answer the questions that matter.** "Which doors does this master open?" "If this key is lost, what has to be rekeyed?" "Which keys are with people who no longer work here?" Each question needs a different sheet, joined by hand, and by the time the answer is ready it is out of date.

## What a key record needs to do

A tool that replaces the spreadsheet should:

1. **Hold the design and the records in one place.** The bittings, the hierarchy, the doors, the holders and the issue history should all refer to the same keys.
2. **Check the rules as you enter data.** Depth limits, the MACS rule, and symbol uniqueness should be enforced by the tool, not remembered by the person typing.
3. **Keep history.** Changes should be recorded, with who made them and when. Old values should not disappear.
4. **Answer the common questions directly.** Which doors a key opens, who holds a key, and what a lost key puts at risk should each take one step.
5. **Give the data back.** Exports to CSV and Excel, and a file you can read without the software, so your records do not depend on the vendor.

## How to check a tool

Ask it to do three things with your own data before you commit:

- Import a list with a deliberate error and see whether it tells you the row.
- Change a bitting and see whether the old value is still recorded.
- Ask which doors a master opens. If the answer takes more than a minute, your records will be harder to use in an emergency.

## Where a spreadsheet still helps

A spreadsheet is still good for a quick calculation, a one-off comparison, or a list you hand to someone else. Keep it for that. The key record itself belongs in a tool that enforces its rules and keeps its history.

KeyDog is one such tool, built for locksmiths who design systems and for facilities teams who hold them. It keeps the design, the pinning, the records and the custody trail in one encrypted database, and it can export everything to open formats if you ever need to leave.
