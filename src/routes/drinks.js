const express = require('express');
const db = require('../config/db');
const router = express.Router();

router.get('/', (req, res) => {
  res.redirect('/admin');
});

router.get('/new', (req, res) => {
  const categories = db.prepare('SELECT * FROM categories ORDER BY sortOrder').all();
  res.render('admin/drink-form', { drink: null, categories });
});

router.post('/', (req, res) => {
  const { code, name, price, categoryId, meta, ingredients, instructions, flavorProfile, serving, decoration, isAlcoholic } = req.body;

  if (!name || !instructions) {
    req.session.flash = { type: 'error', message: 'Nome e instruções são obrigatórios.' };
    return res.redirect('/admin/drinks/new');
  }

  const ingredientsArray = typeof ingredients === 'string'
    ? ingredients.split('\n').map(i => i.trim()).filter(i => i)
    : [];

  db.prepare(`
    INSERT INTO drinks (code, name, price, categoryId, meta, ingredients, instructions, flavorProfile, serving, decoration, isAlcoholic)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `).run(
    code || null,
    name,
    price || null,
    categoryId ? parseInt(categoryId) : null,
    meta || null,
    JSON.stringify(ingredientsArray),
    instructions,
    flavorProfile || null,
    serving || null,
    decoration || null,
    isAlcoholic === 'on' ? 1 : 0
  );

  req.session.flash = { type: 'success', message: `"${name}" criado com sucesso!` };
  res.redirect('/admin');
});

router.get('/:id/edit', (req, res) => {
  const drink = db.prepare('SELECT * FROM drinks WHERE id = ?').get(req.params.id);
  if (!drink) {
    req.session.flash = { type: 'error', message: 'Drink não encontrado.' };
    return res.redirect('/admin');
  }
  const categories = db.prepare('SELECT * FROM categories ORDER BY sortOrder').all();
  drink.ingredientsList = JSON.parse(drink.ingredients).join('\n');
  res.render('admin/drink-form', { drink, categories });
});

router.post('/:id', (req, res) => {
  const { code, name, price, categoryId, meta, ingredients, instructions, flavorProfile, serving, decoration, isAlcoholic } = req.body;

  if (!name || !instructions) {
    req.session.flash = { type: 'error', message: 'Nome e instruções são obrigatórios.' };
    return res.redirect(`/admin/drinks/${req.params.id}/edit`);
  }

  const ingredientsArray = typeof ingredients === 'string'
    ? ingredients.split('\n').map(i => i.trim()).filter(i => i)
    : [];

  db.prepare(`
    UPDATE drinks SET
      code = ?, name = ?, price = ?, categoryId = ?, meta = ?,
      ingredients = ?, instructions = ?, flavorProfile = ?,
      serving = ?, decoration = ?, isAlcoholic = ?,
      updatedAt = datetime('now')
    WHERE id = ?
  `).run(
    code || null,
    name,
    price || null,
    categoryId ? parseInt(categoryId) : null,
    meta || null,
    JSON.stringify(ingredientsArray),
    instructions,
    flavorProfile || null,
    serving || null,
    decoration || null,
    isAlcoholic === 'on' ? 1 : 0,
    req.params.id
  );

  req.session.flash = { type: 'success', message: `"${name}" atualizado com sucesso!` };
  res.redirect('/admin');
});

router.post('/:id/delete', (req, res) => {
  const drink = db.prepare('SELECT name FROM drinks WHERE id = ?').get(req.params.id);
  if (drink) {
    db.prepare('DELETE FROM drinks WHERE id = ?').run(req.params.id);
    req.session.flash = { type: 'success', message: `"${drink.name}" removido.` };
  }
  res.redirect('/admin');
});

module.exports = router;
