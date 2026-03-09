const jwt = require('jsonwebtoken');

// JWT配置
const JWT_SECRET = 'your_jwt_secret_key';
const JWT_EXPIRES_IN = '24h';

// 生成Token
const generateToken = (userId) => {
  return jwt.sign(
    { id: userId },
    JWT_SECRET,
    { expiresIn: JWT_EXPIRES_IN }
  );
};

// 验证Token
const verifyToken = (token) => {
  try {
    return jwt.verify(token, JWT_SECRET);
  } catch (error) {
    return null;
  }
};

module.exports = {
  generateToken,
  verifyToken
};