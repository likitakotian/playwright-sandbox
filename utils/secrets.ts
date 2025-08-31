import crypto from 'crypto';
import fs from 'fs';

const algorithm = 'aes-256-cbc';
const key = crypto.scryptSync('my_super_secret_key', 'salt', 32);

export function getSecrets() {
  const encryptedFile = JSON.parse(fs.readFileSync('secrets.enc', 'utf-8'))};
