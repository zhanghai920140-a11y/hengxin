const crypto = require('crypto');

function json(res, status, data) {
  res.statusCode = status;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.end(JSON.stringify(data));
}

function base64url(input) {
  return Buffer.from(input)
    .toString('base64')
    .replace(/=/g, '')
    .replace(/\+/g, '-')
    .replace(/\//g, '_');
}

function sign(payload, secret) {
  const body = base64url(JSON.stringify(payload));
  const sig = crypto.createHmac('sha256', secret).update(body).digest('base64url');
  return `${body}.${sig}`;
}

function verify(token, secret) {
  if (!token || !secret || !token.includes('.')) return null;
  const [body, sig] = token.split('.');
  const expected = crypto.createHmac('sha256', secret).update(body).digest('base64url');
  if (sig !== expected) return null;
  try {
    const payload = JSON.parse(Buffer.from(body, 'base64url').toString('utf8'));
    if (!payload.exp || Date.now() > payload.exp) return null;
    return payload;
  } catch {
    return null;
  }
}

function getBearer(req) {
  const auth = req.headers.authorization || '';
  if (!auth.startsWith('Bearer ')) return '';
  return auth.slice(7).trim();
}

async function readJson(req) {
  const chunks = [];
  for await (const c of req) chunks.push(c);
  const raw = Buffer.concat(chunks).toString('utf8') || '{}';
  return JSON.parse(raw);
}

function requireViewer(req, res) {
  // 默认关闭登录门禁；仅在显式设置 VIEWER_AUTH_REQUIRED=true 时启用
  if ((process.env.VIEWER_AUTH_REQUIRED || '').toLowerCase() !== 'true') {
    return { user: 'public', exp: Date.now() + 1000 * 60 * 60 };
  }
  const secret = process.env.VIEWER_TOKEN_SECRET;
  const token = getBearer(req);
  const payload = verify(token, secret);
  if (!payload) {
    json(res, 401, { error: '未登录或登录已过期' });
    return null;
  }
  return payload;
}

async function proxyToUpstream(req, res, path) {
  const base = (process.env.UPSTREAM_API_URL || '').replace(/\/$/, '');
  const key = process.env.UPSTREAM_API_KEY || '';
  if (!base || !key) return json(res, 500, { error: '服务端环境变量未配置：UPSTREAM_API_URL / UPSTREAM_API_KEY' });

  const target = `${base}${path}`;
  try {
    const headers = {
      'X-API-Key': key,
      'Accept': 'application/json'
    };
    if (req.headers['content-type']) headers['Content-Type'] = req.headers['content-type'];

    const init = { method: req.method, headers };
    if (req.method !== 'GET' && req.method !== 'HEAD') {
      const chunks = [];
      for await (const c of req) chunks.push(c);
      init.body = Buffer.concat(chunks);
    }

    const upstreamRes = await fetch(target, init);
    const text = await upstreamRes.text();
    res.statusCode = upstreamRes.status;
    res.setHeader('Content-Type', upstreamRes.headers.get('content-type') || 'application/json; charset=utf-8');
    res.end(text);
  } catch (e) {
    json(res, 502, { error: '上游接口请求失败', detail: e.message });
  }
}

module.exports = {
  json,
  sign,
  readJson,
  requireViewer,
  proxyToUpstream,
};
