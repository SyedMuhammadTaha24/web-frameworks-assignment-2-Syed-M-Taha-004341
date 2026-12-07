const express = require('express');
const { getCurrentUser, getAllUsers } = require('../controllers/userController');
const { isAuthenticated, isAdmin } = require('../middleware/authMiddleware');

const router = express.Router();

router.get('/me', isAuthenticated, getCurrentUser);
router.get('/', isAdmin, getAllUsers);

module.exports = router;