import { defineConfig } from 'vite';
import { resolve } from 'path';
import fg from 'fast-glob';
import tailwindcss from '@tailwindcss/vite';

const input = {};

// ルートの index.html
input.main = resolve(__dirname, 'index.html');

// sample と template 以下の index.html を自動取得
const pages = fg.sync([
  'sample/**/index.html',
  'template/**/index.html',
]);

pages.forEach((page) => {
  input[page.replace(/\/index\.html$/, '')] = resolve(__dirname, page);
});

export default defineConfig({
  plugins: [
    tailwindcss(),
  ],
  build: {
    rollupOptions: {
      input,
    },
  },
});