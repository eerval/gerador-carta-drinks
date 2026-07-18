require('dotenv').config();
const express = require('express');
const session = require('express-session');
const SqliteStore = require('better-sqlite3-session-store')(session);
const path = require('path');
const db = require('./config/db');
const seed = require('./data/seed');

const app = express();
const PORT = process.env.PORT || 3001;

seed();

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

app.use(express.static(path.join(__dirname, 'public')));
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

app.use(session({
  store: new SqliteStore({
    client: db,
    expired: { clear: true, intervalMs: 900000 }
  }),
  secret: process.env.SESSION_SECRET || 'fallback-secret',
  resave: false,
  saveUninitialized: false,
  cookie: { maxAge: 24 * 60 * 60 * 1000 }
}));

app.use((req, res, next) => {
  res.locals.user = req.session.user || null;
  res.locals.flash = req.session.flash || null;
  req.session.flash = null;
  next();
});

function requireAuth(req, res, next) {
  if (!req.session.user) {
    req.session.flash = { type: 'error', message: 'Faça login para acessar.' };
    return res.redirect('/login');
  }
  next();
}

const authRoutes = require('./routes/auth');
const adminRoutes = require('./routes/admin');
const drinksRoutes = require('./routes/drinks');
const categoriesRoutes = require('./routes/categories');
const themesRoutes = require('./routes/themes');
const cartaRoutes = require('./routes/carta');

app.use('/', authRoutes);
app.use('/admin', requireAuth, adminRoutes);
app.use('/admin/drinks', requireAuth, drinksRoutes);
app.use('/admin/categories', requireAuth, categoriesRoutes);
app.use('/admin/themes', requireAuth, themesRoutes);
app.use('/carta', cartaRoutes);

app.listen(PORT, () => {
  console.log(`\n  Gerador de Carta de Drinks`);
  console.log(`  Servidor rodando em: http://localhost:${PORT}`);
  console.log(`  Admin: http://localhost:${PORT}/login`);
  console.log(`  Carta: http://localhost:${PORT}/carta\n`);
});

process.on('uncaughtException', err => {
  console.error('UNCAUGHT:', err);
});
process.on('unhandledRejection', err => {
  console.error('UNHANDLED:', err);
});
