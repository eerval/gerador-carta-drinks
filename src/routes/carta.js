const express = require('express');
const db = require('../config/db');
const { generatePDF } = require('../services/pdfGenerator');
const router = express.Router();

router.get('/', (req, res) => {
  const theme = db.prepare('SELECT * FROM themes WHERE isActive = 1').get();
  const config = theme ? JSON.parse(theme.config) : JSON.parse(db.prepare('SELECT config FROM themes WHERE id = 1').get().config);

  const categories = db.prepare('SELECT * FROM categories ORDER BY sortOrder').all();

  const drinksByCategory = {};
  for (const cat of categories) {
    drinksByCategory[cat.id] = {
      name: cat.name,
      drinks: db.prepare('SELECT * FROM drinks WHERE categoryId = ? ORDER BY id').all(cat.id)
    };
  }

  const isPrint = req.query.print === '1';
  const layout = req.query.layout === 'vertical' ? 'vertical' : 'grid';
  res.render('carta/template', { config, categories, drinksByCategory, isPrint, layout });
});

router.get('/pdf', async (req, res) => {
  try {
    const port = process.env.PORT || 3001;
    const layout = req.query.layout === 'vertical' ? 'vertical' : 'grid';
    const htmlUrl = `http://localhost:${port}/carta?print=1&layout=${layout}`;
    const pdfBuffer = await generatePDF(htmlUrl);

    const themeName = db.prepare('SELECT config FROM themes WHERE isActive = 1').pluck().get();
    const config = JSON.parse(themeName || '{}');
    const suffix = config.name ? config.name.replace(/\s+/g, '_') : 'Carta_de_Drinks';
    const filename = `Carta_de_Drinks_${suffix}.pdf`;

    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader('Content-Disposition', `attachment; filename="${filename}"`);
    res.send(pdfBuffer);
  } catch (err) {
    console.error('Erro ao gerar PDF:', err);
    req.session.flash = { type: 'error', message: 'Erro ao gerar PDF. Tente novamente.' };
    res.redirect('/carta');
  }
});

module.exports = router;
