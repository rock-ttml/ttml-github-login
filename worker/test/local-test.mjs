import worker from '../src/index.js';

let lastCall = null;
globalThis.fetch = async (url, opts) => {
  lastCall = { url, opts };
  return new Response(JSON.stringify({ ok: true, echo: url }), { status: 200 });
};

const base = 'https://ttml-github-login.example.workers.dev';
const origin = { Origin: 'https://ttml-editor-e07.pages.dev' };
let fail = 0;
const check = (name, cond) => { console.log((cond ? 'PASS' : 'FAIL') + ' ' + name); if (!cond) fail++; };

// device-code POST forwards body + CORS echoes allowed origin
let r = await worker.fetch(new Request(base + '/device-code', { method: 'POST', headers: origin, body: 'client_id=x&scope=public_repo' }));
check('device-code 200', r.status === 200);
check('device-code target', lastCall.url === 'https://github.com/login/device/code');
check('device-code body passthrough', lastCall.opts.body === 'client_id=x&scope=public_repo');
check('CORS pages.dev echoed', r.headers.get('access-control-allow-origin') === 'https://ttml-editor-e07.pages.dev');

// access-token POST
r = await worker.fetch(new Request(base + '/access-token', { method: 'POST', headers: origin, body: 'device_code=y' }));
check('access-token target', lastCall.url === 'https://github.com/login/oauth/access_token');

// OPTIONS preflight, disallowed origin falls back to first allowlisted
r = await worker.fetch(new Request(base + '/device-code', { method: 'OPTIONS', headers: { Origin: 'https://evil.example' } }));
check('OPTIONS ok', r.status === 200);
check('CORS disallowed origin not echoed', r.headers.get('access-control-allow-origin') === 'https://rock-ttml.github.io');

// wrong method / unknown path
r = await worker.fetch(new Request(base + '/device-code', { method: 'GET', headers: origin }));
check('GET device-code 404', r.status === 404);
r = await worker.fetch(new Request(base + '/nope', { method: 'POST', headers: origin }));
check('unknown path 404', r.status === 404);

// mimo-balance: whitelist + auth required
r = await worker.fetch(new Request(base + '/mimo-balance?kind=balance', { headers: origin }));
check('mimo no auth 400', r.status === 400);
r = await worker.fetch(new Request(base + '/mimo-balance?kind=evil', { headers: { ...origin, Authorization: 'Bearer k' } }));
check('mimo bad kind 400', r.status === 400);
r = await worker.fetch(new Request(base + '/mimo-balance?kind=token-plan-cn', { headers: { ...origin, Authorization: 'Bearer k' } }));
check('mimo target', lastCall.url === 'https://token-plan-cn.xiaomimimo.com/v1/platform/token_plan');
check('mimo api-key header', lastCall.opts.headers['api-key'] === 'k');

console.log(fail ? `${fail} FAILURES` : 'ALL PASS');
process.exit(fail ? 1 : 0);
