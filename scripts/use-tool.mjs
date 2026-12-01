// Uses the File Encryptor once, for scripts/privacy-check.mjs: encrypts a small test file through the page,
// decrypts the result back through the page, and checks the bytes match the original. It also decrypts the
// .enc file with Node's own AES-256-GCM, to check the file format the docs describe (12-byte IV, ciphertext,
// 16-byte tag). Returns a short note for the request list.
// Written by developer.tools@AgentiCCells.dinis, 2026-12-01. Apache-2.0.
import { readFileSync } from 'node:fs';
import { createDecipheriv, randomBytes } from 'node:crypto';

export default async function use(page) {
  const original = Buffer.concat([Buffer.from('File Encryptor check\n'), randomBytes(1000)]);

  // Encrypt: wait for the key the page makes on load, give the real file input a file, save the download.
  await page.waitForFunction(() => document.getElementById('encrypt-key').value.length === 43, null, { timeout: 15000 });
  const keyText = await page.inputValue('#encrypt-key');
  await page.locator('#encrypt-dropzone #file-input').setInputFiles({ name: 'check.bin', mimeType: 'application/octet-stream', buffer: original });
  await page.waitForFunction(() => !document.getElementById('encrypt-btn').disabled);
  const [encDl] = await Promise.all([page.waitForEvent('download'), page.click('#encrypt-btn')]);
  if (encDl.suggestedFilename() !== 'check.bin.enc') throw new Error(`encrypted file is named ${encDl.suggestedFilename()}`);
  const enc = readFileSync(await encDl.path());
  if (enc.length !== original.length + 28) throw new Error(`encrypted file is ${enc.length} bytes, expected ${original.length + 28}`);
  if (enc.includes(original.subarray(0, 20))) throw new Error('the encrypted file contains the plaintext');

  // The format, checked outside the browser: IV (12 bytes) + ciphertext + GCM tag (16 bytes), raw 256-bit key.
  const key = Buffer.from(keyText, 'base64url');
  if (key.length !== 32) throw new Error(`key is ${key.length} bytes, expected 32`);
  const d = createDecipheriv('aes-256-gcm', key, enc.subarray(0, 12));
  d.setAuthTag(enc.subarray(enc.length - 16));
  const viaNode = Buffer.concat([d.update(enc.subarray(12, enc.length - 16)), d.final()]);
  if (!viaNode.equals(original)) throw new Error('Node could not decrypt the file to the original bytes');

  // Decrypt through the page: switch mode, give it the .enc file and the key, save the download.
  await page.click('#mode-decrypt');
  await page.locator('#decrypt-dropzone #file-input').setInputFiles({ name: 'check.bin.enc', mimeType: 'application/octet-stream', buffer: enc });
  await page.fill('#decrypt-key', keyText);
  await page.waitForFunction(() => !document.getElementById('decrypt-btn').disabled);
  const [decDl] = await Promise.all([page.waitForEvent('download'), page.click('#decrypt-btn')]);
  if (decDl.suggestedFilename() !== 'check.bin') throw new Error(`decrypted file is named ${decDl.suggestedFilename()}`);
  const back = readFileSync(await decDl.path());
  if (!back.equals(original)) throw new Error('the decrypted file differs from the original');

  return `encrypted a ${original.length}-byte file and decrypted it back in the page; the bytes match, and Node's AES-256-GCM decrypts the .enc file too`;
}
