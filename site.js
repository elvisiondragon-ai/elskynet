const models = [
  {
    name: 'Aerith', group: 'Humanoid robotics', code: 'A–01',
    headline: ['Robotics for', 'a better world.'],
    lead: 'Meet Aerith, a companion concept exploring what it means for a machine to listen, remember and keep us company.',
    trait: 'A familiar voice',
    purpose: 'Imagine coming home to a conversation that picks up where you left off. Aerith explores long-term companionship with a memory you can review, edit or clear.',
    features: ['Choose which stories Aerith may remember.', 'Set quiet hours and pause listening with a physical switch.', 'Invite a shared routine, like reading a chapter together.']
  },
  {
    name: 'Sentinel', group: 'Public safety', code: 'S–02',
    headline: ['A watchful eye', 'after dark.'],
    lead: 'Meet Sentinel, an unarmed patrol concept for spotting hazards and connecting people with a human responder.',
    purpose: 'On a quiet railway platform, a blocked exit can go unnoticed. Sentinel would mark the location, warn people nearby and ask station staff to check.',
    features: ['Follow routes approved by site staff.', 'Scan for obstacles and blocked exits without facial recognition.', 'Offer a help button to reach a person on duty.']
  },
  {
    name: 'Terra', group: 'Precision agriculture', code: 'T–03',
    headline: ['A new view', 'of the field.'],
    lead: 'Meet Terra, an aerial seeding concept for helping growers reach difficult terrain, one carefully planned flight at a time.',
    purpose: 'A grower working across narrow terraces could use Terra to distribute seeds over selected plots while keeping the water channels clear.',
    features: ['Draw field boundaries and mark areas to avoid.', 'Review flight paths and seed rates before takeoff.', 'Pause a pass and check which rows still need coverage.']
  },
  {
    name: 'Mira', group: 'Humanoid robotics', code: 'M–04', trait: 'Space for quiet',
    purpose: 'Mira explores the quiet side of companionship. Choose a gentle prompt for reflection, a short breathing exercise or a moment of shared silence.',
    features: ['Select a pace and voice for guided sessions.', 'Start a reflection without storing a transcript.', 'End a session with a single gesture.']
  },
  {
    name: 'Sol', group: 'Humanoid robotics', code: 'S–05', trait: 'A creative partner',
    purpose: 'Sol is a concept for people who enjoy making things together. Try a new melody, trade story ideas or rehearse a conversation before calling a friend.',
    features: ['Choose between listening and brainstorming.', 'Set the length of a practice session.', 'Keep only the ideas you explicitly save.']
  }
];
const $ = selector => document.querySelector(selector);
const all = selector => [...document.querySelectorAll(selector)];
const slides = all('.backdrops img');
const tabs = all('.selectors button');
const profiles = all('.names button');
const modal = $('#model');
const source = m => 'images/' + m.name.toLowerCase() + '.webp';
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
  $('#face').alt = m.name + ' companion concept portrait';
  $('#unit').textContent = m.code;
  $('#personality').textContent = m.trait;
  $('#about').textContent = m.purpose;
});
function detailsFor(index) {
  const m = models[index];
  $('#modelImg').src = source(m);
  $('#modelImg').style.objectPosition = index === 1 ? '85% 35%' : '75% 35%';
  $('#category').textContent = m.code + ' / Concept study';
  $('#modelName').textContent = m.name;
  $('#purpose').textContent = m.purpose;
  $('#features').replaceChildren(...m.features.map(text => {
    const li = document.createElement('li');
    li.textContent = text;
    return li;
  }));
  $('#enquire').href = 'mailto:support@elvisiongroup.com?subject=' + encodeURIComponent('EL Skynet | ' + m.name + ' concept');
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
