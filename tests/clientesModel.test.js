jest.mock('../src/config/database', () => ({
  query: jest.fn(),
}));

const pool = require('../src/config/database');
const model = require('../src/models/clientesModel');

const cliente = { id: 1, nome: 'Ana', email: 'ana@x.com', telefone: '123', cpf: '000' };

beforeEach(() => {
  jest.clearAllMocks();
});

describe('clientesModel.listarTodos', () => {
  it('retorna todas as linhas ordenadas por id', async () => {
    pool.query.mockResolvedValue({ rows: [cliente] });

    const result = await model.listarTodos();

    expect(pool.query).toHaveBeenCalledWith('SELECT * FROM clientes ORDER BY id');
    expect(result).toEqual([cliente]);
  });
});

describe('clientesModel.buscarPorId', () => {
  it('retorna o cliente quando encontrado', async () => {
    pool.query.mockResolvedValue({ rows: [cliente] });

    const result = await model.buscarPorId(1);

    expect(pool.query).toHaveBeenCalledWith(
      'SELECT * FROM clientes WHERE id = $1',
      [1]
    );
    expect(result).toEqual(cliente);
  });

  it('retorna null quando não encontrado', async () => {
    pool.query.mockResolvedValue({ rows: [] });

    const result = await model.buscarPorId(999);

    expect(result).toBeNull();
  });
});

describe('clientesModel.criar', () => {
  it('insere o cliente e retorna a linha criada', async () => {
    pool.query.mockResolvedValue({ rows: [cliente] });

    const result = await model.criar({
      nome: 'Ana',
      email: 'ana@x.com',
      telefone: '123',
      cpf: '000',
    });

    const [sql, params] = pool.query.mock.calls[0];
    expect(sql).toContain('INSERT INTO clientes');
    expect(params).toEqual(['Ana', 'ana@x.com', '123', '000']);
    expect(result).toEqual(cliente);
  });
});

describe('clientesModel.atualizar', () => {
  it('atualiza e retorna o cliente quando existe', async () => {
    pool.query.mockResolvedValue({ rows: [cliente] });

    const result = await model.atualizar(1, {
      nome: 'Ana',
      email: 'ana@x.com',
      telefone: '123',
      cpf: '000',
    });

    const [sql, params] = pool.query.mock.calls[0];
    expect(sql).toContain('UPDATE clientes');
    expect(params).toEqual(['Ana', 'ana@x.com', '123', '000', 1]);
    expect(result).toEqual(cliente);
  });

  it('retorna null quando o cliente não existe', async () => {
    pool.query.mockResolvedValue({ rows: [] });

    const result = await model.atualizar(999, {
      nome: 'X',
      email: 'x@x.com',
      telefone: '1',
      cpf: '1',
    });

    expect(result).toBeNull();
  });
});

describe('clientesModel.deletar', () => {
  it('retorna true quando uma linha é removida', async () => {
    pool.query.mockResolvedValue({ rowCount: 1 });

    const result = await model.deletar(1);

    expect(pool.query).toHaveBeenCalledWith(
      'DELETE FROM clientes WHERE id = $1',
      [1]
    );
    expect(result).toBe(true);
  });

  it('retorna false quando nada é removido', async () => {
    pool.query.mockResolvedValue({ rowCount: 0 });

    const result = await model.deletar(999);

    expect(result).toBe(false);
  });
});

describe('clientesModel.buscarPorNome', () => {
  it('usa ILIKE com curingas e retorna as linhas', async () => {
    pool.query.mockResolvedValue({ rows: [cliente] });

    const result = await model.buscarPorNome('an');

    expect(pool.query).toHaveBeenCalledWith(
      'SELECT * FROM clientes WHERE nome ILIKE $1',
      ['%an%']
    );
    expect(result).toEqual([cliente]);
  });
});
