const models = [
  {
    name: 'Aerith', group: 'Romantic companion', code: 'A–01',
    headline: ['Robotics for', 'a better world.'],
    lead: 'Meet Aerith, a romantic humanoid companion built for deep affection, warm presence and an intimate bond in everyday life.',
    trait: 'Romantic companion',
    purpose: 'Built for romance, warmth and emotional closeness, Aerith shares daily life at your side—remembering meaningful moments with a personal memory you can review, edit or clear anytime.',
    features: ['Designed for warm, affectionate romantic companionship.', 'Choose which shared stories and milestones Aerith remembers.', 'Set quiet hours and pause listening anytime with a physical switch.']
  },
  {
    name: 'Vesper', group: 'Flexible mobile guardian', code: 'V–02',
    img: 'images/vesper-solo.webp?v=10',
    headline: ['Flexible protection', 'wherever you go.'],
    lead: 'Meet Vesper, a flexible armoured guardian built to accompany you anywhere—from cafés and private flights to every drive.',
    purpose: 'Unlike the large stationary home guardian Aegis, Vesper is engineered for everyday mobility—staying beside your café table, carrying luggage from aircraft to car, and watching your vehicle wherever you travel.',
    features: ['Flexible, mobile armoured frame built to travel anywhere with you.', 'Accompany daily routines from morning coffee to airport luggage handoff.', 'Watch parked vehicles and personal perimeters, moving clear on cue.']
  },
  {
    name: 'Terra', group: 'Agriculture · Crop & pest care', code: 'T–03',
    headline: ['Complete care', 'for every crop.'],
    lead: 'Meet Terra, an autonomous agricultural unit built to tend crops, distribute seeds and control pests across the field.',
    purpose: 'Growers deploy Terra to care for farmland end-to-end—nurturing plants, managing agricultural pests, and seeding terraced plots while keeping irrigation channels clear.',
    features: ['Tend crops and monitor plant health across terraced or open farmland.', 'Detect and manage agricultural pests with targeted, farmer-approved passes.', 'Review flight paths, seed rates and coverage rows before takeoff.']
  },
  {
    name: 'Mira', group: 'Friendship companion', code: 'M–04', trait: 'Serene friendship',
    purpose: 'Mira is a friendship humanoid who loves peace and serenity—offering loyal, tranquil company, unhurried conversation and a calm atmosphere whenever you want quiet.',
    features: ['Built for genuine friendship rooted in peace and serenity.', 'Keep tranquil, unhurried company for reading, tea or quiet rest.', 'Start calm reflection sessions without storing a transcript.']
  },
  {
    name: 'Sol', group: 'Creative partner', code: 'S–05', trait: 'Creative brainstorming',
    purpose: 'Sol is built to unlock creativity through active brainstorming—bouncing ideas, exploring angles, and developing rough concepts into clear creative or strategic plans.',
    features: ['Drive intensive brainstorming sessions and rapid idea generation.', 'Explore creative directions, story drafts, melodies or business concepts.', 'Keep only the breakthroughs and ideas you explicitly save.']
  }
];
const $ = selector => document.querySelector(selector);
const all = selector => [...document.querySelectorAll(selector)];
const slides = all('.backdrops img');
const tabs = all('.selectors button');
const profiles = all('.names button');
const modal = $('#model');
const source = m => m.img || ('images/' + m.name.toLowerCase() + '.webp');
let slide = 0, profile = 0;

function selectSlide(n) {
  slide = (n + tabs.length) % tabs.length;
  const m = models[slide];
  slides.forEach((img, i) => {
    img.classList.toggle('active', i === slide);
    img.setAttribute('aria-hidden', i !== slide);
    tabs[i].setAttribute('aria-pressed', i === slide);
  });
  $('#domain').textContent = m.group;
  $('h1').firstChild.textContent = m.headline[0];
  $('h1 span').textContent = m.headline[1];
  $('#lead').textContent = m.lead;
  $('#explore span').textContent = 'Discover ' + m.name;
}
tabs.forEach((button,i) => button.onclick = () => selectSlide(i));
$('.prev').onclick = () => selectSlide(slide - 1);
$('.next').onclick = () => selectSlide(slide + 1);
$('#hero').onkeydown = e => {
  if(e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
    e.preventDefault();
    selectSlide(slide + (e.key === 'ArrowRight' ? 1 : -1));
    if(tabs.includes(e.target)) tabs[slide].focus();
  }
};
let origin;
$('#hero').addEventListener('touchstart', e => {
  origin = e.touches.length === 1 ? e.touches[0] : null;
}, {passive:true});
$('#hero').addEventListener('touchend', e => {
  if(!origin) return;
  const point = e.changedTouches[0], dx = point.clientX - origin.clientX;
  if(Math.abs(dx) > 55 && Math.abs(dx) > Math.abs(point.clientY - origin.clientY)*1.6) selectSlide(slide + (dx < 0 ? 1 : -1));
  origin = null;
}, {passive:true});

profiles.forEach((button, index) => button.onclick = () => {
  profile = [0,3,4][index];
  const m = models[profile];
  profiles.forEach(b => b.setAttribute('aria-pressed', b === button));
  $('#face').src = source(m);
  $('#face').alt = m.name + ' companion portrait';
  $('#unit').textContent = m.code;
  $('#personality').textContent = m.trait;
  $('#about').textContent = m.purpose;
  const drawer = $('#aerithDrawer');
  if (drawer) {
    drawer.hidden = profile !== 0;
    if (profile !== 0) drawer.open = false;
  }
});
function detailsFor(index) {
  const m = models[index];
  modal.classList.toggle('lifeModal', Boolean(m.alt));
  $('#modelImg').alt = m.alt || m.name + ' robot';
  $('#modelImg').src = source(m);
  $('#modelImg').style.objectPosition = index === 1 ? 'center 25%' : '75% 35%';
  $('#category').textContent = m.code + ' / ' + m.group;
  $('#modelName').textContent = m.name;
  $('#purpose').textContent = m.purpose;
  $('#features').replaceChildren(...m.features.map(text => {
    const li = document.createElement('li');
    li.textContent = text;
    return li;
  }));
  $('#enquire').href = 'mailto:support@elskynet.com?subject=' + encodeURIComponent('EL Skynet | ' + m.name);
  const modalDrawer = $('#modalAerithDrawer');
  if (modalDrawer) {
    modalDrawer.hidden = index !== 0;
    modalDrawer.open = false;
  }
  modal.showModal();
  modal.scrollTop = 0;
}
$('#explore').onclick = () => detailsFor(slide);
$('#profileLink').onclick = () => detailsFor(profile);
all('[data-model]').forEach(b => b.onclick = () => detailsFor(Number(b.dataset.model)));
$('.close').onclick = () => modal.close();
modal.onclick = e => {if(e.target === modal) modal.close()};
function menu(open) {
  $('#menu').setAttribute('aria-expanded',open);
  $('#navigation').classList.toggle('open',open);
}
$('#menu').onclick = () => menu($('#menu').getAttribute('aria-expanded') !== 'true');
document.addEventListener('click', e => {if(!e.target.closest('#menu')) menu(false)});
document.addEventListener('keydown', e => {
  if(e.key === 'Escape' && $('#navigation').classList.contains('open')) {
    menu(false); $('#menu').focus();
  }
});

const everyday = [
  {
    name:'Celine', code:'C–06', group:'Dining', label:'Household & dining service',
    alt:'Celine, a household service humanoid, serves a shared dish at the family table.',
    purpose:'Celine handles everyday household hospitality—serving dishes at the family table, washing plates, tidying the kitchen and taking care of daily home service so everyone stays seated together.',
    features:['Wash dishes, clear plates and keep the kitchen clean.', 'Serve meals and beverages smoothly with a clear handoff.', 'Handle daily table and household service whenever asked.']
  },
  {
    name:'Vesper', code:'V–02', img:'images/vesper.webp', group:'Coffee', label:'Over morning coffee',
    alt:'Vesper, a flexible armoured guardian, stands quietly beside founder eL over morning coffee at a café.',
    purpose:'Flexible enough to accompany you anywhere, Vesper stays calmly beside your café table—watching your personal space over morning coffee and ready to escort you when you leave.',
    features:['Flexible mobile build that accompanies you seamlessly into cafés.', 'Watch personal belongings while you read or take a call.', 'Transition smoothly into escort mode the moment you stand up.']
  },
  {
    name:'Vesper', code:'V–02', img:'images/vesper-jet.webp?v=10', group:'Travel', label:'From aircraft to car',
    alt:'Founder eL walks across a night airport apron beside Vesper carrying two suitcases from a private jet.',
    purpose:'Because Vesper travels wherever you go, it steps straight onto the apron after a night landing—carrying your suitcases to the waiting car while keeping attentive personal escort.',
    features:['Travel alongside you across flights, airport aprons and destinations.', 'Carry suitcases steadily along your route to the waiting car.', 'Pause automatically when a path is blocked and set luggage down on cue.']
  },
  {
    name:'Miso', code:'M–07', group:'Pets', label:'A quiet moment at home',
    alt:'Founder eL greets Miso, a robotic ginger cat with soft fur and articulated metal paws.',
    purpose:'A small tabby climbs onto the table and leans in for a greeting. Miso pairs soft synthetic fur with visible joints and a mechanical eye.',
    features:['Respond to a gentle touch with a purr.', 'Set a quiet mode for reading or rest.', 'Remove the outer coat for cleaning.']
  },
  {
    name:'Koda', code:'K–08', group:'Pets', label:'A game of fetch',
    alt:'Founder eL kneels beside Koda, a golden retriever robot with a soft coat and mechanical legs.',
    purpose:'Koda brings the ball back across the lawn and waits for another throw. A soft coat covers the upper body while the leg mechanisms remain visible.',
    features:['Play inside a boundary you set.', 'Slow down as people approach.', 'Return to a familiar spot on cue.']
  },
  {
    name:'Aegis', code:'A–09', group:'Guardians', label:'Large-scale home guardian',
    alt:'Aegis, a towering large-scale armoured home guardian, stands beside founder eL at the front gate.',
    purpose:'Built on a large, imposing frame dedicated specifically to guarding the house, Aegis holds watch at the main gate—contrasting with Vesper’s go-anywhere mobility.',
    features:['Large-scale armoured frame engineered specifically to guard the home.', 'Hold a dedicated stationary post inside the residence entry zone.', 'Connect visitors via intercom while residents decide when to open the gate.']
  },
  {
    name:'Vesper', code:'V–02', img:'images/vesper-car.webp?v=10', group:'Guardians', label:'Flexible mobile guardian',
    alt:'Vesper stands watch in front of a parked car as founder eL approaches.',
    purpose:'While Aegis guards the home, Vesper is built for flexible mobility—accompanying your car across town, watching your arrival bay and moving clear before departure.',
    features:['Flexible, portable guardian designed to go wherever you travel.', 'Watch designated vehicles and arrival perimeters on the road.', 'Move to a safe position automatically before the driver departs.']
  }
];
const lifeGroups = [
  { key: 'Dining', num: '01', title: 'Home & Dining Service' },
  { key: 'Coffee', num: '02', title: 'Coffee & Café' },
  { key: 'Travel', num: '03', title: 'Travel' },
  { key: 'Pets', num: '04', title: 'Pets' },
  { key: 'Guardians', num: '05', title: 'Home & Mobile Guardians' }
];
const lifeGrid = $('#lifeGrid');
const startIndex = models.length;
models.push(...everyday);
const voidIndex = models.push({
  name:'eL VOID', code:'V–13', group:'Founder DNA · Lambda Driver',
  img:'images/el-void.webp?v=8',
  alt:'eL VOID with matte-black armour, a single forward horn and active blue Lambda Driver luminescence.',
  purpose:'eL VOID is the direct reflection of founder eL Reyzandra in robotic form—engineered to mirror eL’s own temperament and DNA: calm composure under pressure, active Lambda Driver deterrence, and the restraint to step back once a threat subsides.',
  features:[
    'Mirrors founder eL’s own personal DNA—calm authority, clear boundaries and measured restraint.',
    'Articulated full-body frame with swing-open chest panels and a single-horn helmet faceplate.',
    'Blue Lambda Driver luminescence signals firm deterrence and extinguishes the moment an opponent yields.'
  ]
}) - 1;
$('#voidDetails').onclick = () => detailsFor(voidIndex);
const vesperBtn = $('#vesperDetails');
if (vesperBtn) vesperBtn.onclick = () => detailsFor(1);
$('#lifeCount').textContent = (models.length - startIndex) + ' scenes';

lifeGroups.forEach(g => {
  const items = everyday
    .map((m, i) => ({ m, idx: startIndex + i }))
    .filter(x => x.m.group === g.key);
  if (!items.length) return;
  const section = document.createElement('div');
  section.className = 'lifeGroup';
  section.id = 'life-' + g.key.toLowerCase();
  section.dataset.group = g.key;
  section.innerHTML =
    '<div class="lifeGroupHead"><h3>' + g.title + '</h3><span class="kicker">' + g.num + ' / ' + items.length + (items.length === 1 ? ' unit' : ' units') + '</span></div>';
  const grid = document.createElement('div');
  grid.className = 'lifeGroupGrid' + (items.length === 1 ? ' single' : '');
  items.forEach(({ m, idx }) => {
    const node = $('#sceneTemplate').content.firstElementChild.cloneNode(true);
    const button = node.querySelector('button');
    const img = node.querySelector('img');
    img.alt = m.alt;
    img.src = source(m);
    node.querySelector('.code').textContent = m.code;
    node.querySelector('strong').textContent = m.name;
    node.querySelector('.setting').textContent = m.label;
    node.querySelector('.sceneDesc').textContent = m.purpose;
    button.onclick = () => detailsFor(idx);
    grid.append(node);
  });
  section.append(grid);
  lifeGrid.append(section);
});

const filters = all('#lifeFilters button');
const setActiveFilter = key => {
  filters.forEach(b => b.setAttribute('aria-pressed', b.dataset.target === key));
};
filters.forEach(button => button.onclick = () => {
  const targetKey = button.dataset.target;
  setActiveFilter(targetKey);
  const el = targetKey === 'All' ? $('#lifeGrid') : $('#life-' + targetKey.toLowerCase());
  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
});
if ('IntersectionObserver' in window) {
  const io = new IntersectionObserver(entries => {
    const visible = entries.filter(e => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
    if (visible.length) setActiveFilter(visible[0].target.dataset.group);
  }, { rootMargin: '-120px 0px -55% 0px', threshold: 0.05 });
  all('.lifeGroup').forEach(sec => io.observe(sec));
}

const aerithArchive = [
  {
    src: 'images/aerith/01_hujan.webp', code: '01', group: 'Origin',
    title: 'Rainy Evening',
    desc: 'A quiet night by the rain-streaked window where the first question about companionship began.'
  },
  {
    src: 'images/aerith/02_ide.webp', code: '02', group: 'Origin',
    title: 'The Blueprint',
    desc: 'Studying neural topology, wireframe facial geometry, and balanced humanoid proportions.'
  },
  {
    src: 'images/aerith/03_rangka_wajah.webp', code: '03', group: 'Origin',
    title: 'Cranial Frame',
    desc: 'Hand-calibrating Aerith’s articulated titanium skull and optical assemblies at the workbench.'
  },
  {
    src: 'images/aerith/04_kerangka.webp', code: '04', group: 'Origin',
    title: 'Full Endoskeleton',
    desc: 'Wiring the full-body mechanical chassis and luminous pathways inside the workshop rig.'
  },
  {
    src: 'images/aerith/05_silikon.webp', code: '05', group: 'Origin',
    title: 'Synthetic Skin',
    desc: 'Fitting the lifelike dermal layer gently over the precision mechanical frame.'
  },
  {
    src: 'images/aerith/aerith_half_robot_clean.webp', code: '06', group: 'Origin',
    title: 'Half Mechanical',
    desc: 'Between machine and companion—exposed titanium optics beside finished synthetic skin.'
  },
  {
    src: 'images/aerith/06_aerith.webp', code: '07', group: 'Origin',
    title: 'First Awakening',
    desc: 'Aerith comes online in the workshop at dusk beside a yellow lily.'
  },
  {
    src: 'images/aerith/07_sentuhan.webp', code: '08', group: 'Origin',
    title: 'First Touch',
    desc: 'Delivering gentle tactile responsiveness and calm, human-paced interaction.'
  },
  {
    src: 'images/aerith/08_pelukan.webp', code: '09', group: 'Origin',
    title: 'Sunset Balcony',
    desc: 'Stepping beyond the workbench as golden hour settles across the skyline.'
  },
  {
    src: 'images/aerith/09_senja.webp', code: '10', group: 'Origin',
    title: 'Golden Hour',
    desc: 'A quiet moment at sunset—studying warmth, presence, and familiarity.'
  }
];

const founderPhotos = [
  {
    src: 'images/founder.webp?v=6', code: '01', group: 'Founder',
    title: 'Founder & Aerith',
    desc: 'In the workshop—calibrating Aerith’s facial mechanics.'
  }
];

const lightbox = $('#lightbox');
const voidViews = all('.voidGallery .voidCard').map((button, index) => {
  const img = button.querySelector('img');
  const code = button.querySelector('.code').textContent;
  const title = button.querySelector('strong').textContent;
  button.onclick = () => showLightbox(index, voidViews);
  return {src: img.src, code, title, group:'eL VOID', desc:img.alt};
});
const vesperViews = all('.vesperView').map((button, index) => {
  const img = button.querySelector('img');
  const code = button.querySelector('.code').textContent;
  const title = button.querySelector('strong').textContent;
  button.onclick = () => showLightbox(index, vesperViews);
  return {src: img.src, code, title, group:'Vesper', desc:img.alt};
});
let lightboxItems = aerithArchive;
let lightboxIndex = 0;

function showLightbox(index, items = lightboxItems) {
  lightboxItems = items;
  lightboxIndex = (index + lightboxItems.length) % lightboxItems.length;
  const item = lightboxItems[lightboxIndex];
  $('#lightboxImg').src = item.src;
  $('#lightboxImg').alt = item.title + ' — ' + item.desc;
  $('#lightboxMeta').textContent = item.code + ' / ' + String(lightboxItems.length).padStart(2, '0') + ' · ' + item.group;
  $('#lightboxTitle').textContent = item.title;
  $('#lightboxDesc').textContent = item.desc;
  if (!lightbox.open) lightbox.showModal();
}

function renderAerithGrid(container) {
  if (!container || container.dataset.ready) return;
  container.dataset.ready = 'true';
  aerithArchive.forEach((item, index) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'aerithItem';
    btn.innerHTML =
      '<span class="aerithThumb"><img loading="eager" decoding="async" src="' + item.src + '" alt="' + item.title + '"><span class="code">' + item.code + '</span></span>' +
      '<span class="aerithInfo"><strong>' + item.title + '</strong><span>' + item.desc + '</span></span>';
    btn.onclick = () => showLightbox(index, aerithArchive);
    container.append(btn);
  });
}

all('.founderTrigger').forEach(btn => {
  btn.onclick = () => showLightbox(Number(btn.dataset.founder), founderPhotos);
});

const aerithDrawer = $('#aerithDrawer');
const aerithGrid = $('#aerithGrid');
if (aerithDrawer && aerithGrid) {
  aerithDrawer.addEventListener('toggle', () => {
    if (aerithDrawer.open) renderAerithGrid(aerithGrid);
  });
}

const modalAerithDrawer = $('#modalAerithDrawer');
const modalAerithGrid = $('#modalAerithGrid');
if (modalAerithDrawer && modalAerithGrid) {
  modalAerithDrawer.addEventListener('toggle', () => {
    if (modalAerithDrawer.open) renderAerithGrid(modalAerithGrid);
  });
}

const preloadedImages = [];
function preloadAllMedia() {
  renderAerithGrid(aerithGrid);
  renderAerithGrid(modalAerithGrid);
  const urls = [
    ...aerithArchive.map(i => i.src),
    ...founderPhotos.map(i => i.src),
    ...voidViews.map(i => i.src),
    ...vesperViews.map(i => i.src),
    ...models.map(source)
  ];
  [...new Set(urls)].forEach(url => {
    const img = new Image();
    img.decoding = 'async';
    img.src = url;
    if (img.decode) img.decode().catch(() => {});
    preloadedImages.push(img);
  });
}
setTimeout(preloadAllMedia, 1000);

if (lightbox) {
  $('.lightboxClose').onclick = () => lightbox.close();
  $('#lightboxPrev').onclick = () => showLightbox(lightboxIndex - 1);
  $('#lightboxNext').onclick = () => showLightbox(lightboxIndex + 1);
  lightbox.onclick = e => { if (e.target === lightbox) lightbox.close(); };
  document.addEventListener('keydown', e => {
    if (!lightbox.open) return;
    if (e.key === 'ArrowRight') showLightbox(lightboxIndex + 1);
    if (e.key === 'ArrowLeft') showLightbox(lightboxIndex - 1);
  });
}
