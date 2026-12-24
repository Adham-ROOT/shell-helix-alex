const fs = require('fs');
const path = require('path');

const root = path.resolve(__dirname, '..');
const source = path.join(
  root,
  'android',
  'app',
  'build',
  'outputs',
  'apk',
  'debug',
  'app-debug.apk'
);
const destinationDirectory = path.join(root, 'dist-mobile');
const destination = path.join(destinationDirectory, 'Auto-Oil-Service.apk');

fs.mkdirSync(destinationDirectory, { recursive: true });
fs.copyFileSync(source, destination);

console.log(`Copied Android app to ${destination}`);
