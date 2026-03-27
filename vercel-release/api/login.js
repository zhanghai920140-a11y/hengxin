const { json, sign, readJson } = require('./_lib');

module.exports = async (req, res) => {
  if (req.method !== 'POST') return json(res, 405, { error: 'Method Not Allowed' });
  try {
    const { username, password } = await readJson(req);
    const u = process.env.VIEWER_USERNAME || '';
    const p = process.env.VIEWER_PASSWORD || '';
    const secret = process.env.VIEWER_TOKEN_SECRET || '';
    if (!u || !p || !secret) return json(res, 500, { error: '鏈嶅姟绔櫥褰曠幆澧冨彉閲忔湭閰嶇疆' });
    if (username !== u || password !== p) return json(res, 401, { error: '鐢ㄦ埛鍚嶆垨瀵嗙爜閿欒' });

    const payload = { user: username, exp: Date.now() + 1000 * 60 * 60 * 8 };
    const token = sign(payload, secret);
    return json(res, 200, { token, expiresInHours: 8 });
  } catch (e) {
    return json(res, 400, { error: '璇锋眰鏍煎紡閿欒', detail: e.message });
  }
};
