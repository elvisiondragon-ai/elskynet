const models = [
  {
    name: 'Aerith', group: 'Humanoid robotics', code: 'A–01',
    headline: ['Robotics for', 'a better world.'],
    lead: 'Meet Aerith, a personal humanoid companion built to listen, remember and share everyday life with you.',
    trait: 'A familiar voice',
    purpose: 'Come home to a conversation that picks up where you left off. Aerith delivers long-term companionship with a personal memory you can review, edit or clear anytime.',
    features: ['Choose which stories Aerith remembers.', 'Set quiet hours and pause listening with a physical switch.', 'Share daily routines, from morning check-ins to reading together.']
  },
  {
    name: 'Bastion', group: 'Personal protection', code: 'B–02',
    headline: ['A watchful presence', 'wherever you go.'],
    lead: 'Meet Bastion, an armoured personal guardian built to watch your perimeter, alert you instantly and move clear on cue.',
    purpose: 'From private driveways to quiet evening arrivals, Bastion holds a calm, visible post—detecting disturbances early and notifying you before you step out.',
    features: ['Monitor designated vehicles, entrances and private perimeters.', 'Alert the owner immediately when onboard sensors detect a disturbance.', 'Move to a safe clearance position automatically before departure.']
  },
  {
    name: 'Terra', group: 'Precision agriculture', code: 'T–03',
    headline: ['A new view', 'of the field.'],
    lead: 'Meet Terra, an autonomous aerial seeder built to reach terraced and difficult terrain with precision flight planning.',
    purpose: 'Growers working across narrow terraces deploy Terra to distribute seeds over selected plots while keeping irrigation channels completely clear.',
    features: ['Draw field boundaries and mark areas to avoid.', 'Review flight paths and seed rates before takeoff.', 'Pause a pass and check which rows still need coverage.']
  },
  {
    name: 'Mira', group: 'Humanoid robotics', code: 'M–04', trait: 'Space for quiet',
    purpose: 'Mira brings calm, unhurried companionship to your home—offering guided reflection, short breathing sessions or quiet presence whenever you want it.',
    features: ['Select a pace and voice for guided sessions.', 'Start a reflection without storing a transcript.', 'End a session with a single gesture.']
  },
  {
    name: 'Sol', group: 'Humanoid robotics', code: 'S–05', trait: 'A creative partner',
    purpose: 'Sol is built for people who enjoy creating together—jamming on a melody, trading story drafts or rehearsing a presentation before the real room.',
    features: ['Choose between listening and brainstorming.', 'Set the length of a practice session.', 'Keep only the ideas you explicitly save.']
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
  $('#modelImg').style.objectPosition = index === 1 ? '36% 20%' : '75% 35%';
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
    name:'Celine', code:'C–06', group:'Dining', label:'At the family table',
    alt:'A standing humanoid server offers a shared dish to the founder and his family.',
    purpose:'Dinner is already underway when the next dish arrives. Celine waits for a clear spot on the table so the host stays seated with the family.',
    features:['Bring a shared dish from the kitchen.', 'Wait for a clear handoff before releasing the tray.', 'Clear plates only when someone asks.']
  },
  {
    name:'Vesper', code:'V–07', group:'Coffee', label:'Over morning coffee',
    alt:'An armoured companion stands quietly beside the founder as he reads over morning coffee at a café.',
    purpose:'A slow morning over a cappuccino and a magazine. Vesper stays calmly beside your table—watching your space, keeping distractions away and ready to escort you when you leave.',
    features:['Hold a calm, discreet presence beside your café table.', 'Watch personal belongings while you step away or take a call.', 'Transition smoothly into escort mode the moment you stand up.']
  },
  {
    name:'Porter', code:'P–08', group:'Travel', label:'From aircraft to car',
    alt:'The founder walks beside an armoured assistant carrying two suitcases on an airport apron.',
    purpose:'After landing, Porter carries your suitcases along the approved route straight to the waiting car. You set the pace and decide where every bag goes.',
    features:['Confirm which bags to lift with the traveller.', 'Pause automatically when the path ahead is blocked.', 'Set luggage down at the agreed handoff point.']
  },
  {
    name:'Miso', code:'M–09', group:'Pets', label:'A quiet moment at home',
    alt:'The founder greets a robotic ginger cat with soft fur and articulated metal paws.',
    purpose:'A small tabby climbs onto the table and leans in for a greeting. Miso pairs soft synthetic fur with visible joints and a mechanical eye.',
    features:['Respond to a gentle touch with a purr.', 'Set a quiet mode for reading or rest.', 'Remove the outer coat for cleaning.']
  },
  {
    name:'Koda', code:'K–10', group:'Pets', label:'A game of fetch',
    alt:'The founder kneels beside a golden retriever robot with a soft coat and mechanical legs.',
    purpose:'Koda brings the ball back across the lawn and waits for another throw. A soft coat covers the upper body while the leg mechanisms remain visible.',
    features:['Play inside a boundary you set.', 'Slow down as people approach.', 'Return to a familiar spot on cue.']
  },
  {
    name:'Aegis', code:'A–11', group:'Guardians', label:'At the front gate',
    alt:'A towering armoured home guardian stands beside the founder at the front gate.',
    purpose:'Aegis stands at the entrance, its silhouette inspired by plate armour. Visitors reach the household through an intercom while the resident decides whether to open the gate.',
    features:['Stay inside a marked entry zone.', 'Offer visitors a direct call to the resident.', 'Signal for help without pursuing or confronting anyone.']
  },
  {
    name:'Bastion', code:'B–12', group:'Guardians', label:'Beside the car',
    alt:'A dark armoured guardian stands in front of a parked car as the founder approaches.',
    purpose:'At a private parking bay, Bastion takes a visible post in front of your stationary car. Its first job before departure is to move clear of the vehicle.',
    features:['Watch a designated parking space while the car is stationary.', 'Notify the owner if a sensor detects a disturbance.', 'Move to a safe position before the driver departs.']
  }
];
const lifeGroups = [
  { key: 'Dining', num: '01', title: 'Dining' },
  { key: 'Coffee', num: '02', title: 'Coffee & Café' },
  { key: 'Travel', num: '03', title: 'Travel' },
  { key: 'Pets', num: '04', title: 'Pets' },
  { key: 'Guardians', num: '05', title: 'Guardians' }
];
const lifeGrid = $('#lifeGrid');
const startIndex = models.length;
models.push(...everyday);
const voidIndex = models.push({
  name:'eL VOID', code:'V–13', group:'Lambda Driver exosuit',
  img:'images/el-void.webp',
  alt:'eL VOID with matte-black armour, a single forward horn and active blue Lambda Driver luminescence.',
  purpose:'The person inside is the pilot. eL VOID combines an articulated full-body exosuit frame with calm, non-violent visual deterrence powered by the Lambda Driver.',
  features:[
    'Front chest panels swing apart in the bay so the operator can step directly into the frame.',
    'The single-horn helmet faceplate raises cleanly above the wearer’s face during standby.',
    'Blue Lambda Driver luminescence signals clear boundaries and extinguishes the moment an approaching party steps back.'
  ]
}) - 1;
$('#voidDetails').onclick = () => detailsFor(voidIndex);
$('#lifeCount').textContent = (models.length - startIndex) + ' robots';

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
    src: 'images/founder.webp', code: '01', group: 'Founder',
    title: 'Founder & Aerith',
    desc: 'In the workshop—calibrating Aerith’s facial mechanics.'
  },
  {
    src: 'images/founder-cabin.webp', code: '02', group: 'Founder',
    title: 'In the Cabin',
    desc: 'Founder profile—reviewing blueprints and field notes between flights.'
  },
  {
    src: 'images/founder-deck.webp', code: '03', group: 'Founder',
    title: 'On Deck',
    desc: 'Founder profile portrait overlooking the coast.'
  }
];

const lightbox = $('#lightbox');
const voidViews = all('.voidGallery button').map((button, index) => {
  const img = button.querySelector('img');
  const [code, title] = button.querySelector('span').textContent.split(' / ');
  button.onclick = () => showLightbox(index, voidViews);
  return {src: img.src, code, title, group:'eL VOID', desc:img.alt};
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
