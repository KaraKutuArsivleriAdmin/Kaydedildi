/**
 * Client-Side AES-256-CBC Log Decryptor (OpenSSL Compatible)
 * Usage: node decrypt.js <base64_ciphertext> <passphrase>
 */
const crypto = require('crypto');

function decryptLog(base64Ciphertext, passphrase) {
  const raw = Buffer.from(base64Ciphertext.trim(), 'base64');
  if (raw.slice(0, 8).toString('utf8') !== 'Salted__') {
    throw new Error('Invalid OpenSSL Salted format');
  }
  const salt = raw.slice(8, 16);
  const ciphertext = raw.slice(16);

  let d = Buffer.alloc(0);
  let block = Buffer.alloc(0);
  const passBuf = Buffer.from(passphrase, 'utf8');

  while (d.length < 48) {
    block = crypto.createHash('md5').update(Buffer.concat([block, passBuf, salt])).digest();
    d = Buffer.concat([d, block]);
  }

  const key = d.slice(0, 32);
  const iv = d.slice(32, 48);
  const decipher = crypto.createDecipheriv('aes-256-cbc', key, iv);
  return Buffer.concat([decipher.update(ciphertext), decipher.final()]).toString('utf8');
}

module.exports = { decryptLog };
