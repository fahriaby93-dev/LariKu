# LARIKU (Android, Capacitor 9)

`www/index.html` is the unmodified LARIKU web app (byte-identical to the supplied `Lariku.html`). Capacitor wraps it in an Android WebView. No Capacitor plugins are used.

- App name: LARIKU · Application ID: `com.lariku.app`
- Dependencies: `@capacitor/core`, `@capacitor/cli`, `@capacitor/android` (all 9.x)
- Needs Node 24 and JDK 21 (the Capacitor 9 requirements; both are set in the workflow)

## Build the APK on GitHub
1. Create a new GitHub repository and upload this folder's contents (keep `.github`, `package-lock.json`, `scripts`).
2. Open **Actions → Build LARIKU APK → Run workflow** (it also runs on every push to `main`/`master`).
3. When it finishes, download the artifact **LARIKU-debug-apk** and install `app-debug.apk` (allow installs from unknown sources).

The workflow runs: `npm ci` → `npm test` → `cap add android` → `scripts/android-permissions.mjs` → `cap sync android` → `./gradlew assembleDebug` → upload the APK.

## Local build
`npm ci && npm test && npx cap add android && node scripts/android-permissions.mjs && npx cap sync android && cd android && ./gradlew assembleDebug` (needs Android Studio / SDK).

## Android permissions
`scripts/android-permissions.mjs` adds the manifest permissions that the app's existing browser APIs need: `ACCESS_FINE_LOCATION`, `ACCESS_COARSE_LOCATION` (GPS), `VIBRATE`, `RECORD_AUDIO` (microphone recording), `WAKE_LOCK`. It does not change any app code. Capacitor's WebView shows the runtime permission prompts when the app asks for location or microphone.

## Known limitations (by design, no plugins)
- GPS comes from the WebView's `navigator.geolocation`. There is no foreground service, so tracking is not guaranteed to continue when the screen is locked or the app is in the background. Reliable background tracking needs a native plugin and is not included.
- Browser features that depend on the Android WebView (speech synthesis, vibration, wake lock, Web Share with files, opening `wa.me` links) have not been tested on a device.
- `npm test` only checks project structure and configuration. It does not test the app or GPS.
