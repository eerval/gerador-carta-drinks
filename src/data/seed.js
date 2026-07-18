const bcrypt = require('bcryptjs');
const db = require('../config/db');

function seed() {
  const hasUsers = db.prepare('SELECT COUNT(*) as count FROM users').get();
  if (hasUsers.count === 0) {
    const hash = bcrypt.hashSync('admin', 10);
    db.prepare('INSERT INTO users (username, password, role) VALUES (?, ?, ?)').run('admin', hash, 'admin');
    console.log('  [seed] Usuário admin/admin criado');
  }

  const hasThemes = db.prepare('SELECT COUNT(*) as count FROM themes').get();
  if (hasThemes.count === 0) {
    const insert = db.prepare('INSERT INTO themes (name, isBuiltin, isActive, config) VALUES (?, ?, ?, ?)');

    insert.run('Escuro & Dourado', 1, 1, JSON.stringify({
      name: 'Escuro & Dourado',
      colors: {
        bg: '#121212',
        accent: '#c8a870',
        text: '#e0e0e0',
        cardBg: '#1a1a1a',
        cardBorder: '#2a2a2a',
        sectionTitle: '#ffffff',
        sectionBorder: '#c8a870',
        meta: '#999999',
        instructions: '#b0b0b0',
        instructionsStrong: '#e0e0e0',
        flavorBg: '#c8a870',
        flavorText: '#121212',
        headerBorder: '#c8a870',
        headerSubtitle: '#888888',
        dosesCell: '#888888'
      },
      fonts: {
        heading: 'Georgia, serif',
        body: 'Helvetica, Arial, sans-serif'
      }
    }));

    insert.run('Claro & Elegante', 1, 0, JSON.stringify({
      name: 'Claro & Elegante',
      colors: {
        bg: '#faf8f5',
        accent: '#b8965a',
        text: '#3a3a3a',
        cardBg: '#ffffff',
        cardBorder: '#e8e0d4',
        sectionTitle: '#2a2a2a',
        sectionBorder: '#b8965a',
        meta: '#777777',
        instructions: '#555555',
        instructionsStrong: '#2a2a2a',
        flavorBg: '#b8965a',
        flavorText: '#ffffff',
        headerBorder: '#b8965a',
        headerSubtitle: '#888888',
        dosesCell: '#777777'
      },
      fonts: {
        heading: 'Georgia, serif',
        body: 'Arial, sans-serif'
      }
    }));

    insert.run('Naval & Branco', 1, 0, JSON.stringify({
      name: 'Naval & Branco',
      colors: {
        bg: '#0a1628',
        accent: '#d4af37',
        text: '#e0e0e0',
        cardBg: '#0f2040',
        cardBorder: '#1a3055',
        sectionTitle: '#ffffff',
        sectionBorder: '#d4af37',
        meta: '#8899bb',
        instructions: '#aabbcc',
        instructionsStrong: '#ffffff',
        flavorBg: '#d4af37',
        flavorText: '#0a1628',
        headerBorder: '#d4af37',
        headerSubtitle: '#667799',
        dosesCell: '#8899bb'
      },
      fonts: {
        heading: 'Georgia, serif',
        body: 'Helvetica, Arial, sans-serif'
      }
    }));

    insert.run('Minerals', 1, 0, JSON.stringify({
      name: 'Minerals',
      colors: {
        bg: '#1a2e1a',
        accent: '#b87333',
        text: '#e0e0e0',
        cardBg: '#223322',
        cardBorder: '#2e4a2e',
        sectionTitle: '#ffffff',
        sectionBorder: '#b87333',
        meta: '#88aa88',
        instructions: '#aabb99',
        instructionsStrong: '#ffffff',
        flavorBg: '#b87333',
        flavorText: '#ffffff',
        headerBorder: '#b87333',
        headerSubtitle: '#779977',
        dosesCell: '#88aa88'
      },
      fonts: {
        heading: 'Georgia, serif',
        body: 'Helvetica, Arial, sans-serif'
      }
    }));

    insert.run('Vintage', 1, 0, JSON.stringify({
      name: 'Vintage',
      colors: {
        bg: '#f5e6d3',
        accent: '#7a1a2e',
        text: '#3a2a1a',
        cardBg: '#faf3ea',
        cardBorder: '#d4c4b0',
        sectionTitle: '#4a1520',
        sectionBorder: '#7a1a2e',
        meta: '#8a7a6a',
        instructions: '#5a4a3a',
        instructionsStrong: '#3a2a1a',
        flavorBg: '#7a1a2e',
        flavorText: '#faf3ea',
        headerBorder: '#7a1a2e',
        headerSubtitle: '#8a7a6a',
        dosesCell: '#8a7a6a'
      },
      fonts: {
        heading: 'Georgia, serif',
        body: 'Georgia, serif'
      }
    }));

    console.log('  [seed] 5 temas criados');
  }

  const hasCategories = db.prepare('SELECT COUNT(*) as count FROM categories').get();
  if (hasCategories.count === 0) {
    const insert = db.prepare('INSERT INTO categories (name, sortOrder) VALUES (?, ?)');
    insert.run('Coquetéis & Clássicos', 1);
    insert.run('Doses', 2);
    insert.run('Drinks Sem Álcool', 3);
    console.log('  [seed] 3 categorias criadas');
  }

  const hasDrinks = db.prepare('SELECT COUNT(*) as count FROM drinks').get();
  if (hasDrinks.count === 0) {
    const insert = db.prepare(`
      INSERT INTO drinks (code, name, price, categoryId, meta, ingredients, instructions, flavorProfile, serving, decoration, isAlcoholic)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);

    const catCoquetel = 1;
    const catDoses = 2;
    const catSemAlcool = 3;

    const drinks = [
      { code: '300/301', name: 'Caipirinha / Caipiroska', price: '18,00 / 20,00', cat: catCoquetel, meta: 'Sabores: Limão, morango, maracujá ou vinho. Opcional: borda de sal.', ingredients: JSON.stringify(['50 ml de destilado (Pinga, Vodka ou Saquê)', '1 limão (8 pedaços) ou 7 morangos médios', '100 ml de polpa/suco de maracujá (opcional)', '2 colheres de açúcar']), instructions: 'Coloque a fruta, o açúcar e o destilado na coqueteleira. Macere bem (exceto o maracujá). Chacoalhe até a coqueteleira ficar gelada.', flavor: 'Doce Cítrico', serving: null, deco: null, alc: 1 },
      { code: '302', name: 'Gin Tônica', price: '20,00', cat: catCoquetel, meta: 'Opções: Laranja, limão, morango, frutas vermelhas, maçã verde, tangerina, melancia ou maracujá.', ingredients: JSON.stringify(['60 ml de gin', '25 ml de suco de limão ou laranja', '10 ml de xarope (se escolhido)', '1 rodela de laranja ou limão', 'Água tônica para completar']), instructions: 'Na taça, adicione o suco, bastante gelo, o gin e a tônica. Finalize com a fruta e especiarias.', flavor: 'Cítrico Refrescante', serving: null, deco: null, alc: 1 },
      { code: '303', name: 'Aperol Spritz', price: '30,00', cat: catCoquetel, meta: null, ingredients: JSON.stringify(['150 ml de Aperol', '100 ml de espumante brut', '50 ml de água com gás']), instructions: 'Em uma taça com bastante gelo, adicione os ingredientes. Misture levemente e finalize com uma fatia de laranja.', flavor: 'Amargo Leve e Adoçado', serving: null, deco: 'Fatia de laranja', alc: 1 },
      { code: '04', name: 'Cuba Cereza', price: '30,00', cat: catCoquetel, meta: null, ingredients: JSON.stringify(['50 ml de rum', '15 ml de suco de limão', '40 ml de xarope de cereja', 'Coca-Cola para completar']), instructions: 'Em um copo com gelo, adicione o rum, o xarope e o limão. Mexa levemente e complete com Coca-Cola.', flavor: 'Doce Refrescante', serving: null, deco: null, alc: 1 },
      { code: '305', name: 'Litoral Vermelho', price: '20,00', cat: catCoquetel, meta: null, ingredients: JSON.stringify(['100 ml de groselha', '50 ml de vodka', 'Refrigerante de limão para completar']), instructions: 'Em um copo com gelo, adicione a groselha e a vodka. Mexa levemente e complete com o refrigerante.', flavor: 'Doce Frutado', serving: null, deco: null, alc: 1 },
      { code: null, name: 'Brasileirinho', price: null, cat: catCoquetel, meta: 'Servir em: Copo de caipirinha Logo 51', ingredients: JSON.stringify(['50 ml de pinga', '100 ml de melaço', '1 limão']), instructions: 'Coloque o limão e o melaço no copo e macere bem. Adicione gelo, acrescente a pinga e mexa até incorporar.', flavor: 'Doce com toque de acidez', serving: 'Copo de caipirinha Logo 51', deco: null, alc: 1 },
      { code: null, name: 'Drink Red Bull', price: null, cat: catCoquetel, meta: 'Servir em: Taça de vinho', ingredients: JSON.stringify(['50 ml de vodka ou gin', '25 ml de xarope de preferência', 'Red Bull para completar']), instructions: 'Coloque bastante gelo na taça, adicione o destilado e o xarope. Complete com Red Bull e mexa suavemente.', flavor: 'Doce e Energético', serving: 'Taça de vinho', deco: null, alc: 1 },
      { code: null, name: 'Mojito', price: null, cat: catCoquetel, meta: 'Servir em: Copo Longo', ingredients: JSON.stringify(['60 ml de Rum branco', '15 ml de super suco de limão', '7 folhas de Hortelã', '1 colher de açúcar', '15 ml de Água com gás']), instructions: 'Macere gentilmente a hortelã no fundo do copo. Adicione rum, limão e açúcar. Mexa. Encha com gelo moído, mexa mais. Complete com água com gás.', flavor: 'Cítrico Refrescante', serving: 'Copo Longo', deco: null, alc: 1 },
      { code: null, name: 'Negroni', price: null, cat: catCoquetel, meta: 'Servir em: Copo de whisky | Decoração: 1 rodela de laranja', ingredients: JSON.stringify(['30 ml de gin', '30 ml de Campari', '30 ml de vermute rosso']), instructions: 'Coloque bastante gelo no copo, adicione os ingredientes. Mexa suavemente até resfriar e incorporar.', flavor: 'Amargo, Intenso e Equilibrado', serving: 'Copo de whisky', deco: '1 rodela de laranja', alc: 1 },
      { code: null, name: 'Sex on the Beach', price: null, cat: catCoquetel, meta: 'Servir em: Copo longo', ingredients: JSON.stringify(['50 ml de rum', '20 ml de groselha', 'Suco de laranja para completar']), instructions: 'Coloque a groselha no copo, adicione gelo, o rum e complete com suco de laranja. Mexa suavemente.', flavor: 'Doce, Frutado e Ácido', serving: 'Copo longo', deco: null, alc: 1 },
      { code: null, name: 'Margarita', price: null, cat: catCoquetel, meta: 'Servir em: Copo baixo | Decoração: Meia borda de sal', ingredients: JSON.stringify(['50 ml de Tequila', '40 ml de suco de laranja', '40 ml de suco de limão', '1 colher de açúcar']), instructions: 'Bata os sucos, o açúcar e gelo na coqueteleira até gelar bem. Coe para o copo com borda de sal.', flavor: 'Cítrico e Levemente Salgado', serving: 'Copo baixo', deco: 'Meia borda de sal', alc: 1 },
      { code: null, name: 'Tropicaxi', price: null, cat: catCoquetel, meta: 'Servir em: Copo longo | Decoração: Folha de abacaxi e hortelã', ingredients: JSON.stringify(['60 ml de rum', '40 ml de super suco de limão', '1 fatia de abacaxi e 6 folhas de hortelã', '1 colher de açúcar']), instructions: 'Macere o abacaxi, a hortelã e açúcar na coqueteleira. Adicione gelo, rum e limão. Bata bem e sirva.', flavor: 'Tropical, Doce e Cítrico', serving: 'Copo longo', deco: 'Folha de abacaxi e hortelã', alc: 1 },
      { code: null, name: 'Moscow Mule', price: null, cat: catCoquetel, meta: 'Finalização: Raspas de limão e espuma de gengibre', ingredients: JSON.stringify(['50 ml de vodka', '25 ml de suco de limão e 25 ml de xarope de açúcar', '15 ml de xarope de gengibre', 'Água com gás para completar']), instructions: 'Bata na coqueteleira a vodka, xaropes e limão com gelo. Coe para o copo, complete com água com gás e cubra com a espuma.', flavor: 'Cítrico e Picante', serving: null, deco: 'Raspas de limão e espuma de gengibre', alc: 1 },
      { code: null, name: 'Red Label 100ml', price: null, cat: catDoses, meta: null, ingredients: JSON.stringify([]), instructions: 'Dose direta.', flavor: null, serving: null, deco: null, alc: 1 },
      { code: null, name: 'Vodka 50ml', price: null, cat: catDoses, meta: null, ingredients: JSON.stringify([]), instructions: 'Dose direta.', flavor: null, serving: null, deco: null, alc: 1 },
      { code: null, name: 'Chivas 100ml', price: null, cat: catDoses, meta: null, ingredients: JSON.stringify([]), instructions: 'Dose direta.', flavor: null, serving: null, deco: null, alc: 1 },
      { code: null, name: 'Pinga 50ml', price: null, cat: catDoses, meta: null, ingredients: JSON.stringify([]), instructions: 'Dose direta.', flavor: null, serving: null, deco: null, alc: 1 },
      { code: null, name: 'Campari 100ml', price: null, cat: catDoses, meta: null, ingredients: JSON.stringify([]), instructions: 'Dose direta.', flavor: null, serving: null, deco: null, alc: 1 },
      { code: null, name: 'Limão Espremido 50ml', price: null, cat: catDoses, meta: null, ingredients: JSON.stringify([]), instructions: 'Dose direta.', flavor: null, serving: null, deco: null, alc: 0 },
      { code: null, name: 'Mar Vermelho', price: null, cat: catSemAlcool, meta: 'Servir em: Copo de suco', ingredients: JSON.stringify(['100 ml de groselha', '50 ml de super suco de limão', 'Soda para completar']), instructions: 'Coloque bastante gelo no copo, adicione a groselha e o limão. Complete com soda e mexa suavemente.', flavor: 'Doce e Refrescante', serving: 'Copo de suco', deco: null, alc: 0 },
      { code: null, name: 'Caipirinha Sem Álcool', price: null, cat: catSemAlcool, meta: 'Servir em: Copo triângulo', ingredients: JSON.stringify(['1 limão em 8 pedaços', '6 morangos ou 2 colheres de maracujá', 'Açúcar a gosto', 'Água com gás ou guaraná para completar']), instructions: 'Macere a fruta com açúcar no copo. Adicione gelo, complete com a bebida gasosa e mexa suavemente.', flavor: 'Doce, Frutado e Refrescante', serving: 'Copo triângulo', deco: null, alc: 0 },
      { code: null, name: 'Cherry Coke', price: null, cat: catSemAlcool, meta: 'Servir em: Copo de suco', ingredients: JSON.stringify(['50 ml de xarope de amarena', 'Coca-Cola para completar']), instructions: 'Coloque o xarope no copo, adicione bastante gelo e complete com Coca-Cola. Mexa suavemente.', flavor: 'Doce Cítrico', serving: 'Copo de suco', deco: null, alc: 0 },
      { code: null, name: 'Love on the Beach', price: null, cat: catSemAlcool, meta: 'Servir em: Copo longo', ingredients: JSON.stringify(['20 ml de groselha', 'Suco de laranja para completar']), instructions: 'Coloque a groselha no copo, adicione gelo e complete com suco de laranja. Mexa suavemente.', flavor: 'Doce e Suave', serving: 'Copo longo', deco: null, alc: 0 },
      { code: null, name: 'Soda Italiana', price: null, cat: catSemAlcool, meta: 'Servir em: Copo de suco', ingredients: JSON.stringify(['50 ml de xarope do sabor escolhido', 'Água com gás para completar']), instructions: 'Coloque bastante gelo no copo, adicione o xarope e complete com água com gás. Mexa suavemente.', flavor: 'Refrescante', serving: 'Copo de suco', deco: null, alc: 0 }
    ];

    for (const d of drinks) {
      insert.run(d.code, d.name, d.price, d.cat, d.meta, d.ingredients, d.instructions, d.flavor, d.serving, d.deco, d.alc);
    }
    console.log(`  [seed] ${drinks.length} drinks criados`);
  }
}

module.exports = seed;
