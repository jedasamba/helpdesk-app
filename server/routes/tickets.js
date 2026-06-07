const express = require('express');
const router = express.Router();
const db = require('../db');
const auth = require('../middleware/auth');

router.get('/', auth, async (req, res) => {
  try {
    const [rows] = await db.query(`
      SELECT t.*, 
        u1.name as creator_name, 
        u2.name as assignee_name
      FROM tickets t
      LEFT JOIN users u1 ON t.created_by = u1.id
      LEFT JOIN users u2 ON t.assigned_to = u2.id
      ORDER BY t.created_at DESC
    `);
    res.json(rows);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.get('/:id', auth, async (req, res) => {
  try {
    const [rows] = await db.query(`
      SELECT t.*, u1.name as creator_name, u2.name as assignee_name
      FROM tickets t
      LEFT JOIN users u1 ON t.created_by = u1.id
      LEFT JOIN users u2 ON t.assigned_to = u2.id
      WHERE t.id = ?`, [req.params.id]);
    if (!rows.length) return res.status(404).json({ message: 'Ticket not found' });
    const [comments] = await db.query(`
      SELECT c.*, u.name as user_name FROM comments c
      JOIN users u ON c.user_id = u.id
      WHERE c.ticket_id = ? ORDER BY c.created_at ASC`, [req.params.id]);
    res.json({ ...rows[0], comments });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.post('/', auth, async (req, res) => {
  const { title, description, priority, category, assigned_to } = req.body;
  try {
    const [result] = await db.query(
      'INSERT INTO tickets (title, description, priority, category, created_by, assigned_to) VALUES (?, ?, ?, ?, ?, ?)',
      [title, description, priority || 'medium', category, req.user.id, assigned_to || null]
    );
    res.json({ message: 'Ticket created', id: result.insertId });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.put('/:id', auth, async (req, res) => {
  const { title, description, status, priority, category, assigned_to } = req.body;
  try {
    await db.query(
      'UPDATE tickets SET title=?, description=?, status=?, priority=?, category=?, assigned_to=? WHERE id=?',
      [title, description, status, priority, category, assigned_to || null, req.params.id]
    );
    res.json({ message: 'Ticket updated' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.delete('/:id', auth, async (req, res) => {
  try {
    await db.query('DELETE FROM tickets WHERE id = ?', [req.params.id]);
    res.json({ message: 'Ticket deleted' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.post('/:id/comments', auth, async (req, res) => {
  const { content } = req.body;
  try {
    await db.query(
      'INSERT INTO comments (ticket_id, user_id, content) VALUES (?, ?, ?)',
      [req.params.id, req.user.id, content]
    );
    res.json({ message: 'Comment added' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;