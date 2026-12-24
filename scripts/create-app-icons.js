const fs = require('fs');
const path = require('path');
const sharp = require('sharp');

const root = path.resolve(__dirname, '..');
const source = path.join(root, 'assets', 'photos', 'app_icon_source.png');
const photosDirectory = path.join(root, 'assets', 'photos');
const iconPng = path.join(photosDirectory, 'app_icon.png');
const iconIco = path.join(photosDirectory, 'app_icon.ico');

const androidSizes = {
  'mipmap-mdpi': { launcher: 48, foreground: 108 },
  'mipmap-hdpi': { launcher: 72, foreground: 162 },
  'mipmap-xhdpi': { launcher: 96, foreground: 216 },
  'mipmap-xxhdpi': { launcher: 144, foreground: 324 },
  'mipmap-xxxhdpi': { launcher: 192, foreground: 432 }
};

function createIco(pngBuffer) {
  const header = Buffer.alloc(6);
  header.writeUInt16LE(0, 0);
  header.writeUInt16LE(1, 2);
  header.writeUInt16LE(1, 4);

  const directory = Buffer.alloc(16);
  directory.writeUInt8(0, 0);
  directory.writeUInt8(0, 1);
  directory.writeUInt8(0, 2);
  directory.writeUInt8(0, 3);
  directory.writeUInt16LE(1, 4);
  directory.writeUInt16LE(32, 6);
  directory.writeUInt32LE(pngBuffer.length, 8);
  directory.writeUInt32LE(22, 12);

  fs.writeFileSync(iconIco, Buffer.concat([header, directory, pngBuffer]));
}

async function createIcon(size, output, background = { r: 0, g: 0, b: 0, alpha: 0 }) {
  await sharp(source)
    .resize(size, size, {
      fit: 'contain',
      background,
      kernel: sharp.kernel.lanczos3
    })
    .png()
    .toFile(output);
}

async function main() {
  await createIcon(1024, iconPng);

  const icoPng = await sharp(source)
    .resize(256, 256, {
      fit: 'contain',
      background: { r: 0, g: 0, b: 0, alpha: 0 },
      kernel: sharp.kernel.lanczos3
    })
    .png()
    .toBuffer();

  createIco(icoPng);

  for (const [folder, sizes] of Object.entries(androidSizes)) {
    const directory = path.join(root, 'android', 'app', 'src', 'main', 'res', folder);
    await createIcon(sizes.launcher, path.join(directory, 'ic_launcher.png'));
    await createIcon(sizes.launcher, path.join(directory, 'ic_launcher_round.png'));
    await createIcon(sizes.foreground, path.join(directory, 'ic_launcher_foreground.png'));
  }

  console.log('Created Windows, Linux, Android, and iPhone app icons');
}

main().catch(error => {
  console.error(error);
  process.exitCode = 1;
});
