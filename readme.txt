# Meme Trading Card Lab

## Overview

In this lab, you will design and build a custom Meme Trading Card. This project focuses on building a detailed UI component—the building blocks of modern web interfaces like product listings, profile previews, and dashboard widgets.

## Project Constraints

To practice layout discipline and content prioritization, your card must adhere to these dimensions:

- **Width:** Fixed at 350px.
- **Height:** Determined by the content.

## Required Features

Your card must include the following structural elements:

- **Title:** The name of the meme.
- **Image:** A clear visual representation.
- **Description:** Short flavor text or a quote.
- **Stats Section:** At least 2–3 attributes (e.g., Virality, Chaos, Relatability).
- **Rarity Badge:** A visual indicator (e.g., Common, Rare, Legendary).
- **Footer:** Metadata such as card number or creator credit.

---

## Suggested HTML Structure

Outline your nesting before styling to ensure a clean layout:

- **Card Container** (.card)
  - **Header** (.rarity-badge)
  - **Main Image** (.meme-image)
  - **Info Section** (.card-body)
    - Title (.meme-title)
    - Description (.flavor-text)
  - **Stats Grid** (.stats-container)
  - **Footer** (.metadata)

---

## Design Goals

- **Visual Hierarchy:** Use font weights and sizes to make the title and rarity stand out.
- **Consistent Spacing:** Use uniform padding and margins to prevent a cluttered look.
- **Asset Control:** Use `object-fit: cover;` to ensure images stay proportional within the card.

---

## Stretch Goals

- **Hover Effects:** Add a scale or glow effect when the mouse enters the card.
- **Animations:** Use `@keyframes` for a "shimmer" or "foil" effect on Rare cards.
- **Theming:** Create different color schemes based on the rarity badge.
- **JavaScript:** Add a "Flip" button to show more details on the back of the card.

## Final Reminder

This lab is about **intentional design**. In a small 350px space, every pixel counts. Focus on alignment and readability first, then add the personality and humor that makes a meme a meme.