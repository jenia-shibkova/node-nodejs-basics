import path from 'path';
import { fileURLToPath } from 'url';
import { createReadStream } from 'fs';
import { createHash } from 'crypto';

const FILE_PATH = fileURLToPath(import.meta.url);
const DIRECTORY_PATH = path.dirname(FILE_PATH);

const calculateHash = async () => {
  return new Promise((resolve, reject) => {
    const filePath = path.join(
      DIRECTORY_PATH,
      'files',
      'fileToCalculateHashFor.txt'
    );

    const hash = createHash('sha256');
    const stream = createReadStream(filePath);

    stream.on('data', (chunk) => hash.update(chunk));
    stream.on('end', () => {
      console.log(hash.digest('hex'));
      resolve();
    });
    stream.on('error', (err) => reject(err));
  });
};

await calculateHash();
