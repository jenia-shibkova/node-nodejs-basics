import path from 'path';
import { release, version } from 'os';
import { createServer as createServerHttp } from 'http';
import { fileURLToPath } from 'url';
import { readFile } from 'fs/promises';

const FILE_PATH = fileURLToPath(import.meta.url);
const DIRECTORY_PATH = path.dirname(FILE_PATH);

import './files/c.mjs';

const random = Math.random();

const loadFile = async (fileName) => {
  const filePath = path.join(DIRECTORY_PATH, 'files', fileName);
  const fileDataRaw = await readFile(filePath, 'utf-8');
  return JSON.parse(fileDataRaw);
};

const unknownObject =
  random > 0.5 ? await loadFile('a.json') : await loadFile('b.json');

console.log(`Release ${release()}`);
console.log(`Version ${version()}`);
console.log(`Path segment separator is "${path.sep}"`);

console.log(`Path to current file is ${FILE_PATH}`);
console.log(`Path to current directory is ${DIRECTORY_PATH}`);

const myServer = createServerHttp((_, res) => {
  res.end('Request accepted');
});

const PORT = 3000;

console.log(unknownObject);

myServer.listen(PORT, (error) => {
  if (error) {
    return console.log('Server error', error);
  }
  console.log(`Server is listening on port ${PORT}`);
  console.log('To terminate it, use Ctrl+C combination');
});

export { unknownObject, myServer };
