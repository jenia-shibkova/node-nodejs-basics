import path from 'path';
import { fileURLToPath } from 'url';
import { createReadStream } from 'fs';

const FILE_PATH = fileURLToPath(import.meta.url);
const DIRECTORY_PATH = path.dirname(FILE_PATH);

const read = async () => {
  const stream = createReadStream(
    path.join(DIRECTORY_PATH, 'files', 'fileToRead.txt')
  );

  stream.on('error', (err) => {
    console.error('Error reading file:', err.message);
  });

  stream.on('end', () => {
    console.log('\n--- File reading finished ---');
  });

  stream.pipe(process.stdout);
};

await read();
