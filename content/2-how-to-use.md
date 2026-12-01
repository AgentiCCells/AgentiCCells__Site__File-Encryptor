---
title: How to use: File Encryptor
description: Step by step: encrypt a file in your browser with a random AES-256 key, keep the key safe, and decrypt the file again later.
path: /how-to-use/
nav: How to use
order: 2
---
# How to use it

## Encrypt a file

1. Open [the tool](/en-gb/file-encryptor/). It starts in **Encrypt** mode and has already made a key, shown under **Encryption Key (auto-generated)**.
2. Drop a file on the box, or select the box to choose one. The file name and size appear.
3. Save the key now. Select **Copy Key** and paste it somewhere safe, such as a password manager. Do this before you leave or reload the page: a reload makes a new key, and the old one is gone.
4. Select **Encrypt & Download**. Your browser saves the encrypted file as the original name with `.enc` added, for example `report.pdf.enc`.

You can encrypt more files with the same key while the page is open. **Regenerate** replaces the key with a new one; files you encrypted before then still need the old key.

## Decrypt a file

1. Open [the tool](/en-gb/file-encryptor/) and select **Decrypt**.
2. Drop the `.enc` file on the box, or select the box to choose it.
3. Paste the key into **Decryption Key**.
4. Select **Decrypt & Download**. Your browser saves the original file, with `.enc` taken off the end of the name. If the name does not end in `.enc`, the decrypted file keeps the same name, so save it somewhere else from the original.

If the key is wrong, or the file has been changed or damaged, the tool shows "Decryption failed. Wrong key or corrupted file." and saves nothing.

## Sending an encrypted file to someone

The tool does not send anything. Send the `.enc` file the way you usually would (email, a shared folder, a USB stick), and give the person the key by a different route, for example in person, by phone, or through a messaging app you trust. Anyone who has both can open the file. They can decrypt it on this site, or with the short script on [How it works](/how-it-works/).

## When you are done

Close the tab. The key and the files exist only in that page until you copy or save them; nothing is stored by this site.
