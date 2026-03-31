import request from 'supertest';
import app from '../../src/app.js';

describe('Articles API', () => {

  test('GET /api/v1/articles should return 200', async () => {

    const response = await request(app)
      .get('/api/v1/articles');

    expect(response.statusCode).toBe(200);

  });
  
  test('user cannot access admin route', async () => {

    const response = await request(app)
        .delete('/api/v1/articles/123');

    expect(response.statusCode).toBe(401);

    });

});