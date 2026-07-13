function parseIntegerParam(value) {
  const parsedValue = Number.parseInt(value, 10);
  return Number.isNaN(parsedValue) ? null : parsedValue;
}

function pickRequiredFields(source, fields) {
  const values = source || {};
  const data = Object.fromEntries(fields.map((field) => [field, values[field]]));
  return Object.values(data).every(Boolean) ? data : null;
}

function sendInternalServerError(res, mensagem, erro) {
  return res.status(500).json({
    mensagem,
    erro: erro.message
  });
}

function sendResourceNotFound(res, resourceName, id) {
  return res.status(404).json({
    mensagem: `${resourceName} ${id} não encontrado`
  });
}

module.exports = {
  parseIntegerParam,
  pickRequiredFields,
  sendInternalServerError,
  sendResourceNotFound
};
