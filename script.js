// ==========================================================================
// GENERADOR DE IMÁGENES SVG REPRESENTATIVAS (Sin dependencias externas)
// ==========================================================================
function createIllustrativeImage(title, bgHex, accentHex, icon) {
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" width="400" height="180" viewBox="0 0 400 180">
      <defs>
        <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="${bgHex}"/>
          <stop offset="100%" stop-color="${accentHex}"/>
        </linearGradient>
      </defs>
      <rect width="400" height="180" fill="url(#g)"/>
      <circle cx="340" cy="40" r="55" fill="rgba(255,255,255,0.12)"/>
      <text x="50%" y="48%" dominant-baseline="middle" text-anchor="middle" font-size="44">${icon}</text>
      <text x="50%" y="78%" dominant-baseline="middle" text-anchor="middle" fill="#ffffff" font-family="sans-serif" font-weight="bold" font-size="16">${title}</text>
    </svg>`;
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}

// ==========================================================================
// DATOS FICTICIOS REALISTAS (Precios en Soles - PEN)
// ==========================================================================
const studentPackages = [
  {
    id: 101,
    name: 'Huaraz Mochilero: Laguna 69',
    region: 'Sierra',
    duration: '2 días',
    price: 280,
    includes: 'Bus cama + Hostel + Guiado',
    desc: 'Ideal para escapada de fin de semana con caminata de alta montaña.',
    img: createIllustrativeImage('Huaraz • Laguna 69', '#0f4c5c', '#1b7a91', '🏔️')
  },
  {
    id: 102,
    name: 'Paracas & Huacachina Full Vibe',
    region: 'Costa',
    duration: '2 días',
    price: 320,
    includes: 'Transporte + Tubulares + Islas Ballestas',
    desc: 'Aventura en dunas y fauna marina a pocas horas de Lima.',
    img: createIllustrativeImage('Paracas & Ica', '#c8530c', '#e36414', '🏜️')
  },
  {
    id: 103,
    name: 'Oxapampa Ruta Cafetalera',
    region: 'Selva',
    duration: '3 días',
    price: 460,
    includes: 'Bus + Bungalow compartido + Tours',
    desc: 'Cataratas, cultura austro-alemana y degustación de café.',
    img: createIllustrativeImage('Oxapampa Selva', '#135e46', '#0f4c5c', '🌿')
  },
  {
    id: 104,
    name: 'Cusco Express Universitario',
    region: 'Sierra',
    duration: '4 días',
    price: 750,
    includes: 'Hostel céntrico + Valle Sagrado + Machu Picchu tren local',
    desc: 'Tarifa especial con carné universitario vigente.',
    img: createIllustrativeImage('Cusco & Machu Picchu', '#0f4c5c', '#d95d13', '🦙')
  }
];

const familyLodgings = [
  {
    id: 201,
    name: 'Resort Bahía Paracas Family',
    location: 'Paracas',
    capacity: 5,
    service: 'Piscina temperada',
    price: 420,
    desc: 'Habitaciones conectadas frente al mar con club infantil.',
    img: createIllustrativeImage('Resort Paracas', '#0f4c5c', '#2a859c', '🏖️')
  },
  {
    id: 202,
    name: 'Hacienda Valle Verde Urubamba',
    location: 'Valle Sagrado',
    capacity: 4,
    service: 'Zona de juegos',
    price: 380,
    desc: 'Amplios jardines seguros, granja interactiva y menú infantil.',
    img: createIllustrativeImage('Hacienda Valle Sagrado', '#266948', '#0f4c5c', '🏡')
  },
  {
    id: 203,
    name: 'EcoLodge Laguna Azul',
    location: 'Tarapoto',
    capacity: 6,
    service: 'Desayuno incluido',
    price: 350,
    desc: 'Bungalows familiares rodeados de naturaleza sin riesgo.',
    img: createIllustrativeImage('EcoLodge Tarapoto', '#0f4c5c', '#d95d13', '🌴')
  }
];

const familyActivities = [
  { id: 'a1', title: 'Paseo en bote a Islas Ballestas', age: '2-5 años', duration: '2 horas', location: 'Paracas' },
  { id: 'a2', title: 'Taller de cerámica y telares', age: '6-10 años', duration: '1.5 horas', location: 'Valle Sagrado' },
  { id: 'a3', title: 'Kayak tranquilo en Sauce', age: '11+ años', duration: '2 horas', location: 'Tarapoto' },
  { id: 'a4', title: 'Visita a granja de alpacas', age: '2-5 años', duration: '1 hora', location: 'Valle Sagrado' }
];

const indieDestinations = [
  {
    id: 301,
    name: 'Choquequirao Trek',
    interest: 'Aventura',
    difficulty: 'Alta',
    costEst: 450,
    desc: 'Ruta de trekking exigente hacia la ciudadela hermana de Machu Picchu.',
    img: createIllustrativeImage('Choquequirao Trek', '#0f4c5c', '#184e5c', '🥾')
  },
  {
    id: 302,
    name: 'Ruta Gastronómica Arequipa',
    interest: 'Gastronomía',
    difficulty: 'Baja',
    costEst: 320,
    desc: 'Recorrido independiente por picanterías tradicionales y mercados.',
    img: createIllustrativeImage('Arequipa Picanterías', '#d95d13', '#8c3807', '🍲')
  },
  {
    id: 303,
    name: 'Complejo Kuélap & Gocta',
    interest: 'Cultura',
    difficulty: 'Media',
    costEst: 510,
    desc: 'Arqueología Chachapoyas combinada con senderismo a cataratas.',
    img: createIllustrativeImage('Kuélap & Gocta', '#0f4c5c', '#2b7a68', '🏛️')
  },
  {
    id: 304,
    name: 'Reserva Nacional Tambopata',
    interest: 'Naturaleza',
    difficulty: 'Media',
    costEst: 640,
    desc: 'Avistamiento de guacamayos y fotografía de vida silvestre.',
    img: createIllustrativeImage('Selva Tambopata', '#1b5e3a', '#0f4c5c', '🦜')
  }
];

// ==========================================================================
// UTILIDAD: NOTIFICACIONES VISUALES (Visibilidad del estado del sistema)
// ==========================================================================
function showToast(message) {
  const container = document.getElementById('toast-container');
  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.textContent = message;
  container.appendChild(toast);
  setTimeout(() => toast.remove(), 3200);
}

// ==========================================================================
// NAVEGACIÓN ENTRE LAS 3 INTERFACES
// ==========================================================================
const navButtons = document.querySelectorAll('.nav-btn');
const viewSections = document.querySelectorAll('.view-section');

navButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    const targetId = btn.dataset.target;

    navButtons.forEach(b => {
      b.classList.remove('active');
      b.setAttribute('aria-pressed', 'false');
    });
    btn.classList.add('active');
    btn.setAttribute('aria-pressed', 'true');

    viewSections.forEach(sec => {
      sec.classList.toggle('hidden', sec.id !== targetId);
    });
  });
});

// ==========================================================================
// LÓGICA PANTALLA 1: ESTUDIANTES UNIVERSITARIOS
// ==========================================================================
let s1Favorites = [];
let s1Compare = [];
let s1CurrentAiPkg = null;

function renderStudentPackages() {
  const query = document.getElementById('s1-search').value.toLowerCase().trim();
  const maxBudget = Number(document.getElementById('s1-budget').value);
  const region = document.getElementById('s1-location').value;
  const duration = document.getElementById('s1-duration').value;

  const filtered = studentPackages.filter(pkg => {
    const matchText = pkg.name.toLowerCase().includes(query) || pkg.desc.toLowerCase().includes(query);
    const matchBudget = pkg.price <= maxBudget;
    const matchRegion = region === 'todas' || pkg.region === region;
    const matchDuration = duration === 'todas' || pkg.duration === duration;
    return matchText && matchBudget && matchRegion && matchDuration;
  });

  const grid = document.getElementById('s1-cards-grid');
  if (filtered.length === 0) {
    grid.innerHTML = '<p class="empty-state">No hay paquetes que coincidan con tus filtros. Prueba ampliar el presupuesto.</p>';
    return;
  }

  grid.innerHTML = filtered.map(pkg => {
    const isFav = s1Favorites.some(f => f.id === pkg.id);
    const isComp = s1Compare.some(c => c.id === pkg.id);
    return `
      <article class="item-card">
        <img src="${pkg.img}" alt="${pkg.name}" class="card-img">
        <div class="card-body">
          <div class="card-meta">
            <span>📍 ${pkg.region}</span>
            <span>⏱️ ${pkg.duration}</span>
          </div>
          <h3 class="card-title">${pkg.name}</h3>
          <p class="card-desc">${pkg.desc}</p>
          <div class="card-price">S/ ${pkg.price}</div>
          <div class="card-actions">
            <button type="button" class="btn-secondary btn-sm" onclick="toggleCompare(${pkg.id})">
              ${isComp ? '✓ Comparando' : '⚖️ Comparar'}
            </button>
            <button type="button" class="${isFav ? 'btn-accent' : 'btn-ghost'} btn-sm" onclick="toggleFavorite(${pkg.id})">
              ${isFav ? '♥ Guardado' : '♡ Favorito'}
            </button>
          </div>
        </div>
      </article>
    `;
  }).join('');
}

window.toggleFavorite = function(id) {
  const pkg = studentPackages.find(p => p.id === id);
  const exists = s1Favorites.some(f => f.id === id);
  if (exists) {
    s1Favorites = s1Favorites.filter(f => f.id !== id);
    showToast(`Eliminado de favoritos: ${pkg.name}`);
  } else {
    s1Favorites.push(pkg);
    showToast(`Guardado en favoritos: ${pkg.name}`);
  }
  renderStudentPackages();
  renderFavorites();
};

function renderFavorites() {
  document.getElementById('s1-fav-count').textContent = s1Favorites.length;
  const list = document.getElementById('s1-fav-list');
  if (s1Favorites.length === 0) {
    list.innerHTML = '<li class="empty-state">Aún no has guardado destinos favoritos.</li>';
    return;
  }
  list.innerHTML = s1Favorites.map(f => `
    <li>
      <span><strong>${f.name}</strong> (S/ ${f.price})</span>
      <button type="button" class="btn-ghost btn-sm" onclick="toggleFavorite(${f.id})" aria-label="Quitar ${f.name}">✕</button>
    </li>
  `).join('');
}

window.toggleCompare = function(id) {
  const pkg = studentPackages.find(p => p.id === id);
  const exists = s1Compare.some(c => c.id === id);
  if (exists) {
    s1Compare = s1Compare.filter(c => c.id !== id);
  } else {
    if (s1Compare.length >= 2) {
      showToast('Solo puedes comparar hasta 2 paquetes a la vez.');
      return;
    }
    s1Compare.push(pkg);
  }
  renderStudentPackages();
  renderComparison();
};

function renderComparison() {
  document.getElementById('s1-compare-count').textContent = s1Compare.length;
  const box = document.getElementById('s1-compare-box');
  if (s1Compare.length === 0) {
    box.className = 'empty-state';
    box.innerHTML = 'Selecciona hasta 2 paquetes en las tarjetas para comparar precios y beneficios.';
    return;
  }
  box.className = 'compare-grid';
  box.innerHTML = s1Compare.map(c => `
    <div class="compare-col">
      <strong>${c.name}</strong>
      <p>Precio: <b>S/ ${c.price}</b></p>
      <p>Duración: ${c.duration}</p>
      <p>Incluye: ${c.includes}</p>
    </div>
  `).join('');
}

document.getElementById('s1-clear-compare').addEventListener('click', () => {
  s1Compare = [];
  renderStudentPackages();
  renderComparison();
});

['s1-search', 's1-budget', 's1-location', 's1-duration'].forEach(id => {
  document.getElementById(id).addEventListener('input', renderStudentPackages);
});

// IA Estudiantes
function triggerStudentAI(forceCheapest = false) {
  const maxBudget = Number(document.getElementById('s1-budget').value);
  const candidates = [...studentPackages].sort((a, b) => a.price - b.price);
  s1CurrentAiPkg = forceCheapest ? candidates[0] : (candidates.find(p => p.price <= maxBudget) || candidates[0]);

  document.getElementById('s1-ai-text').textContent =
    `Te recomiendo "${s1CurrentAiPkg.name}" por S/ ${s1CurrentAiPkg.price} (${s1CurrentAiPkg.duration}).`;
  document.getElementById('s1-ai-reason').textContent =
    `Es la opción con mejor relación costo-beneficio dentro de tu filtro actual (S/ ${s1CurrentAiPkg.price}) e incluye ${s1CurrentAiPkg.includes}.`;
  document.getElementById('s1-ai-output').classList.remove('hidden');
}

document.getElementById('s1-ai-btn').addEventListener('click', () => triggerStudentAI(false));
document.getElementById('s1-ai-modify').addEventListener('click', () => {
  triggerStudentAI(true);
  showToast('IA ajustada a la tarifa más económica disponible.');
});
document.getElementById('s1-ai-accept').addEventListener('click', () => {
  if (s1CurrentAiPkg && !s1Favorites.some(f => f.id === s1CurrentAiPkg.id)) {
    s1Favorites.push(s1CurrentAiPkg);
    renderStudentPackages();
    renderFavorites();
  }
  showToast('Sugerencia de IA aceptada y guardada en favoritos.');
  document.getElementById('s1-ai-output').classList.add('hidden');
});
document.getElementById('s1-ai-reject').addEventListener('click', () => {
  document.getElementById('s1-ai-output').classList.add('hidden');
  showToast('Sugerencia descartada.');
});

// ==========================================================================
// LÓGICA PANTALLA 2: FAMILIAS CON NIÑOS
// ==========================================================================
let s2Itinerary = [
  { id: 1, day: 'Día 1', title: 'Check-in y tarde de piscina temperada' },
  { id: 2, day: 'Día 2', title: 'Paseo en bote a Islas Ballestas' }
];
let s2CurrentAiSuggestion = null;
let s2ShiftMorning = true;

function renderFamilyView() {
  const loc = document.getElementById('s2-location').value;
  const cap = Number(document.getElementById('s2-capacity').value);
  const srv = document.getElementById('s2-service').value;
  const age = document.getElementById('s2-age').value;

  // Render Alojamientos
  const lodgings = familyLodgings.filter(l => {
    return (loc === 'todos' || l.location === loc) &&
           (l.capacity >= cap) &&
           (srv === 'todos' || l.service === srv);
  });

  const lodgingGrid = document.getElementById('s2-lodging-grid');
  lodgingGrid.innerHTML = lodgings.length ? lodgings.map(l => `
    <article class="item-card">
      <img src="${l.img}" alt="${l.name}" class="card-img">
      <div class="card-body">
        <div class="card-meta">
          <span>📍 ${l.location}</span>
          <span>👨‍👩‍👧‍👦 Hasta ${l.capacity} pers.</span>
        </div>
        <h4 class="card-title">${l.name}</h4>
        <p class="card-desc">${l.desc} <strong>(${l.service})</strong></p>
        <div class="card-price">S/ ${l.price} / noche</div>
        <button type="button" class="btn-primary btn-sm" onclick="addToItinerary('Estadía en ${l.name}', 'Día 1')">
          + Reservar en itinerario
        </button>
      </div>
    </article>
  `).join('') : '<p class="empty-state">No hay alojamientos con esos criterios.</p>';

  // Render Actividades
  const acts = familyActivities.filter(a => {
    return (loc === 'todos' || a.location === loc) &&
           (age === 'todas' || a.age === age);
  });

  const actGrid = document.getElementById('s2-activities-grid');
  actGrid.innerHTML = acts.length ? acts.map(a => `
    <article class="card">
      <div class="card-meta">
        <span>👶 Edad: ${a.age}</span>
        <span>⏱️ ${a.duration}</span>
      </div>
      <h4 class="card-title mt-1">${a.title}</h4>
      <p class="card-desc">Ubicación: ${a.location}</p>
      <button type="button" class="btn-secondary btn-sm mt-1" onclick="addToItinerary('${a.title}', 'Día 2')">
        + Añadir al itinerario
      </button>
    </article>
  `).join('') : '<p class="empty-state">No hay actividades registradas para esa combinación.</p>';
}

window.addToItinerary = function(title, day) {
  s2Itinerary.push({ id: Date.now(), day, title });
  renderItinerary();
  showToast(`Añadido al itinerario (${day}): ${title}`);
};

window.removeItineraryItem = function(id) {
  s2Itinerary = s2Itinerary.filter(item => item.id !== id);
  renderItinerary();
  showToast('Actividad eliminada del itinerario.');
};

function renderItinerary() {
  const list = document.getElementById('s2-itinerary-list');
  if (s2Itinerary.length === 0) {
    list.innerHTML = '<li class="empty-state">Tu itinerario está vacío.</li>';
    return;
  }
  list.innerHTML = s2Itinerary.map(item => `
    <li>
      <span><strong>${item.day}:</strong> ${item.title}</span>
      <button type="button" class="btn-ghost btn-sm" onclick="removeItineraryItem(${item.id})" aria-label="Eliminar ${item.title}">✕</button>
    </li>
  `).join('');
}

document.getElementById('s2-itinerary-form').addEventListener('submit', (e) => {
  e.preventDefault();
  const input = document.getElementById('s2-item-name');
  const day = document.getElementById('s2-item-day').value;
  if (!input.value.trim()) return;
  addToItinerary(input.value.trim(), day);
  input.value = '';
});

['s2-location', 's2-capacity', 's2-service', 's2-age'].forEach(id => {
  document.getElementById(id).addEventListener('change', renderFamilyView);
});

// IA Familias
function triggerFamilyAI() {
  const age = document.getElementById('s2-age').value;
  const turno = s2ShiftMorning ? 'en la mañana (10:00 a. m.)' : 'por la tarde (4:00 p. m.)';
  const match = familyActivities.find(a => age === 'todas' || a.age === age) || familyActivities[0];
  s2CurrentAiSuggestion = `${match.title} (${turno})`;

  document.getElementById('s2-ai-text').textContent =
    `Sugerencia: ${s2CurrentAiSuggestion} en ${match.location}.`;
  document.getElementById('s2-ai-reason').textContent =
    `Actividad adaptada para niños de ${match.age} con duración moderada (${match.duration}) para evitar cansancio.`;
  document.getElementById('s2-ai-output').classList.remove('hidden');
}

document.getElementById('s2-ai-btn').addEventListener('click', triggerFamilyAI);
document.getElementById('s2-ai-modify').addEventListener('click', () => {
  s2ShiftMorning = !s2ShiftMorning;
  triggerFamilyAI();
  showToast('Horario de la sugerencia modificado.');
});
document.getElementById('s2-ai-accept').addEventListener('click', () => {
  if (s2CurrentAiSuggestion) addToItinerary(s2CurrentAiSuggestion, 'Día 2');
  document.getElementById('s2-ai-output').classList.add('hidden');
});
document.getElementById('s2-ai-reject').addEventListener('click', () => {
  document.getElementById('s2-ai-output').classList.add('hidden');
  showToast('Recomendación rechazada.');
});

// ==========================================================================
// LÓGICA PANTALLA 3: VIAJEROS INDEPENDIENTES
// ==========================================================================
let s3Route = ['Plaza de Armas y Centro Histórico', 'Mirador de Yanahuara'];
let s3Expenses = [
  { id: 1, desc: 'Pasaje interprovincial', amount: 140, cat: 'Transporte' },
  { id: 2, desc: 'Almuerzo típico', amount: 35, cat: 'Alimentación' }
];
let s3AiSuggestedRoute = [];
let s3AiFastPace = true;

function renderIndieDestinations() {
  const interest = document.getElementById('s3-interest').value;
  const diff = document.getElementById('s3-difficulty').value;

  const filtered = indieDestinations.filter(d => {
    return (interest === 'todos' || d.interest === interest) &&
           (diff === 'todos' || d.difficulty === diff);
  });

  const grid = document.getElementById('s3-dest-grid');
  grid.innerHTML = filtered.map(d => `
    <article class="item-card">
      <img src="${d.img}" alt="${d.name}" class="card-img">
      <div class="card-body">
        <div class="card-meta">
          <span>🎯 ${d.interest}</span>
          <span>⚡ Exigencia: ${d.difficulty}</span>
        </div>
        <h4 class="card-title">${d.name}</h4>
        <p class="card-desc">${d.desc}</p>
        <div class="card-price">Est. S/ ${d.costEst}</div>
        <button type="button" class="btn-primary btn-sm" onclick="addRouteStop('${d.name}')">
          + Agregar a mi ruta
        </button>
      </div>
    </article>
  `).join('');
}

window.addRouteStop = function(name) {
  s3Route.push(name);
  renderRoute();
  showToast(`Parada agregada a tu ruta: ${name}`);
};

window.moveRouteStop = function(index, dir) {
  const target = index + dir;
  if (target < 0 || target >= s3Route.length) return;
  [s3Route[index], s3Route[target]] = [s3Route[target], s3Route[index]];
  renderRoute();
};

window.removeRouteStop = function(index) {
  s3Route.splice(index, 1);
  renderRoute();
  showToast('Parada eliminada de la ruta.');
};

function renderRoute() {
  const list = document.getElementById('s3-route-list');
  if (s3Route.length === 0) {
    list.innerHTML = '<li class="empty-state">Aún no has agregado paradas a tu ruta.</li>';
    return;
  }
  list.innerHTML = s3Route.map((stop, idx) => `
    <li>
      <span><strong>Parada ${idx + 1}:</strong> ${stop}</span>
      <div>
        <button type="button" class="btn-ghost btn-sm" onclick="moveRouteStop(${idx}, -1)" aria-label="Subir">↑</button>
        <button type="button" class="btn-ghost btn-sm" onclick="moveRouteStop(${idx}, 1)" aria-label="Bajar">↓</button>
        <button type="button" class="btn-ghost btn-sm" onclick="removeRouteStop(${idx})" aria-label="Eliminar">✕</button>
      </div>
    </li>
  `).join('');
}

['s3-interest', 's3-difficulty'].forEach(id => {
  document.getElementById(id).addEventListener('change', renderIndieDestinations);
});

// Control de Presupuesto y Gastos
function renderBudget() {
  const totalBudget = Number(document.getElementById('s3-total-budget').value) || 0;
  const spent = s3Expenses.reduce((acc, item) => acc + item.amount, 0);
  const remaining = totalBudget - spent;
  const pct = totalBudget > 0 ? Math.min(100, (spent / totalBudget) * 100) : 100;

  document.getElementById('s3-spent-amount').textContent = `S/ ${spent.toFixed(2)}`;
  const remEl = document.getElementById('s3-remaining-amount');
  remEl.textContent = `S/ ${remaining.toFixed(2)}`;
  remEl.className = remaining >= 0 ? 'text-ok' : 'text-warn';

  const bar = document.getElementById('s3-budget-bar');
  bar.style.width = `${pct}%`;
  bar.classList.toggle('over-budget', remaining < 0);

  const list = document.getElementById('s3-expense-list');
  list.innerHTML = s3Expenses.map(exp => `
    <li>
      <span>${exp.desc} <small>(${exp.cat})</small></span>
      <span>
        <strong>S/ ${exp.amount.toFixed(2)}</strong>
        <button type="button" class="btn-ghost btn-sm" onclick="deleteExpense(${exp.id})" aria-label="Borrar gasto">✕</button>
      </span>
    </li>
  `).join('');
}

window.deleteExpense = function(id) {
  s3Expenses = s3Expenses.filter(e => e.id !== id);
  renderBudget();
  showToast('Gasto eliminado.');
};

document.getElementById('s3-total-budget').addEventListener('input', renderBudget);

document.getElementById('s3-expense-form').addEventListener('submit', (e) => {
  e.preventDefault();
  const desc = document.getElementById('s3-exp-desc').value.trim();
  const amount = Number(document.getElementById('s3-exp-amount').value);
  const cat = document.getElementById('s3-exp-cat').value;

  if (!desc || amount <= 0) {
    showToast('Ingresa un concepto válido y un monto mayor a S/ 0.');
    return;
  }

  s3Expenses.push({ id: Date.now(), desc, amount, cat });
  document.getElementById('s3-exp-desc').value = '';
  document.getElementById('s3-exp-amount').value = '';
  renderBudget();
  showToast(`Gasto registrado: ${desc} (S/ ${amount.toFixed(2)})`);
});

// IA Viajeros Independientes
function triggerIndieAI() {
  const interest = document.getElementById('s3-interest').value;
  if (s3AiFastPace) {
    s3AiSuggestedRoute = ['Llegada y aclimatación local', 'Ruta principal de ' + (interest === 'todos' ? 'Cultura' : interest), 'Mirador al atardecer'];
  } else {
    s3AiSuggestedRoute = ['Mañana libre en café local', 'Exploración pausada de ' + (interest === 'todos' ? 'Naturaleza' : interest)];
  }

  document.getElementById('s3-ai-text').textContent =
    `Ruta sugerida (${s3AiFastPace ? 'Ritmo intenso' : 'Ritmo relajado'}): ${s3AiSuggestedRoute.join(' → ')}.`;
  document.getElementById('s3-ai-reason').textContent =
    `Secuencia ordenada geográficamente para optimizar tiempos de traslado y ajustarse a tu presupuesto disponible.`;
  document.getElementById('s3-ai-output').classList.remove('hidden');
}

document.getElementById('s3-ai-btn').addEventListener('click', triggerIndieAI);
document.getElementById('s3-ai-modify').addEventListener('click', () => {
  s3AiFastPace = !s3AiFastPace;
  triggerIndieAI();
  showToast('Ritmo de ruta actualizado.');
});
document.getElementById('s3-ai-accept').addEventListener('click', () => {
  s3Route = [...s3Route, ...s3AiSuggestedRoute];
  renderRoute();
  document.getElementById('s3-ai-output').classList.add('hidden');
  showToast('Ruta sugerida añadida a tu itinerario.');
});
document.getElementById('s3-ai-reject').addEventListener('click', () => {
  document.getElementById('s3-ai-output').classList.add('hidden');
  showToast('Sugerencia de ruta descartada.');
});

// ==========================================================================
// INICIALIZACIÓN
// ==========================================================================
renderStudentPackages();
renderFavorites();
renderComparison();
renderFamilyView();
renderItinerary();
renderIndieDestinations();
renderRoute();
renderBudget();