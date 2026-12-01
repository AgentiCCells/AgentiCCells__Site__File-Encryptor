---
title: Limits: File Encryptor
description: What the File Encryptor cannot do: a lost key cannot be recovered, whole files are held in memory, and the file name and size are not hidden.
path: /limits/
nav: Limits
order: 4
---
# Limits

## If you lose the key, the file is gone

The key is made at random by the page and shown once. The page does not store it, this site never sees it, and there is no password, recovery code or reset. Without the exact key, nobody can decrypt the `.enc` file: not you, not us, not the people who wrote the tool. Reloading the page or selecting **Regenerate** replaces the key on screen, and the old one cannot be shown again.

Copy the key and keep it somewhere safe (a password manager is a good place) **before** you delete the original file.

## File size

The page reads the whole file into your browser's memory and encrypts it in one step, so it holds several copies at once (the original, the encrypted data, and the file being saved). Very large files may fail or make the tab run out of memory. The limit depends on your device and browser; the tool sets none and does not warn you. In one test run on 1 December 2026 (a scratch script, not in this repository, so not repeatable from it), headless Chromium on a desktop computer encrypted a 200 MB file in about a second. We have not tested larger files, or phones.

## What it does not protect

- **The file name and size are not hidden.** The `.enc` file keeps the original name with `.enc` added, and is exactly 28 bytes larger than the original.
- **The key is only as safe as where you keep it.** Anyone with the key and the `.enc` file can read your file. Do not send them together.
- **The clipboard is shared.** **Copy Key** puts the key on your clipboard, where other apps can read it.
- **Your device must be safe.** If your computer or browser is compromised, files and keys on it may be too. That is true of any encryption tool.
- **The original is not deleted.** Encrypting saves a new `.enc` file; your original file stays where it was until you remove it.

## Other limits

- **No password option.** You cannot choose your own password; the key is always random.
- **One file at a time.** To encrypt a folder, make a zip file first.
- **Secure page only.** The Web Crypto API works only on HTTPS pages (or `localhost`), which this site is.
- **Only files made by this tool** (or in the same format, see [How it works](/how-it-works/)) can be decrypted. It cannot open files encrypted by other programs.
