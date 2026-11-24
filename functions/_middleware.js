import { isGuest } from './_lib/auth.js';

function cairoDate() {
  const parts = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Africa/Cairo',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit'
  }).formatToParts(new Date());

  const get = type => parts.find(part => part.type === type).value;
  return `${get('year')}-${get('month')}-${get('day')}`;
}

export async function onRequest({ request, env, next }) {
  const url = new URL(request.url);
  const path = url.pathname;
  const method = request.method;

  const yearLovePaths = [
    '/love.html',
    '/love.js',
    '/love.css'
  ];

  if (yearLovePaths.includes(path) && cairoDate() >= '2027-01-01') {
    return new Response('Not Found', { status: 404 });
  }

  const protectedPage =
    path === '/' ||
    path === '/index.html' ||
    path === '/letter.html' ||
    path === '/love.html';

  const protectedResource =
    path === '/app.js' ||
    path === '/letter.js' ||
    path === '/love.js' ||
    path === '/love.css' ||
    (path === '/api/content' && method === 'GET') ||
    (path === '/api/media' && method === 'GET');

  if (!protectedPage && !protectedResource) {
    return next();
  }

  if (await isGuest(request, env)) {
    return next();
  }

  if (protectedPage) {
    return Response.redirect(
      new URL('/access.html', request.url).toString(),
      302
    );
  }

  return new Response('Unauthorized', { status: 401 });
}
