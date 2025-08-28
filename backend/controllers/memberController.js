const Member = require('../models/Member');

const getAllMembers = async (req, res) => {
  try {
    const members = await Member.findAll();
    res.json(members);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

const createMember = async (req, res) => {
  try {
    const memberId = await Member.create(req.body);
    res.status(201).json({ message: 'Member created successfully', memberId });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

const updateMember = async (req, res) => {
  try {
    await Member.update(req.params.id, req.body);
    res.json({ message: 'Member updated successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

const deleteMember = async (req, res) => {
  try {
    await Member.delete(req.params.id);
    res.json({ message: 'Member deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

module.exports = { getAllMembers, createMember, updateMember, deleteMember };