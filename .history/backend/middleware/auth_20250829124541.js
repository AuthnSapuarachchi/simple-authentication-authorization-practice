const express = require('express');
const { getUsers, addUser, updateUser, deleteUser } = require('../controllers/userController');
const authMiddleware = require('../middleware/auth');
const authorizeRoles = require('../middleware/authorizeRoles');

const router = express.Router();

// Protect routes and restrict based on roles
router.use(authMiddleware);

router.get('/', authorizeRoles('admin', 'manager'), getUsers);
router.post('/', authorizeRoles('admin'), addUser);
router.put('/:id', authorizeRoles('admin'), updateUser);
router.delete('/:id', authorizeRoles('admin'), deleteUser);

module.exports = router;
