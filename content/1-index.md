---
title: File Encryptor: encrypt a file with AES-256-GCM in your browser
description: Encrypt or decrypt any file with AES-256-GCM in your browser. The file and the key stay on your device and are never uploaded. No tracking, no cookies, no ads.
path: /
nav: Home
order: 1
---
# File Encryptor

Encrypt any file with AES-256-GCM in your browser, and decrypt it again later with the same key. The work is done on your device by your browser's own cryptography; the file and the key are never sent anywhere.

**[Open the tool](/en-gb/file-encryptor/)**

## What it does

- Makes a new random 256-bit key when the page opens, shown as 43 characters of text you copy and keep.
- Encrypts the file you choose with that key and saves the result as `<your file name>.enc`.
- Decrypts a `.enc` file when you give it the same key, and saves the original file.

## Before you start

**Keep the key.** The page does not store it, and nobody can recover it for you. Without the key the encrypted file cannot be opened, by you or anyone else. See [Limits](/limits/).

## What it does not do

- It does not use a password you choose. The key is random and made by the page.
- It does not send, share or store files. You move the `.enc` file and the key yourself, ideally by different routes.
- It does not hide the file name or the file's size: the `.enc` file keeps the original name and is 28 bytes larger than the original.

## Read more

- [How to use it](/how-to-use/), step by step.
- [How it works](/how-it-works/): the algorithm, the key, the file format, with links to the code.
- [Limits](/limits/): lost keys, file size and what the tool does not protect.
- [How to check](/how-to-check/) that nothing leaves your device.
- [Frequently asked questions](/faq/).

The tool comes from the open-source [SGraph-AI__Tools](https://github.com/the-cyber-boardroom/SGraph-AI__Tools) project (Apache-2.0). This site copies it at a fixed commit, removes anything that loads from another host, and adds this documentation.
