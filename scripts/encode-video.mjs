import ffmpeg from 'fluent-ffmpeg';
import ffmpegInstaller from '@ffmpeg-installer/ffmpeg';
import fs from 'fs/promises';
import path from 'path';

ffmpeg.setFfmpegPath(ffmpegInstaller.path);

const PUBLIC_DIR = path.join(process.cwd(), 'public');
const OUT_DIR = path.join(PUBLIC_DIR, 'videos', 'sequences');

const sequenceMappings = [
  { id: "prod_c1", pattern: "animation_frames_1/Product_animation_reveals_202603222033 (1)_%03d.jpg" },
  { id: "prod_x1", pattern: "animation_frames_2/Product_animation_reveals_202603222039 (1)_%03d.jpg" },
  { id: "prod_l1", pattern: "animation_frames_3/Product_animation_reveals_202603222059_%03d.jpg" },
  { id: "prod_c2", pattern: "animation_frames/Product_animation_reveals_202603222033_%03d.jpg" },
  { id: "prod_x2", pattern: "animation_frames_x2/Product_animation_reveals_202603222039 (2)_%03d.jpg" },
  { id: "prod_a1", pattern: "animation_frames_socks/Product_animation_reveals_202603222039_%03d.jpg" }
];

async function encodeVideo(mapping) {
  return new Promise((resolve, reject) => {
    const inputPattern = path.join(PUBLIC_DIR, mapping.pattern);
    const outputFile = path.join(OUT_DIR, `${mapping.id}.mp4`);

    console.log(`Encoding: ${mapping.id} -> ${outputFile}`);

    ffmpeg()
      .input(inputPattern)
      .inputFPS(30)
      .output(outputFile)
      .outputOptions([
        '-c:v libx264',
        '-pix_fmt yuv420p',
        '-g 1',
        '-bf 0',
        '-an',
        '-b:v 2M',
      ])
      .on('end', () => resolve(outputFile))
      .on('error', (err) => reject(err))
      .run();
  });
}

async function run() {
  console.log('Initiating Hardware Video Transcoder...');
  await fs.mkdir(OUT_DIR, { recursive: true });

  for (const mapping of sequenceMappings) {
    try {
      await encodeVideo(mapping);
    } catch (err) {
      console.error(`Failed to encode ${mapping.id}:`, err);
    }
  }
  console.log('Transcode Pipeline Completed.');
}

run();
