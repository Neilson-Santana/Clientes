const jwt = require('jsonwebtoken');

function mockRes() {
  const res = {};
  res.status = jest.fn().mockReturnValue(res);
  res.json = jest.fn().mockReturnValue(res);
  return res;
}

const AUTH_USER = 'admin@x.com';
const AUTH_PASSWORD = 'senha123';
const JWT_SECRET = 'secret_jwt_default';

let login;

beforeEach(() => {
  jest.resetModules();
  process.env.AUTH_USER = AUTH_USER;
  process.env.AUTH_PASSWORD = AUTH_PASSWORD;
  process.env.JWT_SECRET = JWT_SECRET;
  // Credenciais são lidas na carga do módulo, então requer após definir o env.
  ({ login } = require('../src/controllers/authController'));
});

describe('authController.login', () => {
  it('retorna 400 quando email ou senha não são informados', () => {
    const res = mockRes();
    login({ body: { email: '' } }, res);

    expect(res.status).toHaveBeenCalledWith(400);
    expect(res.json).toHaveBeenCalledWith({
      mensagem: 'E-mail e senha são obrigatórios',
    });
  });

  it('retorna 401 quando as credenciais são inválidas', () => {
    const res = mockRes();
    login({ body: { email: AUTH_USER, password: 'errada' } }, res);

    expect(res.status).toHaveBeenCalledWith(401);
    expect(res.json).toHaveBeenCalledWith({ mensagem: 'Credenciais inválidas' });
  });

  it('retorna 200 e um token JWT válido com credenciais corretas', () => {
    const res = mockRes();
    login({ body: { email: AUTH_USER, password: AUTH_PASSWORD } }, res);

    expect(res.status).toHaveBeenCalledWith(200);
    const payload = res.json.mock.calls[0][0];
    expect(payload).toHaveProperty('token');

    const decoded = jwt.verify(payload.token, JWT_SECRET);
    expect(decoded.email).toBe(AUTH_USER);
  });
});
