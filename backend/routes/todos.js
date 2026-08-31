const express = require('express');
const router = express.Router();
const Todo = require('../models/Todo');
const authMiddleware = require('../Middleware/auth');

// Apply auth check to every route in this file
router.use(authMiddleware);

// GET all todos (excluding soft-deleted ones) - only this user's
router.get('/', async (req, res) => {
  try {
    const todos = await Todo.find({ isDeleted: false, userId: req.userId }).sort({ createdAt: -1 });
    res.json(todos);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET all soft-deleted todos (trash) - only this user's
router.get('/trash', async (req, res) => {
  try {
    const todos = await Todo.find({ isDeleted: true, userId: req.userId }).sort({ updatedAt: -1 });
    res.json(todos);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST a new todo
router.post('/', async (req, res) => {
  try {
    const newTodo = new Todo({
      text: req.body.text,
      dueDate: req.body.dueDate || null,
      category: req.body.category || 'Other',
      userId: req.userId
    });
    const savedTodo = await newTodo.save();
    res.status(201).json(savedTodo);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// PUT (update) a todo - only if it belongs to this user
router.put('/:id', async (req, res) => {
  try {
    const updatedTodo = await Todo.findOneAndUpdate(
      { _id: req.params.id, userId: req.userId },
      req.body,
      { returnDocument: 'after' }
    );
    if (!updatedTodo) return res.status(404).json({ error: 'Todo not found' });
    res.json(updatedTodo);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Restore a soft-deleted todo - only if it belongs to this user
router.put('/:id/restore', async (req, res) => {
  try {
    const restored = await Todo.findOneAndUpdate(
      { _id: req.params.id, userId: req.userId },
      { isDeleted: false },
      { returnDocument: 'after' }
    );
    if (!restored) return res.status(404).json({ error: 'Todo not found' });
    res.json(restored);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Permanently delete a todo - only if it belongs to this user
router.delete('/:id/permanent', async (req, res) => {
  try {
    const deleted = await Todo.findOneAndDelete({ _id: req.params.id, userId: req.userId });
    if (!deleted) return res.status(404).json({ error: 'Todo not found' });
    res.json({ message: 'Todo permanently deleted' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Soft delete a todo (move to trash) - only if it belongs to this user
router.delete('/:id', async (req, res) => {
  try {
    const updated = await Todo.findOneAndUpdate(
      { _id: req.params.id, userId: req.userId },
      { isDeleted: true },
      { returnDocument: 'after' }
    );
    if (!updated) return res.status(404).json({ error: 'Todo not found' });
    res.json({ message: 'Todo moved to trash', todo: updated });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
