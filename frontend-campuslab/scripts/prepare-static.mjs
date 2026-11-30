import { copyFileSync, existsSync } from 'node:fs';

const directory = new URL('../dist/frontend-campuslab/browser/', import.meta.url);
const index = new URL('index.html', directory);

// Angular can emit index.csr.html when every route renders in the browser.
if (!existsSync(index)) {
  copyFileSync(new URL('index.csr.html', directory), index);
}
