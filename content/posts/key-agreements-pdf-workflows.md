---
title: "Key Control Agreements: Recording Who Signed and What They Agreed"
description: "What goes in a key control agreement, why the signer and the date matter, and what KeyDog records about it."
date: "2026-04-07"
hero: "/img/blog/key-agreements-pdf-workflows.png"
author: "connor-fiatal"
category: "Feature"
tags: ["key agreements", "key control", "policy", "documentation"]
---

Many restricted keyways require a signed key control agreement naming who may order keys for a system.

## What an agreement records

1. **Which system is it for?** The factory system number, and the customer's name for the system.
2. **Who may order?** The authorized signers, with their names and roles.
3. **When was it signed?** The signing date, not the date it was entered.
4. **Where is the signed document?**
5. **What changed since?** Any new or revoked signer, and the date of each change.

## What KeyDog records

KeyDog stores each agreement against the key system it covers:

- the factory system number,
- the authorized signers,
- the signing date and an optional expiry date,
- the version of the terms that was signed, and
- a document reference.

For a restricted keyway, KeyDog refuses an order unless the system has an authorized signer and a signed agreement that has not expired.

## A practical checklist

- Before the first restricted order, confirm the signer is current and the agreement is signed.
- Enter the signing date, the expiry date and the factory system number.
- Keep the signed copy, and put its location in the document reference.
- Review signers each year.
- When an authorized signer leaves, record the change the same day.
