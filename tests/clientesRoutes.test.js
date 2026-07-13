jest.mock('../src/controllers/clientesController', () => ({
  listarTodos: jest.fn((req, res) => res.status(200).json({ handler: 'listarTodos' })),
  buscarPorNome: jest.fn((req, res) =>
    res.status(200).json({ handler: 'buscarPorNome', nome: req.params.nome })
  ),
  buscarPorId: jest.fn((req, res) =>
    res.status(200).json({ handler: 'buscarPorId', id: req.params.id })
  ),
  criar: jest.fn((req, res) => res.status(201).json({ handler: 'criar' })),
  atualizar: jest.fn((req, res) =>
    res.status(200).json({ handler: 'atualizar', id: req.params.id })
  ),
  deletar: jest.fn((req, res) =>
    res.status(200).json({ handler: 'deletar', id: req.params.id })
  ),
}));

const express = require('express');
const request = require('supertest');
const controller = require('../src/controllers/clientesController');
const clientesRoutes = require('../src/routes/clientesRoutes');

function buildApp() {
  const app = express();
  app.use(express.json());
  app.use('/clientes', clientesRoutes);
  return app;
}

let app;
beforeEach(() => {
  jest.clearAllMocks();
  app = buildApp();
});

describe('clientesRoutes', () => {
  it('GET /clientes -> listarTodos', async () => {
    const res = await request(app).get('/clientes');
    expect(res.status).toBe(200);
    expect(res.body).toEqual({ handler: 'listarTodos' });
    expect(controller.listarTodos).toHaveBeenCalledTimes(1);
  });

  it('GET /clientes/buscar/nome/:nome -> buscarPorNome', async () => {
    const res = await request(app).get('/clientes/buscar/nome/ana');
    expect(res.status).toBe(200);
    expect(res.body).toEqual({ handler: 'buscarPorNome', nome: 'ana' });
  });

  it('GET /clientes/buscar/id/:id -> buscarPorId', async () => {
    const res = await request(app).get('/clientes/buscar/id/7');
    expect(res.status).toBe(200);
    expect(res.body).toEqual({ handler: 'buscarPorId', id: '7' });
  });

  it('GET /clientes/:id -> buscarPorId', async () => {
    const res = await request(app).get('/clientes/42');
    expect(res.status).toBe(200);
    expect(res.body).toEqual({ handler: 'buscarPorId', id: '42' });
  });

  it('POST /clientes -> criar', async () => {
    const res = await request(app).post('/clientes').send({ nome: 'Ana' });
    expect(res.status).toBe(201);
    expect(res.body).toEqual({ handler: 'criar' });
  });

  it('PUT /clientes/:id -> atualizar', async () => {
    const res = await request(app).put('/clientes/5').send({ nome: 'Ana' });
    expect(res.status).toBe(200);
    expect(res.body).toEqual({ handler: 'atualizar', id: '5' });
  });

  it('DELETE /clientes/:id -> deletar', async () => {
    const res = await request(app).delete('/clientes/5');
    expect(res.status).toBe(200);
    expect(res.body).toEqual({ handler: 'deletar', id: '5' });
  });
});
