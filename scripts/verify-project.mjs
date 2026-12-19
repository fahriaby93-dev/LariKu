
import fs from 'node:fs';
import path from 'node:path';

const requiredFiles = [
  'capacitor.config.json',
  'package.json',
  'package-lock.json',
  'www/index.html',
  'scripts/android-permissions.mjs',
];

const missing = requiredFiles.filter(file =>
  !fs.existsSync(path.resolve(file))
);

if (missing.length > 0) {
  console.error('Missing required files:');
  missing.forEach(file => console.error(`- ${file}`));
  process.exit(1);
}

console.log('LARIKU project verification passed.');
