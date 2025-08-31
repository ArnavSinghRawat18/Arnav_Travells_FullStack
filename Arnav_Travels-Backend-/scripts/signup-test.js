(async () => {
  try {
    const ts = Date.now();
    const body = {
      username: `copyTest_${ts}`,
      number: `9${Math.floor(100000000 + Math.random() * 900000000)}`,
      email: `copytest_${ts}@example.com`,
      password: 'CopyPass1'
    };
    console.log('request body:', JSON.stringify(body));

    const res = await fetch('http://localhost:3500/api/auth/register', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    });

    console.log('status', res.status);
    const text = await res.text();
    try {
      const j = JSON.parse(text);
      console.log('response JSON:', JSON.stringify(j, null, 2));
    } catch (e) {
      console.log('response text:', text);
    }
  } catch (err) {
    console.error('request failed', err && err.message ? err.message : err);
    process.exit(1);
  }
})();
