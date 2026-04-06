import { createServer, type IncomingMessage, type ServerResponse } from 'node:http';
import { importLead, listLeads, type ImportLeadPayload } from './leads/repository.js';

function applyCorsHeaders(response: ServerResponse) {
  response.setHeader('access-control-allow-origin', '*');
  response.setHeader('access-control-allow-methods', 'GET,POST,OPTIONS');
  response.setHeader('access-control-allow-headers', 'content-type,accept');
}

function sendJson(response: ServerResponse, statusCode: number, payload: unknown) {
  applyCorsHeaders(response);
  response.writeHead(statusCode, { 'content-type': 'application/json; charset=utf-8' });
  response.end(JSON.stringify(payload));
}

async function readJsonBody<T>(request: IncomingMessage): Promise<T> {
  let rawBody = '';

  for await (const chunk of request) {
    rawBody += chunk.toString();
  }

  return JSON.parse(rawBody) as T;
}

async function routeRequest(request: IncomingMessage, response: ServerResponse) {
  const method = request.method ?? 'GET';
  const url = request.url ?? '/';

  if (method === 'OPTIONS') {
    applyCorsHeaders(response);
    response.writeHead(204);
    response.end();
    return;
  }

  if (method === 'GET' && url === '/health') {
    return sendJson(response, 200, {
      service: 'api',
      status: 'ok',
      timestamp: new Date().toISOString(),
    });
  }

  if (method === 'GET' && url === '/') {
    return sendJson(response, 200, {
      service: 'api',
      message: 'Scraperlead API base running',
    });
  }

  if (method === 'GET' && url === '/leads') {
    try {
      const items = await listLeads();
      return sendJson(response, 200, {
        items,
        total: items.length,
      });
    } catch {
      return sendJson(response, 500, {
        error: 'Could not read leads from database',
      });
    }
  }

  if (method === 'POST' && url === '/leads/import') {
    try {
      const payload = await readJsonBody<ImportLeadPayload>(request);
      const lead = await importLead(payload);
      const items = await listLeads();

      return sendJson(response, 201, {
        item: lead,
        total: items.length,
      });
    } catch (error) {
      if (error instanceof SyntaxError) {
        return sendJson(response, 400, {
          error: 'Invalid JSON payload',
        });
      }

      return sendJson(response, 400, {
        error: 'Could not import lead',
      });
    }
  }

  return sendJson(response, 404, {
    error: 'Not Found',
  });
}

export function createApiServer() {
  return createServer((request, response) => {
    void routeRequest(request, response).catch(() => {
      sendJson(response, 500, {
        error: 'Internal server error',
      });
    });
  });
}
