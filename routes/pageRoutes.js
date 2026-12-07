const path = require('path');
const express = require('express');

const router = express.Router();
const publicDir = path.join(__dirname, '..', 'public');

router.get('/', (req, res) => res.redirect('/login'));
router.get('/register', (req, res) => res.sendFile(path.join(publicDir, 'register.html')));
router.get('/login', (req, res) => res.sendFile(path.join(publicDir, 'login.html')));

router.get('/dashboard', (req, res) => {
  if (!req.session || !req.session.userId) {
    return res.redirect('/login');
  }
  return res.sendFile(path.join(publicDir, 'dashboard.html'));
});

router.get('/admin', (req, res) => {
  if (!req.session || !req.session.userId) {
    return res.redirect('/login');
  }
  if (req.session.role !== 'admin') {
    return res.status(403).send('Forbidden: Admins only');
  }
  return res.sendFile(path.join(publicDir, 'admin.html'));
});

module.exports = router;