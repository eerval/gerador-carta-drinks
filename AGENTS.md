# AGENTS.md — Gerador de Carta de Drinks

## Stack
- Node.js (v24+) + Express (v5) + EJS
- SQLite via better-sqlite3
- Puppeteer-core com Chrome local para PDF
- bcryptjs para hash de senha, express-session com store SQLite
- **Não é Python** — o arquivo `gemini-code-*.py` é legado/descartado

## Comandos
- `npm start` — inicia servidor na porta 3001
- `npm run dev` — com `node --watch` (hot reload)

## Autenticação
- Usuário padrão: `admin` / `admin` (criado no seed automático)
- Registro de novos usuários via `/register`
- Middleware `requireAuth` protege todas as rotas `/admin/*`

## Estrutura de rotas
- `/` ou `/login` — login
- `/admin` — listagem de drinks
- `/admin/drinks/new`, `/admin/drinks/:id/edit` — CRUD drinks
- `/admin/categories` — CRUD categorias
- `/admin/themes` — CRUD + ativar temas
- `/carta` — visualização pública da carta (com toolbar de impressão)
- `/carta/pdf` — download do PDF (gera via Puppeteer)

## PDF Generation
- Usa `puppeteer-core` (não `puppeteer`), requer Chrome instalado localmente
- Path do Chrome em `.env`: `CHROME_PATH=C:\Program Files\Google\Chrome\Application\chrome.exe`
- A rota `/carta/pdf` acessa `http://localhost:3001/carta?print=1`
- O query param `?print=1` faz o template NÃO renderizar a toolbar flutuante
- Puppeteer usa `emulateMediaType('screen')`, então `@media print` no CSS é ignorado no PDF gerado

## Tema
- Config armazenada como JSON na coluna `themes.config`
- Renderizado como CSS variables no `<style>:root{...}</style>` do template
- `isActive=1` define qual tema está ativo (apenas 1 por vez)

## Banco de dados
- SQLite com WAL mode, arquivo `database.sqlite` na raiz
- Schema auto-criado na inicialização (`src/config/db.js`)
- Seed executa automaticamente se tabelas estiverem vazias
- Incluído no `.gitignore`

## Views
- EJS com includes em `src/views/partials/` (sidebar, flash)
- Caminhos de include são relativos ao arquivo atual
- Layout da carta em `src/views/carta/template.ejs`
- Tema aplicado via CSS variables injetadas no `<style>` do template

## Notas
- Porta padrão: 3001 (não 3000)
- `design-system.html` na raiz é output de skill de design, não faz parte do app
- Não há testes, lint, ou typecheck configurados
