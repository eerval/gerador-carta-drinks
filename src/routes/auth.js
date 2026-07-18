const express = require('express');
const bcrypt = require('bcryptjs');
const db = require('../config/db');
const router = express.Router();

router.get('/', (req, res) => {
  if (req.session.user) return res.redirect('/admin');
  res.redirect('/login');
});

router.get('/login', (req, res) => {
  if (req.session.user) return res.redirect('/admin');
  res.render('admin/login');
});

router.post('/login', (req, res) => {
  const { username, password } = req.body;
  const user = db.prepare('SELECT * FROM users WHERE username = ?').get(username);

  if (!user || !bcrypt.compareSync(password, user.password)) {
    req.session.flash = { type: 'error', message: 'Usuário ou senha inválidos.' };
    return res.redirect('/login');
  }

  req.session.user = { id: user.id, username: user.username, role: user.role };
  res.redirect('/admin');
});

router.get('/register', (req, res) => {
  const userCount = db.prepare('SELECT COUNT(*) as count FROM users').get().count;
  if (userCount > 0 && !req.session.user) {
    req.session.flash = { type: 'error', message: 'Registro desabilitado. Faça login primeiro.' };
    return res.redirect('/login');
  }
  res.render('admin/register');
});

router.post('/register', (req, res) => {
  const userCount = db.prepare('SELECT COUNT(*) as count FROM users').get().count;
  if (userCount > 0 && !req.session.user) {
    req.session.flash = { type: 'error', message: 'Registro desabilitado.' };
    return res.redirect('/login');
  }

  const { username, password, passwordConfirm } = req.body;

  if (!username || !password) {
    req.session.flash = { type: 'error', message: 'Preencha todos os campos.' };
    return res.redirect('/register');
  }

  if (password !== passwordConfirm) {
    req.session.flash = { type: 'error', message: 'As senhas não coincidem.' };
    return res.redirect('/register');
  }

  if (password.length < 4) {
    req.session.flash = { type: 'error', message: 'A senha deve ter pelo menos 4 caracteres.' };
    return res.redirect('/register');
  }

  const existing = db.prepare('SELECT id FROM users WHERE username = ?').get(username);
  if (existing) {
    req.session.flash = { type: 'error', message: 'Este nome de usuário já existe.' };
    return res.redirect('/register');
  }

  const hash = bcrypt.hashSync(password, 10);
  const role = userCount === 0 ? 'admin' : 'user';
  db.prepare('INSERT INTO users (username, password, role) VALUES (?, ?, ?)').run(username, hash, role);

  req.session.flash = { type: 'success', message: 'Conta criada com sucesso! Faça login.' };
  res.redirect('/login');
});

router.post('/logout', (req, res) => {
  req.session.destroy();
  res.redirect('/login');
});

module.exports = router;
