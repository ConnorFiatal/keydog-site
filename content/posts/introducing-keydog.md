---
title: "Introducing KeyDog: Master Key Systems, Pinning and Key Control"
description: "KeyDog is Windows software for designing master key systems, pinning cylinders, recovering inherited systems and keeping every key on record. Here is what it does, who it is for, and what it does not do yet."
date: "2026-11-16"
author: "connor-fiatal"
category: "Company"
tags: ["announcement", "master key systems", "pinning", "key control"]
---

KeyDog is a Windows program for the work that sits between a key blank and a door: designing a master key system, pinning the cylinders, recovering a system nobody has records for, and keeping track of every key that comes out of the shop.

This post explains what we built, who it is for, and where it still falls short.

## Why we built it

Most of the tools a locksmith uses for this work were built one job at a time. A generator here, a spreadsheet there, a paper binder for the keys that were handed out, and a pinning chart copied by hand. Each one works until a customer asks a question that spans two of them.

Typical questions: which doors does this master open, and what happens if it is lost? Which bittings would a new change key collide with? Who has the key that opens the server room, and when did they last sign for it?

We wanted one program that holds the design, the records and the custody trail, and that checks its own work. We also wanted the records to stay readable if we disappear, so a customer's data never depends on us to be read.

## What KeyDog does

- **Master key system design.** Choose a keyway from the spec library, enter or generate a top master, and describe the levels. KeyDog generates the keys under them using total position progression or rotating constant, and checks depth limits, MACS and progression rules as you work.
- **Analysis.** It looks for unwanted cross keys, incidental masters and ghost keys before anything is cut.
- **Pinning.** Pinning per cylinder is worked out from the keys each lock must accept, with a pin diagram and the kit's part numbers.
- **Recovery.** Paste in decoded keys and pulled-cylinder pinnings. KeyDog works out a likely structure and rebuilds it as a committed system if you agree with the reading.
- **Records and issuance.** Customers, sites, doors, cylinders, holders, rings, receipts and deposits. Every issue and return is recorded with the person who handled it.
- **Audit.** An append-only log, protected by the database itself, with a hash chain you can check from the audit screen.

Your data lives in one encrypted database file. The program can also run against a shop server, so several computers share the same records.

## Who it is for

KeyDog is built for two kinds of user:

- **Locksmith shops** that design and cut systems for customers, and need the design, the pinning and the records to agree.
- **Facilities teams** at schools, colleges, hospitals and government sites that hold the keys for their own buildings and need to know who has what.

If you only have a dozen keys and three doors, a labelled cabinet and a sign-out sheet may still serve you well.

## What it does not do yet

We would rather you hear this from us than find it out later.

- **Windows only.** There is no Mac version.
- **Pin tumbler cylinders only.** Sidelocks, disc, dimple and high-security hardware each need their own geometry, and most of them are not in the program.
- **No interchangeable core pinning** (SFIC or LFIC).
- **The hosted edition is in development.** The shop server is the multi-computer option today.
- **Some manufacturer data is unverified.** Only the Schlage SC1 six-pin specification has been checked against the manufacturer's own sheet. The other specs are marked as unverified in the library.

## How to start

KeyDog is sold per customer and per edition, and pricing depends on how you work. [Tell us about your shop or campus](/sales) and we will send a quote and the installer. Questions before that are welcome at [support](/support).

Thanks for reading.
