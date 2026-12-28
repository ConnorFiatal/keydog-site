---
title: "What Procurement Will Ask a Key-Control Vendor About Security"
description: "Universities and colleges increasingly ask security questions of any vendor that holds operational records. Here is what those questions usually cover, and an honest account of where KeyDog stands."
date: "2026-02-24"
hero: "/img/blog/higher-ed-soc2-2026.png"
author: "connor-fiatal"
category: "Industry"
tags: ["security questionnaire", "compliance", "higher education", "procurement"]
---

Procurement teams at universities and community colleges now ask questions that used to be reserved for cloud vendors. Key-control software holds the bittings for every building, who holds which key, and the record of every issue. That is operational data an attacker would want, so the questions are reasonable.

This post explains what those questions usually cover, and where KeyDog stands today. It does not claim a certification we do not hold.

## The questions you will see

Most security questionnaires ask some version of these:

- Where is our data stored, and who can access it?
- Is it encrypted at rest and in transit?
- Who can see the sensitive parts, such as bittings, and how is that controlled?
- Is there an audit log, and can it be changed?
- How are backups made, tested and kept?
- What happens to our data when the contract ends?

Some ask for a third-party report, such as a SOC 2 Type II audit. Those reports take a year or more to produce and cost real money, so a vendor that does not have one should say so plainly rather than offer a letter that looks like one.

## What KeyDog does today

- **Encryption at rest.** The database is encrypted with SQLCipher. It opens only with the passphrase, and the passphrase has no recovery. A lost passphrase means lost records, so the program asks you to print a recovery sheet when you create a database.
- **Roles and bitting visibility.** Users without permission to view bittings see them redacted on every screen, report and export, and the audit log is redacted the same way.
- **Audit log.** Append-only, protected by database triggers, and chained so that changes are visible. The chain is explained in our post on the audit trail.
- **Backups.** Encrypted, verified and pruned, with an offsite copy to any folder you choose.
- **Data export.** Each customer exports to a documented file format, and every list exports to CSV.
- **Self Hosted and KeyDog MAX.** For several computers, the server enforces sign-in, roles and the audit log, and requires HTTPS. On KeyDog MAX each company has its own instance and database.

## What KeyDog does not have yet

- **No third-party certification.** There is no SOC 2 report, no ISO certification, and no penetration test report at the time of writing. We have reviewed our own code, and we have a list of known gaps.
- **No hosting attestations.** KeyDog MAX has no third-party report on hosting, data centres or provider controls yet. Ask us for the current details.
- **No single sign-on** on Self Hosted or KeyDog MAX today.

## What to ask us

If a procurement team sends a questionnaire, send it to us and we will answer it line by line, marking anything we do not do. A short, honest answer is more useful to a security team than a long one that overstates what is in place.

If your questionnaire asks for a certificate we do not hold, tell us what the goal is. Often the underlying concern, such as who can see bittings or what happens to data on exit, can be answered with evidence from the product.
