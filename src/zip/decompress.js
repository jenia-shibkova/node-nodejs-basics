import path from 'path';
import { fileURLToPath } from 'url';
import { createReadStream, createWriteStream } from 'fs';
import { createGunzip } from 'zlib';

const FILE_PATH = fileURLToPath(import.meta.url);
const DIRECTORY_PATH = path.dirname(FILE_PATH);

const decompress = async () => {
  const gunzip = createGunzip();

  const readableStream = createReadStream(
    path.join(DIRECTORY_PATH, 'files', 'archive.gz')
  );

  const writableStream = createWriteStream(
    path.join(DIRECTORY_PATH, 'files', 'fileToCompress.txt')
  );

  readableStream.on('error', (err) => {
    console.error('Error reading file:', err.message);
  });

  writableStream.on('error', (err) => {
    console.error('Error writing file:', err.message);
  });

  gunzip.on('error', (err) => {
    console.error('Error during decompression:', err.message);
  });

  readableStream.pipe(gunzip).pipe(writableStream);
};

await decompress();
