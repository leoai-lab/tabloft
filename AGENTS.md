# AGENTS.md

This repository contains TabLoft, a derivative Chrome extension based on Tab Out by Zara Zhang.

## Ground Rules

- Preserve attribution to the original Tab Out project.
- Preserve the MIT license notice.
- Keep the extension local-first by default.
- Do not add analytics, remote logging, remote scripts, Google Fonts, or third-party favicon APIs without explicit user approval and documentation.
- Prefer small, reviewable changes.

## Local Install

Use Chrome Developer mode and load the `extension/` folder as an unpacked extension.

## Verification

Before presenting changes:

- Validate `extension/manifest.json` as JSON.
- Run `node --check extension/app.js`.
- Search for unexpected network APIs such as `fetch`, `XMLHttpRequest`, `sendBeacon`, or `WebSocket`.
