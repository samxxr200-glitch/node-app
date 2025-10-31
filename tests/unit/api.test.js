const request = require('supertest');
const app = require('../../src/app');

describe('User API Unit Tests', () => {
    test('GET /api/users should return all users', async () => {
        const response = await request(app).get('/api/users');
        expect(response.status).toBe(200);
        expect(response.body).toBeInstanceOf(Array);
        expect(response.body.length).toBe(2);
    });

    test('GET /api/users/1 should return specific user', async () => {
        const response = await request(app).get('/api/users/1');
        expect(response.status).toBe(200);
        expect(response.body).toHaveProperty('id', 1);
    });

    test('GET /api/users/999 should return 404 for non-existent user', async () => {
        const response = await request(app).get('/api/users/999');
        expect(response.status).toBe(404);
    });

    test('POST /api/users should create new user with valid data', async () => {
        const userData = { name: 'Test User', email: 'test@example.com' };
        const response = await request(app)
            .post('/api/users')
            .send(userData);
        expect(response.status).toBe(201);
        expect(response.body).toHaveProperty('id', 3);
    });

    test('POST /api/users should return 400 with missing data', async () => {
        const response = await request(app)
            .post('/api/users')
            .send({ name: 'Test User' });
        expect(response.status).toBe(400);
    });
});