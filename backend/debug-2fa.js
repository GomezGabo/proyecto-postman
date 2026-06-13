const db = require('./db');
const speakeasy = require('speakeasy');

(async () => {
  try {
    const [rows] = await db.execute('SELECT id, username, two_factor_secret FROM users WHERE username = ?', ['testuser123']);
    console.log('rows:', rows);
    if (rows.length === 0) return;
    const user = rows[0];
    const token = speakeasy.totp({ secret: user.two_factor_secret, encoding: 'base32' });
    console.log('secret:', user.two_factor_secret);
    console.log('current token:', token);
  } catch (err) {
    console.error('error:', err);
  } finally {
    process.exit();
  }
})();
