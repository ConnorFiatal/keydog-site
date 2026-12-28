---
title: "What Procurement Will Ask a Key-Control Vendor About Security"
description: "The security questions universities ask key-control vendors, and where KeyDog stands on each."
date: "2026-02-24"
hero: "/img/blog/higher-ed-soc2-2026.png"
author: "connor-fiatal"
category: "Industry"
tags: ["security questionnaire", "compliance", "higher education", "procurement"]
---

Key-control software holds the bittings for every building and the record of who holds which key. Procurement teams at universities and colleges now ask how it is protected.

## The questions you will see

- Where is our data stored, and who can access it?
- Is it encrypted at rest and in transit?
- Who can see the sensitive parts, such as bittings?
- Is there an audit log, and can it be changed?
- How are backups made, tested and kept?
- What happens to our data when the contract ends?

Some ask for a third-party report, such as a SOC 2 Type II audit.

## What KeyDog does today

- **Encryption at rest.** The database and its backups are encrypted with SQLCipher.
- **Encryption in transit.** Self Hosted and KeyDog MAX require HTTPS.
- **Bitting visibility.** Users without permission see bittings redacted on every screen, report and export, and in the audit log.
- **Two-factor sign-in.** Available on Self Hosted and KeyDog MAX, and an administrator can require it for administrators.
- **Audit log.** Append-only, protected by database triggers, and [hash-chained](/blog/designing-tamper-evident-audit-trail) so that changes are visible.
- **Backups.** Encrypted and verified, with an offsite copy.
- **Separation.** On KeyDog MAX each company has its own encrypted database.
- **Data export.** Each customer exports to a documented file format and to CSV.

## What KeyDog does not have yet

- **No third-party certification.** There is no SOC 2 report, ISO certification or penetration test report.
- **No hosting attestations** for KeyDog MAX.
- **No single sign-on.**

## What to ask us

Send us your questionnaire and we will answer it line by line, marking anything we do not do.
