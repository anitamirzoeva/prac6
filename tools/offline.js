import { build } from 'esbuild'
import { readFile, writeFile, readdir } from 'node:fs/promises'
// Классический скрипт для локального запуска сборки без сервера.
const css = (await readdir('dist/assets')).find(
  (name) => name.startsWith('main-') && name.endsWith('.css'),
)
await build({
  entryPoints: ['src/main.js'],
  bundle: true,
  format: 'iife',
  loader: { '.scss': 'empty', '.css': 'empty' },
  minify: true,
  outfile: 'dist/assets/offline.js',
})
{
  const path = 'dist/index.html'
  let html = await readFile(path, 'utf8')
  html = html
    .replace(
      /<script type="module"[^>]*><\/script>/g,
      '<script defer src="./assets/offline.js"></script>',
    )
    .replaceAll(' crossorigin', '')
  if (!html.includes('.css') && css)
    html = html.replace('</head>', '<link rel="stylesheet" href="./assets/' + css + '"></head>')
  await writeFile(path, html)
}

