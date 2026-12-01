# Notes for the SGraph-AI__Tools team

Changes that could go back upstream. We never push to SGraph-AI__Tools; a person passes these on.

## What this site removed, and why

1. **The site header loads from another host.** `en-gb/file-encryptor/index.html` loads `sg-site-header.js` from dev.sgraph.ai, so the page contacts a second host on every visit. Serving it from the same origin would keep the page to one host. Removed here; this site adds its own header.
2. **The upstream footer.** The `sg-site-footer` component and its links to other sites were removed because this site adds its own footer. Nothing in the tool depends on it.
3. **A promotional link in the privacy box.** "Need to share encrypted files? Try SG/Send" links to send.sgraph.ai, which is not about this tool. Removed. The subtitle's sentence "Same encryption used by SG/Send." is kept, as plain text.

## Findings in the tool

4. **The key field overflows at phone width.** In `.key-field__input-wrap` the key input and the Copy Key and Regenerate buttons stay on one line and overflow a 375px screen by about 9px. This site wraps them below 480px (`src/assets/frame.css`); `flex-wrap: wrap` on the row and `min-width: 0` on the input would fix it upstream.
5. **The key is easy to lose.** The key is made on page load and shown once. Reloading the page, closing the tab or selecting **Regenerate** replaces it with no warning, and the page never reminds the user to copy it before encrypting. A warning before Regenerate, and a reminder (or a "key copied" check) before **Encrypt & Download**, would prevent lost files.
6. **Whole files are held in memory.** `file.arrayBuffer()` and a single `crypto.subtle.encrypt` call mean the original, the ciphertext and the output copy are all in memory at once. There is no size limit or warning. A chunked format, or at least a size warning, would help with large files.
7. **The file name is not protected.** The download is named `<original name>.enc`. An option to give the download a neutral name, and to store the original name inside the encrypted data, would hide it.
8. **The format has no header.** An `.enc` file is IV (12 bytes), ciphertext and tag with no magic bytes or version. A short header would let a future version change the format and still read old files, and let the tool say "this is not an .enc file" instead of "wrong key or corrupted file".
9. **One error message for every failure.** A key that is not valid base64url, a key of the wrong length, a wrong key and a damaged file all show "Decryption failed. Wrong key or corrupted file." Telling a malformed key apart from a wrong one would help users.
10. **`importKey` accepts 128-bit and 192-bit keys.** The `length` in the import algorithm is ignored by Web Crypto for AES-GCM, so a 16- or 24-byte key imports. Checking the decoded key is 32 bytes would match the "AES-256" promise.
11. **`URL.revokeObjectURL` runs straight after `a.click()`.** In `downloadBlob`, the URL is revoked in the same task as the click. It works in current Chromium (our check uses it), but revoking it after a short delay is the safer, common pattern.
12. **No password option.** Some users will want to encrypt with a password they can remember. If added, it would need a slow key derivation (for example PBKDF2 with a high iteration count, or Argon2) and a stored salt, which would need the format header in note 8.
