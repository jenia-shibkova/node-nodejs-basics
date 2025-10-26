import path from 'path';
import { fileURLToPath } from 'url';
import { createReadStream, createWriteStream } from 'fs';
import { createGzip } from 'zlib';

const FILE_PATH = fileURLToPath(import.meta.url);
const DIRECTORY_PATH = path.dirname(FILE_PATH);

const compress = async () => {
  const gzip = createGzip();

  const readableStream = createReadStream(
    path.join(DIRECTORY_PATH, 'files', 'fileToCompress.txt')
  );

  const writableStream = createWriteStream(
    path.join(DIRECTORY_PATH, 'files', 'archive.gz')
  );

  readableStream.on('error', (err) => {
    console.error('Error reading file:', err.message);
  });

  writableStream.on('error', (err) => {
    console.error('Error writing file:', err.message);
  });

  gzip.on('error', (err) => {
    console.error('Error during compression:', err.message);
  });

  readableStream.pipe(gzip).pipe(writableStream);
};

await compress();
