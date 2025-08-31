import * as crypto from 'crypto';

const algorithm = 'aes-256-cbc';

// Store your key and iv securely. Never hard-code in code!
const key = crypto.randomBytes(32); // Replace with your 32-byte (256 bits) key
const iv = crypto.randomBytes(16);  // Replace with your 16-byte IV

export function encrypt(text: string): string {
  const cipher = crypto.createCipheriv(algorithm, key, iv);
  let encrypted = cipher.update(text, 'utf-8', 'hex');
  encrypted += cipher.final('hex');
  // Return IV + encrypted text for future decryption
  return iv.toString('hex') + ':' + encrypted;
}

export function decrypt(data: string): string {
  const [ivHex, encryptedText] = data.split(':');
  const ivBuffer = Buffer.from(ivHex, 'hex');
  const decipher = crypto.createDecipheriv(algorithm, key, ivBuffer);
  let decrypted = decipher.update(encryptedText, 'hex', 'utf-8');
  decrypted += decipher.final('utf-8');
  return decrypted;
}
