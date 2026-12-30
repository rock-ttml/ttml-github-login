export default async function handler(req, res) {
  const ALLOWED_ORIGINS = ['https://rock-ttml.github.io', 'https://zjbenjamin.github.io', 'https://developed-fuchsia-a8puvuns.edgeone.dev', 'https://modelscope.cn', 'https://rockdev2003-ttml-editor.ms.show', 'https://rockdev2003-ttml-lexicon.ms.show', 'https://ttml-editor-e07.pages.dev', 'https://ttml-lexicon.pages.dev'];
  const origin = req.headers.origin;
  res.setHeader('Access-Control-Allow-Origin', ALLOWED_ORIGINS.includes(origin) ? origin : ALLOWED_ORIGINS[0]);
  res.setHeader('Vary', 'Origin');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Accept');
  if (req.method === 'OPTIONS') return res.status(204).end();
  if (req.method !== 'POST') return res.status(404).json({ error: 'not_found' });
  const body = typeof req.body === 'string' ? req.body : new URLSearchParams(req.body || {}).toString();
  const r = await fetch('https://github.com/login/oauth/access_token', { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded', 'Accept': 'application/json' }, body });
  const text = await r.text();
  res.setHeader('Content-Type', 'application/json');
  return res.status(r.status).send(text);
}
