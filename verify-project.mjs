// Structural checks only. This is NOT a test of the app's behaviour or of GPS.
import fs from 'node:fs';
import assert from 'node:assert';
const j = f => JSON.parse(fs.readFileSync(f, 'utf8'));
const pkg = j('package.json'), cfg = j('capacitor.config.json');
for (const f of ['www/index.html', 'package-lock.json', '.github/workflows/android.yml', 'scripts/android-permissions.mjs'])
  assert(fs.existsSync(f), `missing ${f}`);
const html = fs.readFileSync('www/index.html', 'utf8');
assert(/<html[\s>]/i.test(html) && /<\/html>/i.test(html), 'www/index.html is not a complete HTML document');
assert.equal(cfg.webDir, 'www');
assert.equal(cfg.appName, 'LARIKU');
assert(/^[a-z][a-z0-9_]*(\.[a-z][a-z0-9_]*)+$/.test(cfg.appId), 'invalid appId');
for (const d of ['@capacitor/core', '@capacitor/cli', '@capacitor/android'])
  assert(/^\^?9\./.test(pkg.dependencies[d] || ''), `${d} must be Capacitor 9`);
assert.deepEqual(Object.keys(pkg.dependencies).sort(), ['@capacitor/android', '@capacitor/cli', '@capacitor/core']);
console.log('project structure checks passed');
