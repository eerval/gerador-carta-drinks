const express = require('express');
const db = require('../config/db');
const router = express.Router();

router.get('/', (req, res) => {
  const categories = db.prepare(`
    SELECT c.*, COUNT(d.id) as drinkCount
    FROM categories c
    LEFT JOIN drinks d ON c.id = d.categoryId
    GROUP BY c.id
    ORDER BY c.sortOrder
  `).all();
  res.render('admin/categories', { categories });
});

router.post('/', (req, res) => {
  const { name } = req.body;
  if (!name) {
    req.session.flash = { type: 'error', message: 'Nome da categoria é obrigatório.' };
    return res.redirect('/admin/categories');
  }

  const maxOrder = db.prepare('SELECT MAX(sortOrder) as maxOrder FROM categories').get();
  db.prepare('INSERT INTO categories (name, sortOrder) VALUES (?, ?)').run(name, (maxOrder.maxOrder || 0) + 1);

  req.session.flash = { type: 'success', message: `Categoria "${name}" criada.` };
  res.redirect('/admin/categories');
});

router.post('/:id/update', (req, res) => {
  const { name } = req.body;
  if (!name) {
    req.session.flash = { type: 'error', message: 'Nome é obrigatório.' };
    return res.redirect('/admin/categories');
  }
  db.prepare('UPDATE categories SET name = ? WHERE id = ?').run(name, req.params.id);
  req.session.flash = { type: 'success', message: 'Categoria atualizada.' };
  res.redirect('/admin/categories');
});

router.post('/:id/delete', (req, res) => {
  const cat = db.prepare('SELECT name FROM categories WHERE id = ?').get(req.params.id);
  if (cat) {
    db.prepare('UPDATE drinks SET categoryId = NULL WHERE categoryId = ?').run(req.params.id);
    db.prepare('DELETE FROM categories WHERE id = ?').run(req.params.id);
    req.session.flash = { type: 'success', message: `Categoria "${cat.name}" removida.` };
  }
  res.redirect('/admin/categories');
});

router.post('/reorder', (req, res) => {
  const { order } = req.body;
  if (Array.isArray(order)) {
    const stmt = db.prepare('UPDATE categories SET sortOrder = ? WHERE id = ?');
    const updateMany = db.transaction((items) => {
      items.forEach((id, index) => stmt.run(index + 1, id));
    });
    updateMany(order);
  }
  res.redirect('/admin/categories');
});

module.exports = router;
