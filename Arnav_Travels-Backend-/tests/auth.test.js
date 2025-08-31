const request = require('supertest');
const app = require('../server'); // express app instance
const User = require('../model/user.model.js');

beforeAll(async () => {
  // Clean any previous test artifacts to avoid duplicate key errors
  await User.deleteOne({ username: 'test_jest' });
  await User.deleteOne({ number: '9000000010' });
  await User.deleteOne({ email: 'jest@test.com' });
});

describe('Auth routes', () => {
  it('should register a new user', async () => {
    const res = await request(app)
      .post('/api/auth/register')
      .send({ username: 'test_jest', number: '9000000010', email: 'jest@test.com', password: 'JestPass1' });
    expect(res.statusCode).toBe(201);
    expect(res.body).toHaveProperty('accessToken');
  }, 20000);

  it('should login with number and password', async () => {
    const res = await request(app)
      .post('/api/auth/login')
      .send({ number: '9000000010', password: 'JestPass1' });
    expect(res.statusCode).toBe(200);
    expect(res.body).toHaveProperty('accessToken');
  }, 20000);
});
