import crypto from 'crypto';
import fs from 'fs';

const algorithm = 'aes-256-cbc';
const key = crypto.scryptSync('my_super_secret_key', 'salt', 32);
const iv = crypto.randomBytes(16);

const secret = JSON.stringify({
  BASE_URL: 'https://opensource-demo.orangehrmlive.com',
  USERNAME: 'Admin',
  PASSWORD: 'admin123',
});

const cipher = crypto.createCipheriv(algorithm, key, iv);
let encrypted = cipher.update(secret, 'utf8', 'hex');
encrypted += cipher.final('hex');

fs.writeFileSync('secrets.enc', JSON.stringify({ iv: iv.toString('hex'), data: encrypted }));
console.log('Secrets encrypted!');
