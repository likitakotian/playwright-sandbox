import { encryptText } from '../utils/crypto';

const plain = process.argv[2]; // e.g. "admin123"
if (!plain) {
  console.error('Provide a value to encrypt');
  process.exit(1);
}

const encrypted = encryptText(plain);
console.log('Encrypted:', encrypted);


//npx ts-node scripts/encrypt-env.ts "admin123"