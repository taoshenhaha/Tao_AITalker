// 错误处理中间件
const errorHandler = (err, req, res, next) => {
  console.error(err);
  
  // 处理验证错误
  if (err.name === 'ValidationError') {
    return res.status(400).json({ message: err.message });
  }
  
  // 处理唯一约束错误
  if (err.name === 'SequelizeUniqueConstraintError') {
    return res.status(400).json({ message: '用户名或邮箱已存在' });
  }
  
  // 处理其他错误
  res.status(500).json({ message: '服务器内部错误' });
};

module.exports = errorHandler;