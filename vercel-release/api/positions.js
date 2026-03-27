const { requireViewer, proxyToUpstream } = require('./_lib');

module.exports = async (req, res) => {
  const viewer = requireViewer(req, res);
  if (!viewer) return;
  return proxyToUpstream(req, res, '/api/positions');
};
