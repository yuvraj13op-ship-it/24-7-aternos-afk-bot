const mineflayer = require('mineflayer');

const bot = mineflayer.createBot({
  host: process.env.SERVER_HOST || 'Pixel-K9bt.aternos.me',
  port: parseInt(process.env.SERVER_PORT || '11619'),
  username: process.env.BOT_USERNAME || 'MyAFKBot',
});

bot.on('spawn', () => {
  console.log('Bot has joined the server!');
  setInterval(() => {
    bot.setControlState('jump', true);
    setTimeout(() => bot.setControlState('jump', false), 500);
  }, 30000);
});

bot.on('error', (err) => {
  console.error('Bot error:', err);
});

bot.on('end', () => {
  console.log('Bot disconnected. Reconnecting in 5 seconds...');
  setTimeout(() => process.exit(1), 5000);
});
