// E2E auth test: register -> login -> call protected endpoint
// Usage: node scripts/e2e-auth-test.js

const apiBase = process.env.API_BASE || 'http://localhost:3500';

function randSuffix() {
  return Date.now().toString().slice(-6);
}

async function main() {
  const username = `e2e_user_${randSuffix()}`;
  const number = `${Math.floor(900000000 + Math.random() * 100000000)}`; // 9-10 digits
  const email = `${username}@example.test`;
  const password = `Test@${Math.floor(Math.random() * 9000) + 1000}`;

  console.log('API base:', apiBase);
  console.log('Registering user:', username, number, email);

  try {
    const registerResp = await fetch(`${apiBase}/api/auth/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username, number, email, password })
    });

    const regBody = await registerResp.json().catch(() => ({}));
    if (!registerResp.ok) {
      console.error('Register failed', registerResp.status, regBody);
      process.exit(2);
    }

    console.log('Register response OK. user id:', regBody._id || regBody.id || '(no id in response)');

    // Login
    console.log('Logging in with username...');
    const loginResp = await fetch(`${apiBase}/api/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username, password })
    });
    const loginBody = await loginResp.json().catch(() => ({}));
    if (!loginResp.ok) {
      console.error('Login failed', loginResp.status, loginBody);
      process.exit(3);
    }

    const token = loginBody.accessToken || loginBody.token || loginBody.access_token;
    if (!token) {
      console.error('No access token returned on login:', loginBody);
      process.exit(4);
    }

    console.log('Login successful, token length:', token.length);

    // Call protected endpoint
    console.log('Calling protected endpoint GET /api/wishlist (should be empty)');
    const wishResp = await fetch(`${apiBase}/api/wishlist`, {
      method: 'GET',
      headers: { Authorization: `Bearer ${token}` }
    });
    const wishBody = await wishResp.json().catch(() => ({}));
    if (wishResp.status === 401) {
      console.error('Protected endpoint unauthorized. Token may be invalid.');
      process.exit(5);
    }

    console.log('Protected endpoint response status:', wishResp.status);
    console.log('Wishlist response sample:', Array.isArray(wishBody) ? `array length ${wishBody.length}` : JSON.stringify(wishBody).slice(0,200));

    console.log('\nE2E auth test completed successfully.');
    process.exit(0);
  } catch (err) {
    console.error('E2E test error:', err && err.message ? err.message : err);
    process.exit(1);
  }
}

main();
