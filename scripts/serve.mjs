import { createServer } from 'node:http';
import { createReadStream } from 'node:fs';
import { realpath, stat } from 'node:fs/promises';
import { dirname, extname, isAbsolute, relative, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import { pipeline } from 'node:stream/promises';

const projectRoot = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const options = { host: '127.0.0.1', port: '5173', dir: 'dist' };
const mimeTypes = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.webp': 'image/webp',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.gif': 'image/gif',
  '.ico': 'image/x-icon',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
  '.ttf': 'font/ttf',
  '.txt': 'text/plain; charset=utf-8',
  '.pdf': 'application/pdf',
};

function outside(root, candidate) {
  const path = relative(root, candidate);
  return path === '..' || path.startsWith(`..${sep}`) || isAbsolute(path);
}

function reply(response, status, message, method = 'GET') {
  response.writeHead(status, {
    'Content-Type': 'text/plain; charset=utf-8',
    'Content-Length': Buffer.byteLength(message),
    'Cache-Control': 'no-cache',
    'X-Content-Type-Options': 'nosniff',
    ...(status === 405 ? { Allow: 'GET, HEAD' } : {}),
  });
  response.end(method === 'HEAD' ? undefined : message);
}

async function main() {
  const args = process.argv.slice(2);
  for (let i = 0; i < args.length; i += 1) {
    if (args[i] === '--help' || args[i] === '-h') {
      console.log('Usage: node scripts/serve.mjs [--host 127.0.0.1] [--port 5173] [--dir dist] [--strictPort]');
      return;
    }
    // Managed preview passes this flag. This server already fails on a busy port.
    if (args[i] === '--strictPort') continue;
    const name = args[i].slice(2);
    if (!args[i].startsWith('--') || !Object.hasOwn(options, name)) {
      throw new Error(`Unknown option: ${args[i]}`);
    }
    const value = args[++i];
    if (!value || value.startsWith('--')) throw new Error(`Missing value for --${name}`);
    options[name] = value;
  }
  if (!/^\d+$/.test(options.port) || Number(options.port) < 1 || Number(options.port) > 65535) {
    throw new Error('--port must be an integer from 1 to 65535');
  }
  const root = await realpath(resolve(projectRoot, options.dir));
  if (!(await stat(root)).isDirectory()) throw new Error('--dir must name a directory');

  const server = createServer(async (request, response) => {
    if (request.method !== 'GET' && request.method !== 'HEAD') {
      reply(response, 405, 'Method not allowed\n', request.method);
      return;
    }
    let pathname;
    try {
      pathname = decodeURIComponent(new URL(request.url, 'http://localhost').pathname);
      if (pathname.includes('\0') || pathname.includes('\\')) throw new Error('Invalid path');
    } catch {
      reply(response, 400, 'Bad request\n', request.method);
      return;
    }
    let target = resolve(root, `.${pathname}`);
    if (outside(root, target)) {
      reply(response, 403, 'Forbidden\n', request.method);
      return;
    }
    try {
      if ((await stat(target)).isDirectory()) target = resolve(target, 'index.html');
      target = await realpath(target);
      if (outside(root, target)) {
        reply(response, 403, 'Forbidden\n', request.method);
        return;
      }
      const info = await stat(target);
      if (!info.isFile()) {
        reply(response, 404, 'Not found\n', request.method);
        return;
      }
      response.writeHead(200, {
        'Content-Type': mimeTypes[extname(target).toLowerCase()] || 'application/octet-stream',
        'Content-Length': info.size,
        'Cache-Control': 'no-cache',
        'X-Content-Type-Options': 'nosniff',
      });
      if (request.method === 'HEAD') response.end();
      else await pipeline(createReadStream(target), response);
    } catch (error) {
      if (response.headersSent) {
        response.destroy();
        return;
      }
      const missing = error.code === 'ENOENT' || error.code === 'ENOTDIR';
      reply(response, missing ? 404 : 500, missing ? 'Not found\n' : 'Unable to read file\n', request.method);
    }
  });
  server.on('error', error => {
    console.error(`Server error: ${error.message}`);
    process.exitCode = 1;
  });
  server.listen(Number(options.port), options.host, () => {
    const host = options.host.includes(':') ? `[${options.host}]` : options.host;
    console.log(`Serving ${relative(projectRoot, root) || '.'} at http://${host}:${options.port}`);
  });
  for (const signal of ['SIGINT', 'SIGTERM']) process.once(signal, () => server.close());
}

main().catch(error => {
  console.error(`Server error: ${error.message}`);
  process.exitCode = 1;
});
