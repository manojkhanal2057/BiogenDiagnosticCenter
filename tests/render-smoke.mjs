import { build } from 'esbuild';
import { mkdtemp, rm } from 'node:fs/promises';
import path from 'node:path';
import { tmpdir } from 'node:os';
import { pathToFileURL } from 'node:url';

const working = await mkdtemp(path.join(tmpdir(), 'biogen-render-'));
const output = path.join(working, 'render.cjs');
try {
 await build({
   stdin: { contents: `
     import assert from 'node:assert/strict';
     import React from 'react';
     import { renderToString } from 'react-dom/server';
     import { MemoryRouter } from 'react-router-dom';
     import App from './src/App.jsx';
     const routes = ['/', '/about', '/team', '/team/aarav-sharma', '/team/anisha-koirala', '/laboratory', '/services', '/services/hematology', '/tests', '/tests/hba1c', '/packages', '/packages/basic', '/packages/comprehensive', '/book', '/home-collection', '/gallery', '/reports', '/blog', '/blog/hba1c', '/news', '/preparation', '/faq', '/contact', '/privacy', '/terms', '/disclaimer', '/not-found'];
     for (const lang of ['en', 'ne']) {
       Object.defineProperty(globalThis, 'localStorage', { configurable: true, value: { getItem: () => lang } });
       for (const route of routes) {
         const html = renderToString(React.createElement(MemoryRouter, { initialEntries: [route] }, React.createElement(App)));
         assert.match(html, /<main id="main">/, route);
         assert.equal((html.match(/<h1(?:\\s|>)/g) || []).length, 1, route);
         if (['/', '/contact'].includes(route)) {
            assert.ok(html.includes('maps.google.com/maps'), route);
            assert.ok(html.includes('www.google.com/maps/search'), route);
         }
       }
       console.log('PASS:', routes.length, 'routes render in', lang);
     }
   `, resolveDir: process.cwd(), sourcefile: 'render-entry.jsx', loader: 'jsx' },
   bundle: true, platform: 'node', format: 'cjs', jsx: 'automatic',
   define: { 'import.meta.env': '{}', 'process.env.NODE_ENV': '"production"' },
   loader: { '.css': 'empty' }, outfile: output,
 });
 await import(pathToFileURL(output).href);
} finally {
 await rm(working, { recursive: true, force: true });
}
