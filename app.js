require('dotenv').config();

const express = require('express');
const app = express();
const path = require('path');

const PORT = process.env.PORT || 3000;

app.use(express.static('./public'));
app.use(express.json());

const authRoutes = require('./src/routes/authRoutes');
const { verificarToken } = require('./src/middleware/authMiddleware');

const clientesRoutes = require('./src/routes/clientesRoutes');
app.use('/clientes', verificarToken, clientesRoutes);
app.use('/auth', authRoutes);

app.get('/cadastro', (req, res, next) => {
  res.sendFile(path.join(__dirname, 'public', 'cadastro.html'), (erro) => {
    if (erro) {
      next(erro);
    }
  });
});
app.get('/', (req, res) => {
  res.json({ 
    mensagem: 'API de Clientes com PostgreSQL',
    versao: '3.0',
    ambiente: process.env.NODE_ENV || 'development',
    banco: 'PostgreSQL'
  });
});

// Rota não encontrada
app.use((req, res) => {
  res.status(404).json({ mensagem: 'Rota não encontrada' });
});

// Middleware central de tratamento de erros: captura tudo que é encaminhado
// via next(erro) ou lançado em handlers, evitando que erros sejam engolidos.
app.use((erro, req, res, next) => {
  console.error('❌ Erro não tratado na requisição:', erro);
  if (res.headersSent) {
    return next(erro);
  }
  res.status(erro.status || 500).json({ mensagem: 'Erro interno do servidor' });
});

// Evita que rejeições/exceções não tratadas derrubem o processo silenciosamente.
process.on('unhandledRejection', (motivo) => {
  console.error('❌ Rejeição de promessa não tratada:', motivo);
});
process.on('uncaughtException', (erro) => {
  console.error('❌ Exceção não capturada:', erro);
});

app.listen(PORT, () => {
  console.log('='.repeat(50));
  console.log('🚀 Servidor rodando!');
  console.log(`📍 URL: http://localhost:${PORT}`);
  console.log(`💾 Banco: PostgreSQL (${process.env.DB_NAME})`);
  console.log(`🌍 Ambiente: ${process.env.NODE_ENV || 'development'}`);
  console.log('='.repeat(50));
});
