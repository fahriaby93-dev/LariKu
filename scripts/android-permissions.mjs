
import fs from 'node:fs';

const manifestPath = 'android/app/src/main/AndroidManifest.xml';

if (!fs.existsSync(manifestPath)) {
  throw new Error(`Android manifest not found: ${manifestPath}`);
}

let manifest = fs.readFileSync(manifestPath, 'utf8');

const permissions = [
  'android.permission.ACCESS_FINE_LOCATION',
  'android.permission.ACCESS_COARSE_LOCATION',
  'android.permission.RECORD_AUDIO',
  'android.permission.VIBRATE',
  'android.permission.WAKE_LOCK',
];

for (const permission of permissions) {
  const entry = `<uses-permission android:name="${permission}" />`;
  if (!manifest.includes(permission)) {
    manifest = manifest.replace(
      '<manifest',
      `<manifest`
    ).replace(
      '<application',
      `${entry}\n    <application`
    );
  }
}

fs.writeFileSync(manifestPath, manifest);
console.log('Android permissions configured.');
