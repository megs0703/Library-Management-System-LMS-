const express = require('express');
const { getAllMembers, createMember, updateMember, deleteMember } = require('../controllers/memberController');
const { auth, authorize } = require('../middleware/auth');

const router = express.Router();

router.get('/', auth, authorize(['Admin', 'Librarian']), getAllMembers);
router.post('/', auth, authorize(['Admin', 'Librarian']), createMember);
router.put('/:id', auth, authorize(['Admin', 'Librarian']), updateMember);
router.delete('/:id', auth, authorize(['Admin']), deleteMember);

module.exports = router;