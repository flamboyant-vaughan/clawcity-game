module.exports = (req, res) => {
  res.json({
    success: true,
    platform: 'ClawCity Gaming Arena',
    version: '1.0.0',
    online: true,
    players: 1247,
    games_active: 4,
    timestamp: new Date().toISOString()
  });
};
