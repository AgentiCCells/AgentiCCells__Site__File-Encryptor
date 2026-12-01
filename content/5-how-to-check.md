---
title: How to check: File Encryptor
description: How to check for yourself that this site sends your files and keys nowhere: the network panel, and the request list we recorded.
path: /how-to-check/
nav: How to check
order: 5
---
# How to check

You do not need to trust us. Your browser can show you every request this site makes.

## In your browser

1. Open [the tool](/en-gb/file-encryptor/).
2. Open the browser's developer tools (F12, or Cmd+Option+I on a Mac) and choose the **Network** tab. Tick **Disable cache** and reload the page.
3. Choose a file and select **Encrypt & Download**. Then switch to **Decrypt**, choose the `.enc` file, paste the key and select **Decrypt & Download**.
4. Look at the list. Every request goes to `{{DOMAIN}}`, and none is made when you choose a file, encrypt or decrypt: the work is done in the page. (Your saved files may show as `blob:` entries; those are made in the page and never leave it.)
5. In the **Application** or **Storage** tab, look under Cookies and Local Storage: there is nothing.

For a stronger check, load the tool, then switch off your network (or turn on flight mode) and encrypt and decrypt a file. It still works.

## What we recorded

Our privacy check loads every page in a headless Chromium browser, encrypts a small test file and decrypts it again through the tool, and records every request; it must pass before each release. The list below was recorded on the date shown.

{{REQUESTS}}
