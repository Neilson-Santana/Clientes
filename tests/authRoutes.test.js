jest.mock('../src/controllers/authController', () => ({
  login: jest.fn((req, res) => res.status(200).json({ handler: 'login' })),
}));

const express = require('express');
const request = require('supertest');
const controller = require('../src/controllers/authController');
const authRoutes = require('../src/routes/authRoutes');

function buildApp() {
  const app = express();
  app.use(express.json());
  app.use('/auth', authRoutes);
  return app;
}

beforeEach(() => {
  jest.clearAllMocks();
});

describe('authRoutes', () => {
  it('POST /auth/login -> login', async () => {
    const res = await request(buildApp())
      .post('/auth/login')
      .send({ email: 'a@x.com', password: '123' });

    expect(res.status).toBe(200);
    expect(res.body).toEqual({ handler: 'login' });
    expect(controller.login).toHaveBeenCalledTimes(1);
  });
});
