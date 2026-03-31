import request from 'supertest';
import app from '../../src/app.js';

describe('Auth', () => {

  test('login should return token', async () => {

    const response = await request(app)
      .post('/api/v1/auth/login')
      .send({
        email: 'test@test.com',
        password: 'password123'
      });

    expect(response.statusCode).toBe(200);
    expect(response.body).toHaveProperty('accessToken');

  });

});