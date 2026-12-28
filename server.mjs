import { createServer } from 'node:http';
import { createReadStream } from 'node:fs';
import { stat } from 'node:fs/promises';
import { extname, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('./public', import.meta.url));
const port = Number(process.env.PORT || 4173);
const media = {
  '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8', '.svg': 'image/svg+xml', '.webp': 'image/webp',
  '.jpg': 'image/jpeg', '.png': 'image/png', '.woff2': 'font/woff2'
};

const publicKey = process.env.SUPABASE_PUBLISHABLE_KEY || '';
if (publicKey && !publicKey.startsWith('sb_publishable_')) {
  throw new Error('SUPABASE_PUBLISHABLE_KEY must be a browser publishable key.');
}
const config = {
  supabaseUrl: process.env.SUPABASE_URL || '',
  supabaseKey: publicKey,
  authRedirect: publicKey ? `http://127.0.0.1:${port}/` : ''
};

createServer(async (request, response) => {
  response.setHeader('X-Content-Type-Options', 'nosniff');
  response.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
  try {
    if (!['GET', 'HEAD'].includes(request.method)) {
      return response.writeHead(405, { Allow: 'GET, HEAD' }).end();
    }
    const pathname = decodeURIComponent(new URL(request.url, 'http://localhost').pathname);
    if (pathname === '/config.js') {
      return response.writeHead(200, { 'Content-Type': media['.js'], 'Cache-Control': 'no-store' })
        .end(request.method === 'HEAD' ? undefined : `export default ${JSON.stringify(config)};`);
    }
    const file = resolve(root, `.${pathname === '/' ? '/index.html' : pathname}`);
    const type = media[extname(file)];
    if (!file.startsWith(`${root}${sep}`) || !type || !(await stat(file)).isFile()) {
      return response.writeHead(404).end();
    }
    response.writeHead(200, { 'Content-Type': type, 'Cache-Control': 'no-cache' });
    if (request.method === 'HEAD') return response.end();
    createReadStream(file).on('error', () => response.destroy()).pipe(response);
  } catch (error) {
    response.writeHead(error instanceof URIError ? 400 : error.code === 'ENOENT' ? 404 : 500).end();
  }
}).listen(port, '127.0.0.1', () => console.log(`SezAc · http://127.0.0.1:${port}/`));
