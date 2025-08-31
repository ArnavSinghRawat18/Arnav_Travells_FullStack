const request = require('supertest');
const app = require('../server');
const User = require('../model/user.model.js');

beforeAll(async () => {
  // Clean previous test user if exists to prevent duplicate key errors
  await User.deleteOne({ username: 'wish_jest' });
  await User.deleteOne({ number: '9000000011' });
  await User.deleteOne({ email: 'wishjest@test.com' });
});

let token;
beforeAll(async () => {
  // register and get token
  const reg = await request(app).post('/api/auth/register').send({ username: 'wish_jest', number: '9000000011', email: 'wishjest@test.com', password: 'JestPass1' });
  token = reg.body.accessToken;
});

describe('Wishlist routes', () => {
  it('should add an item to wishlist', async () => {
    const res = await request(app)
      .post('/api/auth/wishlist')
      .set('Authorization', `Bearer ${token}`)
      .send({ hotelId: '000000000000000000000001' });
    expect([201,200]).toContain(res.statusCode);
  }, 15000);
});
