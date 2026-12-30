// TTML GitHub device-code login proxy on Cloudflare Workers.
// Mirrors the Netlify functions (device-code / access-token / mimo-balance)
// so the tool can try this first and fall back to Netlify.
// Forwards only the whitelisted endpoints below, stores/logs nothing.
const ALLOWED_ORIGINS = [
  'https://rock-ttml.github.io',
  'https://zjbenjamin.github.io',
  'https://developed-fuchsia-a8puvuns.edgeone.dev',
  'https://ttml-editor-e07.pages.dev',
  'https://ttml-lexicon.pages.dev',
  'https://rockdev2003-ttml-editor.ms.show',
  'https://rockdev2003-ttml-lexicon.ms.show',
];

function corsHeaders(req, methods, headers) {
  const origin = req.headers.get('origin');
  return {
    'Access-Control-Allow-Origin': ALLOWED_ORIGINS.includes(origin) ? origin : ALLOWED_ORIGINS[0],
    'Access-Control-Allow-Methods': methods,
    'Access-Control-Allow-Headers': headers,
    'Vary': 'Origin',
  };
}

async function forwardPost(req, target) {
  const cors = corsHeaders(req, 'POST, OPTIONS', 'Content-Type, Accept');
  if (req.method === 'OPTIONS') return new Response(null, { headers: cors });
  if (req.method !== 'POST') return new Response('Not found', { status: 404, headers: cors });
  const body = await req.text();
  const r = await fetch(target, {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded', 'Accept': 'application/json' },
    body,
  });
  const text = await r.text();
  return new Response(text, { status: r.status, headers: { ...cors, 'Content-Type': 'application/json' } });
}

const MIMO_TARGETS = {
  balance: 'https://api.xiaomimimo.com/v1/platform/balance',
  'token-plan-cn': 'https://token-plan-cn.xiaomimimo.com/v1/platform/token_plan',
  'token-plan-sgp': 'https://token-plan-sgp.xiaomimimo.com/v1/platform/token_plan',
};

async function mimoBalance(req, url) {
  const cors = corsHeaders(req, 'GET, OPTIONS', 'Authorization, Accept');
  if (req.method === 'OPTIONS') return new Response(null, { headers: cors });
  if (req.method !== 'GET') return new Response('Not found', { status: 404, headers: cors });
  const target = MIMO_TARGETS[url.searchParams.get('kind')];
  const auth = req.headers.get('authorization');
  if (!target || !auth) return new Response('Bad request', { status: 400, headers: cors });
  const key = auth.replace(/^Bearer\s+/i, '');
  const r = await fetch(target, { headers: { Authorization: auth, 'api-key': key, Accept: 'application/json' } });
  const text = await r.text();
  return new Response(text, { status: r.status, headers: { ...cors, 'Content-Type': 'application/json' } });
}

export default {
  async fetch(req) {
    const url = new URL(req.url);
    switch (url.pathname) {
      case '/device-code':
        return forwardPost(req, 'https://github.com/login/device/code');
      case '/access-token':
        return forwardPost(req, 'https://github.com/login/oauth/access_token');
      case '/mimo-balance':
        return mimoBalance(req, url);
      default:
        return new Response('Not found', { status: 404 });
    }
  },
};
