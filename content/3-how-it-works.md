---
title: How it works: File Encryptor
description: How the File Encryptor uses AES-256-GCM from the Web Crypto API, how the key is made and written, and the exact .enc file format, with links to the code.
path: /how-it-works/
nav: How it works
order: 3
---
# How it works

The cryptography is in one short JavaScript file, [sg-crypto.js](/core/crypto/v1/v1.0/v1.0.0/sg-crypto.js) (155 lines). The page that uses it is [the tool page](/en-gb/file-encryptor/) itself: its script is at the end of the page source. The file picker is a small component, [sg-upload-dropzone.js](/components/upload-dropzone/v1/v1.0/v1.0.0/sg-upload-dropzone.js). Your browser runs all of it; you can read it in full.

## The algorithm

AES in GCM mode with a 256-bit key (AES-256-GCM), from your browser's Web Crypto API (`crypto.subtle`). GCM both encrypts the file and adds a 16-byte authentication tag, so a wrong key, or any change to the encrypted file, makes decryption fail instead of giving you damaged data. The tool uses no additional authenticated data.

## The key

- When the page opens, it asks the browser for a new random AES-GCM key: `crypto.subtle.generateKey({ name: 'AES-GCM', length: 256 }, true, ['encrypt', 'decrypt'])`. The browser makes it from its own secure random number source.
- The key is exported as its raw 32 bytes and written as unpadded base64url text (the letters A to Z and a to z, digits, `-` and `_`): 43 characters. That is what the page shows and what **Copy Key** copies.
- There is **no password and no key derivation**. The text you copy is the key itself, not something a key is made from. That is why it is long and random, and why it cannot be guessed or reset.
- To decrypt, the page turns the pasted text back into bytes (spaces at either end are ignored) and imports it as an AES-GCM key.
- The key is kept only in the page's memory. The page does not save it in cookies, local storage or anywhere else, and does not send it anywhere.

## The .enc file format

The tool writes no header, no version and no metadata. An `.enc` file is three parts, one after another:

1. **IV (nonce):** 12 random bytes, new for every file encrypted.
2. **Ciphertext:** the same length as your original file.
3. **Authentication tag:** 16 bytes. (Web Crypto adds the tag to the end of the ciphertext.)

So an `.enc` file is always exactly 28 bytes larger than the original. The original file name is not inside the file: the download is named `<name>.enc`, and decrypting takes `.enc` off the name.

## Decrypting without this site

Because the format is plain AES-256-GCM, other tools can read it. For example, in Python with the `cryptography` package:

```
import base64
from cryptography.hazmat.primitives.ciphers.aead import AESGCM

key_text = "paste the 43-character key here"
key = base64.urlsafe_b64decode(key_text + "=" * (-len(key_text) % 4))
data = open("report.pdf.enc", "rb").read()
plain = AESGCM(key).decrypt(data[:12], data[12:], None)
open("report.pdf", "wb").write(plain)
```

We ran this script on a file encrypted by the tool on 1 December 2026 and it gave back the original. The automatic check that runs before each release (scripts/use-tool.mjs) also decrypts the tool's output with Node's own AES-256-GCM.

## Reading and saving files

The page reads the whole file into memory (`file.arrayBuffer()`), encrypts or decrypts it in one step, and saves the result by making a file in the page (a `Blob`) and downloading it. Nothing is uploaded. Copy uses your browser's clipboard.

## What we changed

The page is copied from SGraph-AI__Tools at commit `a905a5c`. The encryption code is unchanged apart from em dashes in its comments. Every change we made:

{{CHANGES}}
