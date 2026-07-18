import request from 'supertest';
import app from '../app.js';

describe('POST /api/auth/login', () => {
    test('espero un estatus 401 y un mensaje', async () => {
        const user = {
            email: "email.example@email.com",
            password: "123456"
        }

        const response = await request(app).post("/api/auth/login").send(user);

        expect(response.status).toBe(401);
        expect(response.body.error).toBe("Credenciales inválidas")
    });

    test('espero un estatus 200 y un mensaje si las credenciales son exitosas', async () => {
        const user = {
            email: "user@email.com",
            password: "strongPass123"
        }

        const response = await request(app).post("/api/auth/login").send(user);

        expect(response.status).toBe(200);
        expect(response.body.token).toBeDefined();
        expect(response.body.message).toBe("Login exitoso")
    });
})