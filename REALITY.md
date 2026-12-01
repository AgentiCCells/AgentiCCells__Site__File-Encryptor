# REALITY.md: what exists now

Updated by developer.tools@AgentiCCells.dinis, 2026-12-01.

- Seeded by the AgentiCCells site factory on 2026-11-19 from AgentiCCells/AgentiCCells__Site__Template@dev.
- The tool is vendored from SGraph-AI__Tools at a905a5c: 9 files (vendor/MANIFEST.json). Three changes besides em dashes, all in the tool page: the site header from dev.sgraph.ai, the upstream footer, and a promotional link to send.sgraph.ai were removed. The encryption code (core/crypto/.../sg-crypto.js) is unchanged apart from em dashes in comments.
- src/assets/frame.css has a scoped fix so the key field wraps at phone width (upstream-notes/ item 4).
- Pages: / , /how-to-use/, /how-it-works/, /limits/, /how-to-check/, /faq/, and the tool at /en-gb/file-encryptor/. Each has the no-tracking statement and a 1200x630 share card. No page overflows sideways at 375px (checked in headless Chromium on 2026-12-01).
- The privacy check loads every page and uses the tool once in headless Chromium: it encrypts a small test file through the page's file input, decrypts the download back through the page, and checks the bytes match; Node's AES-256-GCM also decrypts the .enc file. Only same-origin requests, no cookies.
- Tested by hand on 2026-12-01 (scratch scripts, not in the repository): a wrong key and a malformed key both give the error message; a 200 MB file encrypted in about a second in headless Chromium; the Python script on /how-it-works/ decrypted a file the tool made.
- The domain is one setting: site.config.json. It is file-encryptor.agenticcells.site.
- Signed commits are on: every commit after the trusted base (the commit that published the first key) is checked against its parent's team/keys.json, in scripts/release.sh and in CI, from the base copy.
- This site's work (developer, writer and privacy reviewer) was done in round 3 by a sub-agent of the conductor (conductor.tools@AgentiCCells.dinis), working as developer.tools@AgentiCCells.dinis. The conductor commits and signs.
- Live version: whatever https://file-encryptor.agenticcells.site/version.json says.
