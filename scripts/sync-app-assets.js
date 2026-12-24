const fs = require('fs');
const path = require('path');

const root = path.resolve(__dirname, '..');
const webRoot = path.join(root, 'app', 'www');

fs.rmSync(webRoot, { recursive: true, force: true });
fs.mkdirSync(webRoot, { recursive: true });

for (const file of ['index.html', 'manifest.json', 'sw.js']) {
  fs.copyFileSync(path.join(root, file), path.join(webRoot, file));
}

fs.cpSync(path.join(root, 'assets'), path.join(webRoot, 'assets'), {
  recursive: true
});

console.log('Synced website assets to app/www');
