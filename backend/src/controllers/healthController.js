export const getHealthStatus = (req, res) => {
  res.status(200).json({
    status: 'ok',
    timestamp: new Date().toISOString(),
    uptimeSeconds: Math.floor(process.uptime()),
    service: 'colosseum-backend',
    version: '1.0.0',
  });
};
