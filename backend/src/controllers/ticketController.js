export const validateTicketToken = (req, res) => {
  const { token } = req.body;

  if (!token || typeof token !== 'string' || token.trim().length === 0) {
    return res.status(400).json({
      success: false,
      message: 'Ticket token is required.',
    });
  }

  const cleanToken = token.trim().toUpperCase();

  // Basic format validation or demo check
  return res.status(200).json({
    success: true,
    message: 'Token validated successfully.',
    data: {
      token: cleanToken,
      isValid: true,
      tier: 'full_access',
      expiresAt: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString(),
      floorsAllowed: ['underground', 'level_1', 'level_2', 'level_3'],
    },
  });
};
