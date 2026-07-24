// scripts/optimize-images.js

import fg from 'fast-glob';
import sharp from 'sharp';
import path from 'node:path';
import fs from 'node:fs/promises';


const files = await fg([
  'src/**/images/**/*.{jpg,jpeg,png,gif,svg,JPG,JPEG,PNG,GIF,SVG}'
]);


for (const file of files) {

  const ext = path.extname(file).toLowerCase();

  const relative = path.relative(
    'src/**/images',
    file
  );

  const output = path.join(
    'public/**/images',
    relative
  );

  const dir = path.dirname(output);

  await fs.mkdir(dir, {
    recursive: true
  });


  const base = output.replace(ext, '');


  try {


    // JPG
    if (
      ext === '.jpg' ||
      ext === '.jpeg'
    ) {

      await sharp(file)
        .jpeg({
          quality:82,
          mozjpeg:true
        })
        .toFile(output);


      await sharp(file)
        .webp({
          quality:80
        })
        .toFile(`${base}.webp`);


      await sharp(file)
        .avif({
          quality:55
        })
        .toFile(`${base}.avif`);

    }


    // PNG
    else if(ext === '.png') {

      await sharp(file)
        .png({
          compressionLevel:9
        })
        .toFile(output);


      await sharp(file)
        .webp({
          quality:80
        })
        .toFile(`${base}.webp`);


      await sharp(file)
        .avif({
          quality:55
        })
        .toFile(`${base}.avif`);

    }


    // GIF or SVG
    else if(ext === '.gif' || ext === '.svg' ) {

      await fs.copyFile(
        file,
        output
      );

    }

    console.log(`✓ ${file}`);


  } catch(error){

    console.error(`× ${file}`);
    console.error(error.message);

  }

}

console.log('image optimize done');