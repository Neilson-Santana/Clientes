function getJwtSecret() {
  return process.env.JWT_SECRET || 'secret_jwt_default';
}

module.exports = {
  getJwtSecret
};
