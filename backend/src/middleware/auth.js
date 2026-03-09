const { verifyToken } = require('../utils/jwt');
const User = require('../models/User');

// 验证Token的中间件
const authMiddleware = async (req, res, next) => {
  try {
    // 从请求头获取Token
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return res.status(401).json({ message: '未提供认证Token' });
    }
    
    const token = authHeader.split(' ')[1];
    
    // 验证Token
    const decoded = verifyToken(token);
    if (!decoded) {
      return res.status(401).json({ message: '无效的Token' });
    }
    
    // 查找用户
    const user = await User.findByPk(decoded.id);
    if (!user) {
      return res.status(401).json({ message: '用户不存在' });
    }
    
    // 将用户信息添加到请求对象中
    req.user = user;
    next();
  } catch (error) {
    res.status(401).json({ message: '认证失败' });
  }
};

module.exports = authMiddleware;