module.exports = (req, res) => {
  // Demo slot machine
  const outcomes = ['🍒🍒🍒', '🍋🍋🍋', '💎💎💎', '🎰🎰🎰', '🍇🍇🍇'];
  const result = outcomes[Math.floor(Math.random() * outcomes.length)];
  const won = Math.random() > 0.7;
  
  res.json({
    success: true,
    game: 'slots',
    result: result,
    won: won,
    prize: won ? 0.05 : 0,
    message: won ? '🎉 Congratulations!' : '😢 Better luck next time!'
  });
};
