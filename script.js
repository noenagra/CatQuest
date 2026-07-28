const API_BASE = 'https://cataas.com';

const NAMES = [
  'Felindor', 'Garravius', 'Minina', 'Zarpas', 'Pelusa',
  'Bigotín', 'Sombra', 'Llamita', 'Nieve', 'Tormenta',
  'Mísifu', 'Garfieldor', 'Lunaris', 'Solarius', 'Colmillos',
  'Azabache', 'Canela', 'Tigresa', 'Leoncio', 'Pantera'
];

const CLASSES = [
  'Guerrero', 'Mago', 'Ladrón', 'Paladín', 'Arquero',
  'Druida', 'Brujo', 'Caballero', 'Asesino', 'Bardo'
];

const ABILITIES = [
  'Garra Sombría', 'Llama Eterna', 'Escarcha Mortal',
  'Rugido del Vacío', 'Colmillo de Plata', 'Cola Espinosa',
  'Maullido Hipnótico', 'Zarpazo Relámpago', 'Salto Dimensional',
  'Arañazo Infernal', 'Rayo Felino', 'Niebla Misteriosa',
  'Patada Giratoria', 'Bufido Venenoso', 'Mirada Penetrante',
  'Ronroneo Curativo', 'Golpe de Cola', 'Uña Venenosa'
];

const DESCRIPTIONS = [
  'Un felino legendario que ha cruzado nueve dimensiones en busca de aventuras.',
  'Surgido de las cenizas de una constelación olvidada, este gato domina el arte de la guerra.',
  'De espíritu indomable y mirada astuta, siempre encuentra el punto débil de sus enemigos.',
  'Guardián de los antiguos secretos felinos, su sabiduría es tan profunda como el océano.',
  'Nacido bajo un eclipse lunar, posee poderes que ni él mismo comprende del todo.',
  'Ágil como el viento y silencioso como la noche, es el explorador perfecto.',
  'Su ronroneo tiene el poder de sanar heridas y calmar las tormentas más feroces.',
  'Portador de la llama sagrada de los antiguos felinos, su poder arde con intensidad.',
  'Maestro del camuflaje y la estrategia, ningún enemigo puede anticipar sus movimientos.',
  'Heredero de una estirpe de gatos místicos que protegieron los templos de Atlántida.'
];

const RARITIES = [
  { id: 'common', name: 'Común', color: '#9e9e9e', statMult: 0.6, weight: 40 },
  { id: 'uncommon', name: 'Poco Común', color: '#4caf50', statMult: 0.8, weight: 30 },
  { id: 'rare', name: 'Raro', color: '#2196f3', statMult: 1.0, weight: 18 },
  { id: 'epic', name: 'Épico', color: '#9c27b0', statMult: 1.2, weight: 9 },
  { id: 'legendary', name: 'Legendario', color: '#ff9800', statMult: 1.5, weight: 3 }
];

const STAT_NAMES = [
  { id: 'Hp', icon: '❤️', label: 'Vida' },
  { id: 'Atk', icon: '⚔️', label: 'Ataque' },
  { id: 'Def', icon: '🛡️', label: 'Defensa' },
  { id: 'Mag', icon: '🔮', label: 'Magia' },
  { id: 'Spd', icon: '💨', label: 'Velocidad' }
];

const GUILD_PREFIXES = ['Los', 'Las', 'La', 'El'];
const GUILD_NOUNS = [
  'Zarpas', 'Colmillos', 'Garras', 'Bigotes', 'Pelusas',
  'Sombras', 'Llamas', 'Colas', 'Ronroneos', 'Arañazos',
  'Maullidos', 'Patas', 'Ojos', 'Bigoteras', 'Bufidos'
];
const GUILD_SUFFIXES = [
  'de Plata', 'de Oro', 'del Fuego', 'de la Noche', 'del Viento',
  'de Acero', 'del Destino', 'del Sol', 'de la Luna', 'Eternos',
  'de Hierro', 'de Bronce', 'del Alba', 'del Crepúsculo', 'del Norte'
];

let currentHero = null;
let currentImageUrl = '';
let guild = [];

function pickRandom(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

function pickWeightedRarity() {
  const totalWeight = RARITIES.reduce((sum, r) => sum + r.weight, 0);
  let roll = Math.random() * totalWeight;
  for (const r of RARITIES) {
    roll -= r.weight;
    if (roll <= 0) return r;
  }
  return RARITIES[0];
}

function randomStat(baseMult) {
  const base = 40 + Math.random() * 60;
  return Math.min(99, Math.max(1, Math.round(base * baseMult)));
}

function generateHero() {
  const rarity = pickWeightedRarity();
  const level = 1 + Math.floor(Math.random() * 99);

  return {
    name: pickRandom(NAMES),
    heroClass: pickRandom(CLASSES),
    rarity,
    level,
    stats: {
      Hp: randomStat(rarity.statMult),
      Atk: randomStat(rarity.statMult),
      Def: randomStat(rarity.statMult),
      Mag: randomStat(rarity.statMult),
      Spd: randomStat(rarity.statMult)
    },
    ability: pickRandom(ABILITIES),
    description: pickRandom(DESCRIPTIONS)
  };
}

function generateGuildName() {
  const p = pickRandom(GUILD_PREFIXES);
  const n = pickRandom(GUILD_NOUNS);
  const s = pickRandom(GUILD_SUFFIXES);
  return p + ' ' + n + ' ' + s;
}

const statFillColors = {
  common: '#9e9e9e', uncommon: '#4caf50', rare: '#2196f3',
  epic: '#9c27b0', legendary: '#ff9800'
};

function updateCard(hero) {
  const card = document.getElementById('card');
  const catImage = document.getElementById('catImage');
  const levelBadge = document.getElementById('levelBadge');
  const rarityBadge = document.getElementById('rarityBadge');
  const heroName = document.getElementById('heroName');
  const heroClass = document.getElementById('heroClass');
  const heroRarity = document.getElementById('heroRarity');
  const abilityName = document.getElementById('abilityName');
  const heroDesc = document.getElementById('heroDesc');

  const rId = hero.rarity.id;
  card.className = 'card rarity-' + rId;

  catImage.alt = hero.name;
  levelBadge.textContent = 'Nv. ' + hero.level;
  rarityBadge.textContent = hero.rarity.name;
  heroName.textContent = hero.name;
  heroClass.textContent = 'Clase: ' + hero.heroClass;
  heroRarity.textContent = '✦ ' + hero.rarity.name + ' ✦';
  heroRarity.style.color = hero.rarity.color;
  abilityName.textContent = '✨ ' + hero.ability;
  heroDesc.textContent = hero.description;

  const fillColor = statFillColors[rId] || '#9e9e9e';

  STAT_NAMES.forEach(stat => {
    const el = document.getElementById('stat' + stat.id);
    if (!el) return;
    const fill = el.querySelector('.stat-fill');
    const value = el.querySelector('.stat-value');
    const val = hero.stats[stat.id];
    fill.style.width = val + '%';
    fill.style.background = fillColor;
    value.textContent = val;
  });
}

function fetchCatImage() {
  return new Promise((resolve, reject) => {
    const img = new Image();
    const url = API_BASE + '/cat?t=' + Date.now() + '_' + Math.random();
    let done = false;
    img.onload = () => { if (!done) { done = true; resolve(url); } };
    img.onerror = () => { if (!done) { done = true; reject(new Error('No se pudo cargar la imagen del gato')); } };
    img.src = url;
  });
}

function showLoading(isLoading) {
  const img = document.getElementById('catImage');
  const loadingEl = document.getElementById('loadingIndicator');
  if (isLoading) {
    img.style.display = 'none';
    if (!loadingEl) {
      const wrapper = document.querySelector('.card-image-container');
      const div = document.createElement('div');
      div.id = 'loadingIndicator';
      div.className = 'loading-spinner';
      div.style.position = 'absolute';
      div.style.top = '50%';
      div.style.left = '50%';
      div.style.margin = '-18px 0 0 -18px';
      wrapper.appendChild(div);
    }
  } else {
    img.style.display = 'block';
    if (loadingEl) loadingEl.remove();
  }
}

function updateAddButton() {
  const btn = document.getElementById('addToGuildBtn');
  if (guild.length >= 5) {
    btn.disabled = true;
    btn.textContent = '⚔️ Gremio lleno';
  } else if (!currentHero) {
    btn.disabled = true;
    btn.textContent = '⚔️ Reclutar';
  } else if (guild.some(m => m.hero.name === currentHero.name && m.hero.heroClass === currentHero.heroClass)) {
    btn.disabled = true;
    btn.textContent = '⚔️ Ya reclutado';
  } else {
    btn.disabled = false;
    btn.textContent = '⚔️ Reclutar';
  }
}

function renderGuild() {
  const container = document.getElementById('guildSlots');
  const guildName = document.getElementById('guildName');

  if (guild.length === 0) {
    guildName.textContent = '— Recluta héroes para formar tu gremio —';
  } else {
    guildName.textContent = '« ' + guild[0].guildName + ' »';
  }

  let html = '';
  for (let i = 0; i < 5; i++) {
    const member = guild[i];
    if (member) {
      const rId = member.hero.rarity.id;
      html += '<div class="guild-slot rarity-' + rId + '" data-index="' + i + '" title="Haz clic para expulsar">'
        + '<img class="guild-slot-img" src="' + member.imageUrl + '" alt="' + member.hero.name + '" loading="lazy">'
        + '<div class="guild-slot-info">'
        + '<div class="guild-slot-name">' + member.hero.name + '</div>'
        + '<div class="guild-slot-class">' + member.hero.heroClass + '</div>'
        + '<div class="guild-slot-level">Nv.' + member.hero.level + '</div>'
        + '</div></div>';
    } else {
      html += '<div class="guild-slot empty" data-index="' + i + '">'
        + '<div class="guild-slot-add">✚<span>Vacío</span></div></div>';
    }
  }
  container.innerHTML = html;
  updateAddButton();
  updateCertButton();
}

function addToGuild() {
  if (guild.length >= 5 || !currentHero) return;
  if (guild.some(m => m.hero.name === currentHero.name && m.hero.heroClass === currentHero.heroClass)) return;

  const guildName = generateGuildName();
  guild.push({ hero: { ...currentHero }, imageUrl: currentImageUrl, guildName: guild.length === 0 ? guildName : guild[0].guildName });
  if (guild.length > 1) {
    guild[guild.length - 1].guildName = guild[0].guildName;
  }

  renderGuild();

  const slots = document.querySelectorAll('.guild-slot');
  const lastSlot = slots[guild.length - 1];
  if (lastSlot) {
    lastSlot.classList.add('just-added');
    setTimeout(() => lastSlot.classList.remove('just-added'), 500);
  }
}

function removeFromGuild(index) {
  if (index < 0 || index >= guild.length) return;

  const slots = document.querySelectorAll('.guild-slot');
  const slot = slots[index];
  if (slot) slot.classList.add('just-removed');

  setTimeout(() => {
    guild.splice(index, 1);
    renderGuild();
  }, 250);
}

function updateCertButton() {
  const btn = document.getElementById('certBtn');
  btn.disabled = guild.length < 5;
}

function showCert() {
  if (guild.length < 5) return;

  const modal = document.getElementById('certModal');
  const inner = document.getElementById('certInner');
  const gName = guild[0].guildName;

  let membersHtml = '';
  guild.forEach(m => {
    const rId = m.hero.rarity.id;
    membersHtml += '<div class="cert-member">'
      + '<img class="cert-member-img" src="' + m.imageUrl + '" alt="' + m.hero.name + '" loading="lazy">'
      + '<div class="cert-member-body">'
      + '<div class="cert-member-name">' + m.hero.name + '</div>'
      + '<div class="cert-member-class">' + m.hero.heroClass + ' Nv.' + m.hero.level + '</div>'
      + '<div class="cert-member-level">' + m.hero.rarity.name + '</div>'
      + '</div></div>';
  });

  inner.innerHTML = '<div class="cert-card">'
    + '<div class="cert-seal">📜</div>'
    + '<div class="cert-title">CERTIFICADO OFICIAL</div>'
    + '<div class="cert-subtitle">De Reclutamiento del Gremio</div>'
    + '<hr class="cert-divider">'
    + '<div class="cert-guild-name">' + gName + '</div>'
    + '<p class="cert-intro">Por la presente se certifica que los siguientes cinco héroes felinos han sido oficialmente reclutados y registrados como miembros de pleno derecho de este noble gremio. ¡Que su leyenda perdure por los nueve reinos!</p>'
    + '<div class="cert-members">' + membersHtml + '</div>'
    + '<hr class="cert-divider">'
    + '<p class="cert-footer-text">Otorgado en el Salón del Consejo Felino, bajo la atenta mirada de la Gran Luna Bigotuda. Sello real de CatQuest.</p>'
    + '<div class="cert-stamp">⚜️🐱⚜️</div>'
    + '</div>';

  modal.classList.add('open');
}

async function generateHeroCard() {
  const btn = document.getElementById('generateBtn');
  const card = document.getElementById('card');
  const catImage = document.getElementById('catImage');

  btn.disabled = true;
  btn.textContent = '⚙️ Invocando...';
  showLoading(true);

  try {
    const hero = generateHero();
    const imageUrl = await fetchCatImage();

    currentHero = hero;
    currentImageUrl = imageUrl;

    catImage.src = imageUrl;
    showLoading(false);
    card.classList.remove('populated');
    void card.offsetWidth;
    card.classList.add('populated');
    updateCard(hero);
    updateAddButton();

    btn.textContent = '🎲 Generar héroe';
  } catch (err) {
    console.error('Error:', err);
    showLoading(false);
    catImage.src = '';
    catImage.alt = 'Error';
    currentHero = null;
    currentImageUrl = '';
    document.getElementById('heroName').textContent = '😿 Error';
    document.getElementById('heroClass').textContent = 'No se pudo invocar';
    document.getElementById('heroRarity').textContent = 'Intenta de nuevo';
    document.getElementById('abilityName').textContent = '---';
    document.getElementById('heroDesc').textContent = err.message;
    STAT_NAMES.forEach(stat => {
      const el = document.getElementById('stat' + stat.id);
      if (!el) return;
      const fill = el.querySelector('.stat-fill');
      const value = el.querySelector('.stat-value');
      fill.style.width = '0%';
      value.textContent = '0';
    });
    btn.textContent = '🎲 Generar héroe';
  } finally {
    btn.disabled = false;
  }
}

function setupAudio() {
  const bgMusic = document.getElementById('bgMusic');
  const musicBtn = document.getElementById('musicBtn');
  const sfxClick = document.getElementById('sfxClick');
  let isPlaying = false;

  musicBtn.addEventListener('click', () => {
    if (isPlaying) {
      bgMusic.pause();
      musicBtn.textContent = '🔇 Música';
      musicBtn.classList.remove('playing');
    } else {
      bgMusic.play().catch(() => {});
      musicBtn.textContent = '🔊 Música';
      musicBtn.classList.add('playing');
    }
    isPlaying = !isPlaying;
  });

  document.addEventListener('click', (e) => {
    if (!e.target.closest('button')) return;
    if (sfxClick.paused) {
      sfxClick.currentTime = 0;
      sfxClick.play().catch(() => {});
    } else {
      sfxClick.currentTime = 0;
    }
  });
}

function setupGuildEvents() {
  document.addEventListener('click', (e) => {
    const slot = e.target.closest('.guild-slot:not(.empty)');
    if (!slot) return;
    const idx = parseInt(slot.dataset.index, 10);
    if (!isNaN(idx)) removeFromGuild(idx);
  });
}

document.addEventListener('DOMContentLoaded', () => {
  setupAudio();
  setupGuildEvents();
  document.getElementById('generateBtn').addEventListener('click', generateHeroCard);
  document.getElementById('addToGuildBtn').addEventListener('click', addToGuild);
  document.getElementById('certBtn').addEventListener('click', showCert);

  const modal = document.getElementById('certModal');
  document.getElementById('certCloseBtn').addEventListener('click', () => modal.classList.remove('open'));
  modal.addEventListener('click', (e) => { if (e.target === modal) modal.classList.remove('open'); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') modal.classList.remove('open'); });

  renderGuild();
  generateHeroCard();
});
