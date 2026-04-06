import { createServer } from 'node:http';

const host = process.env.WORKER_HOST ?? '0.0.0.0';
const port = Number(process.env.WORKER_PORT ?? 4500);
const heartbeatMs = Number(process.env.WORKER_HEARTBEAT_MS ?? 30000);

// Worker bootstrap mínimo para validar el ciclo de vida del servicio.
const heartbeat = setInterval(() => {
  console.log(`[worker] heartbeat ${new Date().toISOString()}`);
}, heartbeatMs);

const server = createServer((request, response) => {
  if (request.method === 'GET' && request.url === '/health') {
    response.writeHead(200, { 'content-type': 'application/json; charset=utf-8' });
    response.end(
      JSON.stringify({
        service: 'worker',
        status: 'ok',
        timestamp: new Date().toISOString(),
      }),
    );
    return;
  }

  response.writeHead(404, { 'content-type': 'application/json; charset=utf-8' });
  response.end(JSON.stringify({ error: 'Not Found' }));
});

server.listen(port, host, () => {
  console.log(`[worker] ready on http://${host}:${port}`);
});

process.on('SIGINT', () => {
  clearInterval(heartbeat);
  server.close(() => process.exit(0));
});

process.on('SIGTERM', () => {
  clearInterval(heartbeat);
  server.close(() => process.exit(0));
});
