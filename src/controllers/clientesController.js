// Importar as funções do Model
const ClienteModel = require('../models/clientesModel');
const {
  parseIntegerParam,
  pickRequiredFields,
  sendInternalServerError,
  sendResourceNotFound
} = require('../utils/controllerUtils');

const CLIENTE_FIELDS = ['nome', 'email', 'telefone', 'cpf'];

// ============================================================
// FUNÇÃO: listarTodos (ASSÍNCRONA)
// ROTA: GET /clientes
// ============================================================
async function listarTodos(req, res) {
  try {
    const clientes = await ClienteModel.listarTodos();
    res.status(200).json(clientes);
  } catch (erro) {
    sendInternalServerError(res, 'Erro ao listar clientes', erro);
  }
}

// ============================================================
// FUNÇÃO: buscarPorId (ASSÍNCRONA)
// ROTA: GET /clientes/:id
// ============================================================
async function buscarPorId(req, res) {
  try {
    const id = parseIntegerParam(req.params.id);
    
    if (id === null) {
      return res.status(400).json({ mensagem: 'ID inválido' });
    }
    
    const cliente = await ClienteModel.buscarPorId(id);
    
    if (cliente) {
      res.status(200).json(cliente);
    } else {
      sendResourceNotFound(res, 'Cliente', id);
    }
  } catch (erro) {
    sendInternalServerError(res, 'Erro ao buscar cliente', erro);
  }
}

// ============================================================
// FUNÇÃO: criar (ASSÍNCRONA)
// ROTA: POST /clientes
// ============================================================
async function criar(req, res) {
  try {
    const clienteData = pickRequiredFields(req.body, CLIENTE_FIELDS);
    
    if (!clienteData) {
      return res.status(400).json({ 
        mensagem: 'Todos os campos são obrigatórios' 
      });
    }
    
    const novoCliente = await ClienteModel.criar(clienteData);
    
    res.status(201).json(novoCliente);
  } catch (erro) {
    sendInternalServerError(res, 'Erro ao criar cliente', erro);
  }
}

// ============================================================
// FUNÇÃO: atualizar (ASSÍNCRONA)
// ROTA: PUT /clientes/:id
// ============================================================
async function atualizar(req, res) {
  try {
    const id = parseIntegerParam(req.params.id);
    const clienteData = pickRequiredFields(req.body, CLIENTE_FIELDS);
    
    if (id === null) {
      return res.status(400).json({ mensagem: 'ID inválido' });
    }
    
    if (!clienteData) {
      return res.status(400).json({ 
        mensagem: 'Todos os campos são obrigatórios' 
      });
    }
    
    const clienteAtualizado = await ClienteModel.atualizar(id, clienteData);
    
    if (clienteAtualizado) {
      res.status(200).json(clienteAtualizado);
    } else {
      sendResourceNotFound(res, 'Cliente', id);
    }
  } catch (erro) {
    sendInternalServerError(res, 'Erro ao atualizar cliente', erro);
  }
}

// ============================================================
// FUNÇÃO: deletar (ASSÍNCRONA)
// ROTA: DELETE /clientes/:id
// ============================================================
async function deletar(req, res) {
  try {
    const id = parseIntegerParam(req.params.id);
    
    if (id === null) {
      return res.status(400).json({ mensagem: 'ID inválido' });
    }
    
    const deletado = await ClienteModel.deletar(id);
    
    if (deletado) {
      res.status(200).json({ mensagem: `Cliente ${id} removido com sucesso` });
    } else {
      sendResourceNotFound(res, 'Cliente', id);
    }
  } catch (erro) {
    sendInternalServerError(res, 'Erro ao deletar cliente', erro);
  }
}

// ============================================================
// FUNÇÃO: buscarPorNome (ASSÍNCRONA)
// ROTA: GET /clientes/buscar/nome/:nome
// ============================================================
async function buscarPorNome(req, res) {
  try {
    const { nome } = req.params;
    const clientes = await ClienteModel.buscarPorNome(nome);
    res.status(200).json(clientes);
  } catch (erro) {
    sendInternalServerError(res, 'Erro ao buscar clientes por nome', erro);
  }
}

// ============================================================
// EXPORTAR TODAS AS FUNÇÕES
// ============================================================
module.exports = {
  listarTodos,
  buscarPorId,
  criar,
  atualizar,
  deletar,
  buscarPorNome
};