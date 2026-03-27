const { requireViewer, proxyToUpstream, json } = require('./_lib');

module.exports = async (req, res) => {
  const viewer = requireViewer(req, res);
  if (!viewer) return;
  return proxyToUpstream(req, res, '/api/account-config');
};
