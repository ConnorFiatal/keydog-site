---
title: "Inside the Design: Where KeyDog Keeps Your Records"
description: "How KeyDog stores your records on one PC, on your own server with Self Hosted, and on ours with KeyDog MAX."
date: "2026-03-24"
updated: "2026-12-27"
author: "diego-guisande"
category: "Feature"
tags: ["architecture", "data", "storage", "isolation"]
---

KeyDog keeps each company's records in an encrypted database of their own. This post explains how that works in each edition.

## One database file

The database is SQLite, encrypted with SQLCipher. The records, the audit log and the backups all use the same kind of file.

A shop's customers are separate records inside that file, and every query is filtered by customer.

## Desktop: one PC

The database is a file on your computer, and you choose where it lives. Scheduled backups go to a folder you pick. Use a network or cloud-synced folder for an offsite copy, and check who can access it.

## Self Hosted: several computers on your server

Your server holds the database and the desktop program connects to it over HTTPS. The server checks each request against the signed-in user's role, so a modified desktop program cannot read bittings it has no right to see.

Backups run from the server, with an optional offsite copy.

To move from a single PC, the server copies your database, including its audit history, and leaves the original file unchanged.

## KeyDog MAX: run by us

KeyDog MAX is the same server, run by us. Each company gets its own database file, encrypted with its own key. We handle updates and backups.

Your computers connect from any location with a company code and no VPN. You can take your records out as documented client files and CSV.

## Which one to choose

- **One computer:** Desktop.
- **Several computers, on your own hardware:** Self Hosted.
- **Several computers or locations, with no server to run:** KeyDog MAX.
