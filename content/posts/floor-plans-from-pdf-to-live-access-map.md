---
title: "Floor Plans in KeyDog: From Image to Key Map"
description: "Most facilities teams have building plans in a drawer or a PDF. KeyDog stores the plan with the records, places each door on it, and shows every key that opens a door when you click it."
date: "2026-01-27"
hero: "/img/blog/floor-plans-from-pdf-to-live-access-map.png"
author: "connor-fiatal"
category: "Feature"
tags: ["floor plans", "feature", "doors"]
---

Ask a facilities director which key opens a particular room and you will often get a walk to the building, a look at the door, and a guess. The plan that would answer the question is usually in a drawer, or a PDF nobody can find.

KeyDog's floor plan screen puts the plan next to the records. You load the image once, place the doors on it, and then clicking a door shows the keys that open it.

## Load the plan

Floor plans are stored inside the encrypted database, not as loose files, so they travel with the backups and the client file. Load an image of the floor from the building's drawings. Scan a paper plan at a readable resolution, or export one from a PDF.

Each plan belongs to a building and a floor. A building with several floors gets one plan per floor.

## Place the doors

Doors are placed by clicking the plan where the door is. The door comes from the door schedule, so the record and the plan refer to the same door. A door can appear on one plan only, which keeps the question "where is this door" unambiguous.

Placing doors takes a while for a large building. It is worth doing once, carefully, because the placement is what makes the map useful later.

## Read the map

Click a door marker and KeyDog lists every key that opens it: the key on the cylinder, and the master keys above it in the hierarchy. The list uses the same cylinder records as the door schedule, so a rekey or a new cylinder shows up on the map the next time you look.

This is the answer to the question that started this post. A new custodian can find a door without knowing the building's numbering, and a lost key can be traced to the doors it opens from the same screen.

## What the map does not do

- **It is not a live door status.** KeyDog records what keys open a door. It does not know whether a door is locked, open or propped right now, and it does not connect to access control hardware.
- **It shows the plan you loaded.** An out-of-date plan gives an out-of-date map. Re-load the plan when a wall moves.
- **It is only as good as the placement.** Doors placed in the wrong room give confident wrong answers. Walk the building after placing the doors.

## A practical order

1. Load the plans for one building.
2. Confirm the door schedule for that building is complete.
3. Place the doors on each floor.
4. Click through a sample of doors and check the keys against the cylinders in the field.
5. Repeat for the next building.

Start with the buildings where a lost key would hurt most. The map is most valuable when it is needed in a hurry.
