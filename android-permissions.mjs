// Declares the Android permissions that the existing web app's browser APIs need.
// Run after `npx cap add android`. Idempotent. Does not touch application code.
import fs from 'node:fs';
const p = 'android/app/src/main/AndroidManifest.xml';
let s = fs.readFileSync(p, 'utf8');
const perms = [
  'ACCESS_FINE_LOCATION',   // navigator.geolocation (GPS)
  'ACCESS_COARSE_LOCATION', // required alongside FINE on Android 12+
  'VIBRATE',                // navigator.vibrate
  'RECORD_AUDIO',           // navigator.mediaDevices.getUserMedia({audio:true})
  'WAKE_LOCK'               // navigator.wakeLock
];
const add = perms.filter(x => !s.includes(`android.permission.${x}`))
  .map(x => `    <uses-permission android:name="android.permission.${x}" />\n`).join('');
if (add) s = s.replace('<application', add + '    <application');
fs.writeFileSync(p, s);
console.log('Manifest permissions ensured:', perms.join(', '));
