const express = require('express');
const db = require('../config/db');
const router = express.Router();

router.get('/new', (req, res) => {
  res.render('admin/theme-new');
});

router.get('/', (req, res) => {
  const themes = db.prepare('SELECT * FROM themes ORDER BY isBuiltin DESC, name').all();
  themes.forEach(t => {
    t.configParsed = JSON.parse(t.config);
  });
  res.render('admin/themes', { themes });
});

router.post('/', (req, res) => {
  const { name, bg, accent, text, cardBg, cardBorder, heading, bodyFont } = req.body;

  if (!name) {
    req.session.flash = { type: 'error', message: 'Nome do tema é obrigatório.' };
    return res.redirect('/admin/themes');
  }

  const config = {
    name,
    colors: {
      bg: bg || '#121212',
      accent: accent || '#c8a870',
      text: text || '#e0e0e0',
      cardBg: cardBg || '#1a1a1a',
      cardBorder: cardBorder || '#2a2a2a',
      sectionTitle: '#ffffff',
      sectionBorder: accent || '#c8a870',
      meta: '#999999',
      instructions: '#b0b0b0',
      instructionsStrong: '#e0e0e0',
      flavorBg: accent || '#c8a870',
      flavorText: bg || '#121212',
      headerBorder: accent || '#c8a870',
      headerSubtitle: '#888888',
      dosesCell: '#888888'
    },
    fonts: {
      heading: heading || 'Georgia, serif',
      body: bodyFont || 'Helvetica, Arial, sans-serif'
    }
  };

  db.prepare('INSERT INTO themes (name, isBuiltin, isActive, config) VALUES (?, 0, 0, ?)').run(name, JSON.stringify(config));

  req.session.flash = { type: 'success', message: `Tema "${name}" criado.` };
  res.redirect('/admin/themes');
});

router.post('/:id/activate', (req, res) => {
  db.prepare('UPDATE themes SET isActive = 0').run();
  db.prepare('UPDATE themes SET isActive = 1 WHERE id = ?').run(req.params.id);
  req.session.flash = { type: 'success', message: 'Tema ativado!' };
  res.redirect('/admin/themes');
});

router.post('/:id/delete', (req, res) => {
  const theme = db.prepare('SELECT name, isBuiltin FROM themes WHERE id = ?').get(req.params.id);
  if (theme && theme.isBuiltin) {
    req.session.flash = { type: 'error', message: 'Não é possível remover temas padrão.' };
    return res.redirect('/admin/themes');
  }
  if (theme) {
    db.prepare('DELETE FROM themes WHERE id = ?').run(req.params.id);
    req.session.flash = { type: 'success', message: `Tema "${theme.name}" removido.` };
  }
  res.redirect('/admin/themes');
});

module.exports = router;
