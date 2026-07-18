const express = require('express');
const db = require('../config/db');
const router = express.Router();

router.get('/', (req, res) => {
  const drinks = db.prepare(`
    SELECT d.*, c.name as categoryName
    FROM drinks d
    LEFT JOIN categories c ON d.categoryId = c.id
    ORDER BY c.sortOrder, d.id
  `).all();
  const categories = db.prepare('SELECT * FROM categories ORDER BY sortOrder').all();
  res.render('admin/dashboard', { drinks, categories });
});

module.exports = router;
