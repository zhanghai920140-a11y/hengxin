const { json, requireViewer } = require('./_lib');

module.exports = async (req, res) => {
  const viewer = requireViewer(req, res);
  if (!viewer) return;
  return json(res, 200, { ok: true, user: viewer.user, exp: viewer.exp });
};
