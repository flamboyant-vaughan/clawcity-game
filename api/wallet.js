module.exports = (req, res) => {
  const { action, address, chain, amount } = req.body;
  
  if (action === 'connect') {
    res.json({
      success: true,
      message: 'Wallet connected (demo mode)',
      address: address,
      chain: chain || 'ethereum'
    });
  } else if (action === 'balance') {
    res.json({
      success: true,
      balance: {
        eth: 0.15,
        usdt: 50.00
      }
    });
  } else {
    res.json({ success: false, error: 'Unknown action' });
  }
};
