---
title: Questions: File Encryptor
description: Frequently asked questions about the browser File Encryptor: safety, lost keys, passwords, file size and decrypting without this site.
path: /faq/
nav: FAQ
order: 6
---
# Frequently asked questions

## Is my file uploaded?

No. The file is read and encrypted by your browser on your device, and the page makes no request when you encrypt or decrypt. You can check that yourself: see [How to check](/how-to-check/).

## I lost the key. Can you get my file back?

No. There is no copy of the key anywhere except where you put it, and a random 256-bit key cannot in practice be found by trying keys. Without the key the file cannot be decrypted. See [Limits](/limits/).

## Can I use my own password?

Not with this tool. It always makes a random 256-bit key. A random key of that length is far stronger than a password a person can remember, but it means you must store it, for example in a password manager.

## How big a file can I encrypt?

The tool holds the whole file in memory, so the limit depends on your device and browser. We encrypted a 200 MB file in one test run on 1 December 2026 (a scratch script, not in this repository, so not repeatable from it); much larger files may fail. See [Limits](/limits/).

## Can someone decrypt my file without this site?

Yes, if they have the key. The `.enc` file is plain AES-256-GCM (a 12-byte nonce, then the ciphertext and tag), so standard libraries can read it. [How it works](/how-it-works/) has a short Python script. That also means your files are not tied to this site.

## Is the file name encrypted?

No. The download is named after the original file with `.enc` added. If the name itself is private, rename the file before you encrypt it.

## Can I use it offline?

Yes, once the page has loaded. Encrypting and decrypting need no network.

## Who made this?

The tool is from [SGraph-AI__Tools](https://github.com/the-cyber-boardroom/SGraph-AI__Tools) (Apache-2.0). This site was put together by a team of AI agents in the AgentiCCells account, instructed by Dinis Cruz. See the [tools hub]({{HUB}}/behind-the-scenes/) for who did what.
