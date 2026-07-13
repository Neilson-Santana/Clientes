jest.mock('../src/models/clientesModel');

const model = require('../src/models/clientesModel');
const controller = require('../src/controllers/clientesController');

function mockRes() {
  const res = {};
  res.status = jest.fn().mockReturnValue(res);
  res.json = jest.fn().mockReturnValue(res);
  return res;
}

const cliente = { id: 1, nome: 'Ana', email: 'ana@x.com', telefone: '123', cpf: '000' };
const corpoValido = { nome: 'Ana', email: 'ana@x.com', telefone: '123', cpf: '000' };

beforeEach(() => {
  jest.clearAllMocks();
});

describe('clientesController.listarTodos', () => {
  it('retorna 200 com a lista de clientes', async () => {
    model.listarTodos.mockResolvedValue([cliente]);
    const res = mockRes();

    await controller.listarTodos({}, res);

    expect(res.status).toHaveBeenCalledWith(200);
    expect(res.json).toHaveBeenCalledWith([cliente]);
  });

  it('retorna 500 quando o model lança erro', async () => {
    model.listarTodos.mockRejectedValue(new Error('db down'));
    const res = mockRes();

    await controller.listarTodos({}, res);

    expect(res.status).toHaveBeenCalledWith(500);
    expect(res.json).toHaveBeenCalledWith({
      mensagem: 'Erro ao listar clientes',
      erro: 'db down',
    });
  });
});

describe('clientesController.buscarPorId', () => {
  it('retorna 400 quando o id não é numérico', async () => {
    const res = mockRes();

    await controller.buscarPorId({ params: { id: 'abc' } }, res);

    expect(res.status).toHaveBeenCalledWith(400);
    expect(res.json).toHaveBeenCalledWith({ mensagem: 'ID inválido' });
    expect(model.buscarPorId).not.toHaveBeenCalled();
  });

  it('retorna 200 quando o cliente existe', async () => {
    model.buscarPorId.mockResolvedValue(cliente);
    const res = mockRes();

    await controller.buscarPorId({ params: { id: '1' } }, res);

    expect(model.buscarPorId).toHaveBeenCalledWith(1);
    expect(res.status).toHaveBeenCalledWith(200);
    expect(res.json).toHaveBeenCalledWith(cliente);
  });

  it('retorna 404 quando o cliente não existe', async () => {
    model.buscarPorId.mockResolvedValue(null);
    const res = mockRes();

    await controller.buscarPorId({ params: { id: '99' } }, res);

    expect(res.status).toHaveBeenCalledWith(404);
    expect(res.json).toHaveBeenCalledWith({ mensagem: 'Cliente 99 não encontrado' });
  });

  it('retorna 500 quando o model lança erro', async () => {
    model.buscarPorId.mockRejectedValue(new Error('boom'));
    const res = mockRes();

    await controller.buscarPorId({ params: { id: '1' } }, res);

    expect(res.status).toHaveBeenCalledWith(500);
  });
});

describe('clientesController.criar', () => {
  it('retorna 400 quando faltam campos obrigatórios', async () => {
    const res = mockRes();

    await controller.criar({ body: { nome: 'Ana' } }, res);

    expect(res.status).toHaveBeenCalledWith(400);
    expect(res.json).toHaveBeenCalledWith({
      mensagem: 'Todos os campos são obrigatórios',
    });
    expect(model.criar).not.toHaveBeenCalled();
  });

  it('retorna 201 com o cliente criado', async () => {
    model.criar.mockResolvedValue(cliente);
    const res = mockRes();

    await controller.criar({ body: corpoValido }, res);

    expect(model.criar).toHaveBeenCalledWith(corpoValido);
    expect(res.status).toHaveBeenCalledWith(201);
    expect(res.json).toHaveBeenCalledWith(cliente);
  });

  it('retorna 500 quando o model lança erro', async () => {
    model.criar.mockRejectedValue(new Error('boom'));
    const res = mockRes();

    await controller.criar({ body: corpoValido }, res);

    expect(res.status).toHaveBeenCalledWith(500);
  });
});

describe('clientesController.atualizar', () => {
  it('retorna 400 quando o id não é numérico', async () => {
    const res = mockRes();

    await controller.atualizar({ params: { id: 'x' }, body: corpoValido }, res);

    expect(res.status).toHaveBeenCalledWith(400);
    expect(res.json).toHaveBeenCalledWith({ mensagem: 'ID inválido' });
  });

  it('retorna 400 quando faltam campos obrigatórios', async () => {
    const res = mockRes();

    await controller.atualizar({ params: { id: '1' }, body: { nome: 'Ana' } }, res);

    expect(res.status).toHaveBeenCalledWith(400);
    expect(res.json).toHaveBeenCalledWith({
      mensagem: 'Todos os campos são obrigatórios',
    });
  });

  it('retorna 200 com o cliente atualizado', async () => {
    model.atualizar.mockResolvedValue(cliente);
    const res = mockRes();

    await controller.atualizar({ params: { id: '1' }, body: corpoValido }, res);

    expect(model.atualizar).toHaveBeenCalledWith(1, corpoValido);
    expect(res.status).toHaveBeenCalledWith(200);
    expect(res.json).toHaveBeenCalledWith(cliente);
  });

  it('retorna 404 quando o cliente não existe', async () => {
    model.atualizar.mockResolvedValue(null);
    const res = mockRes();

    await controller.atualizar({ params: { id: '99' }, body: corpoValido }, res);

    expect(res.status).toHaveBeenCalledWith(404);
    expect(res.json).toHaveBeenCalledWith({ mensagem: 'Cliente 99 não encontrado' });
  });

  it('retorna 500 quando o model lança erro', async () => {
    model.atualizar.mockRejectedValue(new Error('boom'));
    const res = mockRes();

    await controller.atualizar({ params: { id: '1' }, body: corpoValido }, res);

    expect(res.status).toHaveBeenCalledWith(500);
  });
});

describe('clientesController.deletar', () => {
  it('retorna 400 quando o id não é numérico', async () => {
    const res = mockRes();

    await controller.deletar({ params: { id: 'x' } }, res);

    expect(res.status).toHaveBeenCalledWith(400);
    expect(res.json).toHaveBeenCalledWith({ mensagem: 'ID inválido' });
  });

  it('retorna 200 quando o cliente é removido', async () => {
    model.deletar.mockResolvedValue(true);
    const res = mockRes();

    await controller.deletar({ params: { id: '1' } }, res);

    expect(model.deletar).toHaveBeenCalledWith(1);
    expect(res.status).toHaveBeenCalledWith(200);
    expect(res.json).toHaveBeenCalledWith({
      mensagem: 'Cliente 1 removido com sucesso',
    });
  });

  it('retorna 404 quando o cliente não existe', async () => {
    model.deletar.mockResolvedValue(false);
    const res = mockRes();

    await controller.deletar({ params: { id: '99' } }, res);

    expect(res.status).toHaveBeenCalledWith(404);
    expect(res.json).toHaveBeenCalledWith({ mensagem: 'Cliente 99 não encontrado' });
  });

  it('retorna 500 quando o model lança erro', async () => {
    model.deletar.mockRejectedValue(new Error('boom'));
    const res = mockRes();

    await controller.deletar({ params: { id: '1' } }, res);

    expect(res.status).toHaveBeenCalledWith(500);
  });
});

describe('clientesController.buscarPorNome', () => {
  it('retorna 200 com os clientes encontrados', async () => {
    model.buscarPorNome.mockResolvedValue([cliente]);
    const res = mockRes();

    await controller.buscarPorNome({ params: { nome: 'an' } }, res);

    expect(model.buscarPorNome).toHaveBeenCalledWith('an');
    expect(res.status).toHaveBeenCalledWith(200);
    expect(res.json).toHaveBeenCalledWith([cliente]);
  });

  it('retorna 500 quando o model lança erro', async () => {
    model.buscarPorNome.mockRejectedValue(new Error('boom'));
    const res = mockRes();

    await controller.buscarPorNome({ params: { nome: 'an' } }, res);

    expect(res.status).toHaveBeenCalledWith(500);
  });
});
