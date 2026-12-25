import { mkdir, writeFile } from 'node:fs/promises';
import { createElement } from 'react';
import { renderToString } from 'react-dom/server';
import { build, createServer } from 'vite';

async function renderPage() {
  const server = await createServer({
    appType: 'custom',
    server: { middlewareMode: true, hmr: false },
    optimizeDeps: { noDiscovery: true },
  });
  try {
    const { default: App } = await server.ssrLoadModule('/src/App.tsx');
    // A separate preload would duplicate the entire embedded hero image.
    return renderToString(createElement(App)).replace(/<link rel="preload" as="image"[^>]*>/g, '');
  } finally {
    await server.close();
  }
}

const markup = await renderPage();
// createServer defaults NODE_ENV to development, even in middleware mode.
process.env.NODE_ENV = 'production';
const result = await build({
  build: { write: false, target: 'es2019', rollupOptions: { input: 'src/page.html' } },
  plugins: [{
    name: 'carhub-static-page',
    transformIndexHtml: {
      order: 'pre',
      handler: (html) => html.replace('<!--page-->', () => markup),
    },
  }],
});

const html = result.output.find((entry) => entry.fileName.endsWith('page.html')).source;
const script = html.match(/<script type="module"[^>]*>([\s\S]*?)<\/script>/);
const images = html.match(/<img [^>]+>/g) ?? [];
if (!script || !html.includes('<h1') || html.includes('jsxDEV') || !images.length ||
    images.some((image) => !image.includes('src="data:image/'))) {
  throw new Error('Expected a complete standalone HTML page.');
}

// Put the interactive code after the content so opening the file needs no server.
const content = html.replace(script[0], '');
const boot = `(() => {"use strict";${script[1]}\n})();`;
const standalone = content.replace('</body>', () => `  <script>${boot}</script>\n  </body>`);

// The root is also the Vite entry. Only Vite defines import.meta.env;
// a normal browser uses the bundled code and never tries to load TypeScript.
const root = content.replace('<style ', '<style id="snapshot-css" ').replace('</body>', () => `  <script type="module">
      if (import.meta.env?.MODE) {
        import('./src/main.tsx').then(() => document.getElementById('snapshot-css').remove());
      } else {
        ${boot}
      }
    </script>
  </body>`);

await mkdir('docs', { recursive: true });
await writeFile('docs/.nojekyll', '');
await writeFile('docs/index.html', standalone);
await writeFile('index.html', root);