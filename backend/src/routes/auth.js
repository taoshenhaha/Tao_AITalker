const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');
const authMiddleware = require('../middleware/auth');

// 注册路由
router.post('/register', authController.validateRegister, authController.register);

// 登录路由
router.post('/login', authController.validateLogin, authController.login);

// 退出路由
router.post('/logout', authController.logout);

// 获取当前用户信息路由（需要认证）
router.get('/me', authMiddleware, authController.getMe);

module.exports = router;