import fs from 'fs/promises';
import path from 'path';
import sharp from 'sharp';

const PUBLIC_DIR = path.join(process.cwd(), 'public', 'images');

async function processDirectory(dirPath) {
  const entries = await fs.readdir(dirPath, { withFileTypes: true });

  for (const entry of entries) {
    const fullPath = path.join(dirPath, entry.name);

    if (entry.isDirectory()) {
      await processDirectory(fullPath);
    } else if (entry.isFile() && fullPath.endsWith('.png')) {
      const webpPath = fullPath.replace(/\.png$/, '.webp');
      
      console.log(`Optimizing: ${entry.name} -> .webp`);
      
      try {
        await sharp(fullPath)
          .resize({ width: 1200, withoutEnlargement: true }) // Resize if larger than 1200px
          .webp({ quality: 80, effort: 6 }) // Aggressive compression
          .toFile(webpPath);
          
        // We will keep the original PNGs momentarily while we update the code, 
        // to prevent immediate breakage, but webp files are now generated alongside them!
      } catch (e) {
        console.error(`Failed to process ${fullPath}:`, e);
      }
    }
  }
}

async function run() {
  console.log('Initiating Sharp WEBP Compression Pipeline...');
  await processDirectory(PUBLIC_DIR);
  console.log('Compression pipeline completed.');
}

run();
