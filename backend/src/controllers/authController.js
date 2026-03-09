const { body, validationResult } = require('express-validator');
const User = require('../models/User');
const { generateToken } = require('../utils/jwt');

// 验证注册数据
const validateRegister = [
  body('username').notEmpty().withMessage('用户名不能为空'),
  body('email').isEmail().withMessage('请输入有效的邮箱'),
  body('password').isLength({ min: 8 }).withMessage('密码至少8位').matches(/^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{8,}$/).withMessage('密码必须包含字母和数字'),
  body('confirmPassword').custom((value, { req }) => {
    if (value !== req.body.password) {
      throw new Error('两次输入的密码不一致');
    }
    return true;
  })
];

// 验证登录数据
const validateLogin = [
  body('email').isEmail().withMessage('请输入有效的邮箱'),
  body('password').notEmpty().withMessage('密码不能为空')
];

// 注册用户
const register = async (req, res, next) => {
  try {
    // 验证请求数据
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }
    
    const { username, email, password } = req.body;
    
    // 检查用户名是否已存在
    const existingUser = await User.findOne({ where: { email } });
    if (existingUser) {
      return res.status(400).json({ message: '邮箱已被注册' });
    }
    
    // 检查邮箱是否已存在
    const existingEmail = await User.findOne({ where: { username } });
    if (existingEmail) {
      return res.status(400).json({ message: '用户名已被使用' });
    }
    
    // 创建新用户
    const user = await User.create({
      username,
      email,
      password_hash: password
    });
    
    res.status(201).json({ message: '注册成功', user: { id: user.id, username: user.username, email: user.email } });
  } catch (error) {
    next(error);
  }
};

// 用户登录
const login = async (req, res, next) => {
  try {
    // 验证请求数据
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }
    
    const { email, password } = req.body;
    
    // 查找用户
    const user = await User.findOne({ where: { email } });
    if (!user) {
      return res.status(400).json({ message: '邮箱或密码错误' });
    }
    
    // 验证密码
    const isValidPassword = await user.validatePassword(password);
    if (!isValidPassword) {
      return res.status(400).json({ message: '邮箱或密码错误' });
    }
    
    // 生成Token
    const token = generateToken(user.id);
    
    res.status(200).json({
      message: '登录成功',
      token,
      user: {
        id: user.id,
        username: user.username,
        email: user.email,
        role: 'user',
        permissions: ['user-management', 'role-management', 'system-management']
      }
    });
  } catch (error) {
    next(error);
  }
};

// 用户退出
const logout = (req, res) => {
  // 这里可以添加Token黑名单逻辑，或者让客户端清除Token
  res.status(200).json({ message: '退出成功' });
};

// 获取当前用户信息
const getMe = (req, res) => {
  res.status(200).json({
    user: {
      id: req.user.id,
      username: req.user.username,
      email: req.user.email,
      role: 'user',
      permissions: ['user-management', 'role-management', 'system-management'],
      created_at: req.user.createdAt
    }
  });
};

module.exports = {
  register,
  login,
  logout,
  getMe,
  validateRegister,
  validateLogin
};