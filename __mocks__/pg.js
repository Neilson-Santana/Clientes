// Manual mock do módulo `pg` para os testes.
// Evita que os testes abram conexões reais com o PostgreSQL quando
// `src/config/database.js` é carregado durante a coleta de cobertura.
class Pool {
  connect(callback) {
    if (typeof callback === 'function') {
      // Simula uma conexão bem-sucedida sem tocar em um banco real.
      callback(null, {}, () => {});
    }
    return Promise.resolve({ release: () => {} });
  }

  query() {
    return Promise.resolve({ rows: [], rowCount: 0 });
  }

  end() {
    return Promise.resolve();
  }
}

module.exports = { Pool };
