const request = require('supertest');
const app = require('../../src/app');

describe('Application Integration Tests', () => {
    test('Application should start and respond to health check', async () => {
        const response = await request(app).get('/api/health');
        expect(response.status).toBe(200);
        expect(response.body).toHaveProperty('status', 'OK');
    });

    test('Complete user flow: create, read users', async () => {
        // List users
        const listResponse = await request(app).get('/api/users');
        expect(listResponse.status).toBe(200);

        // Create user
        const newUser = { name: 'Integration Test User', email: 'integration@test.com' };
        const createResponse = await request(app)
            .post('/api/users')
            .send(newUser);
        expect(createResponse.status).toBe(201);

        // Get specific user
        const getUserResponse = await request(app).get('/api/users/1');
        expect(getUserResponse.status).toBe(200);
    });

    test('Invalid route should return 404', async () => {
        const response = await request(app).get('/api/invalid-route');
        expect(response.status).toBe(404);
    });
});