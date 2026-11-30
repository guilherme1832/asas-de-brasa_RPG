import { createServer } from 'node:http';
import { createReadStream, statSync } from 'node:fs';
import { extname, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const projectRoot = resolve(fileURLToPath(new URL('..', import.meta.url)));
const mimeTypes = { '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.json': 'application/json; charset=utf-8', '.svg': 'image/svg+xml' };

createServer((request, response) => {
  let pathname;
  try { pathname = decodeURIComponent(new URL(request.url, 'http://localhost').pathname); }
  catch { response.writeHead(400).end('Requisição inválida.'); return; }
  const relativePath = pathname.replace(/^\/+/, '') || 'index.html';
  const filePath = resolve(projectRoot, relativePath);
  if (!filePath.startsWith(`${projectRoot}${sep}`) && filePath !== projectRoot) { response.writeHead(403).end('Acesso negado.'); return; }
  try {
    if (!statSync(filePath).isFile()) throw new Error('Not a file');
    response.writeHead(200, { 'Content-Type': mimeTypes[extname(filePath)] ?? 'application/octet-stream', 'X-Content-Type-Options': 'nosniff' });
    createReadStream(filePath).pipe(response);
  } catch { response.writeHead(404).end('Arquivo não encontrado.'); }
}).listen(4173, '127.0.0.1');
