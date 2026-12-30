const ALLOWED_ORIGINS = ['https://rock-ttml.github.io', 'https://zjbenjamin.github.io', 'https://developed-fuchsia-a8puvuns.edgeone.dev', 'https://modelscope.cn', 'https://rockdev2003-ttml-editor.ms.show', 'https://rockdev2003-ttml-lexicon.ms.show', 'https://ttml-editor-e07.pages.dev', 'https://ttml-lexicon.pages.dev'];
function corsHeaders(req) {
  const origin = req.headers.get('origin');
  return {
    'Access-Control-Allow-Origin': ALLOWED_ORIGINS.includes(origin) ? origin : ALLOWED_ORIGINS[0],
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type, Accept',
    'Vary': 'Origin',
  };
}
export default async (req) => {
  const cors = corsHeaders(req);
  if (req.method === 'OPTIONS') return new Response(null, { headers: cors });
  if (req.method !== 'POST') return new Response('Not found', { status: 404, headers: cors });
  const body = await req.text();
  const r = await fetch('https://github.com/login/oauth/access_token', { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded', 'Accept': 'application/json' }, body });
  const text = await r.text();
  return new Response(text, { status: r.status, headers: { ...cors, 'Content-Type': 'application/json' } });
};
