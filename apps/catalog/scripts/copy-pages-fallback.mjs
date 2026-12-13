import { copyFileSync } from 'node:fs';

copyFileSync('dist/catalog/browser/index.html', 'dist/catalog/browser/404.html');
