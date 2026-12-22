'use strict';
// DEMO ONLY: real authentication must happen on a server.
const STUDENT = { id: 'NU-2026-0001', password: 'Nova@2026', name: 'Ayesha' };
const DATA = {
  classes: ['09:00  Data Structures, Room 204', '11:30  Linear Algebra, Room 112', '14:00  AI Fundamentals, Lab 3'],
  tasks: [['AI lab report', 1], ['Algebra problem set', 3], ['Data structures project', 8]],
  progress: { 'Data Structures': 72, 'Linear Algebra': 58, 'AI Fundamentals': 85 }
};
const $ = id => document.getElementById(id);
const store = {
  get: () => { try { return sessionStorage.getItem('user'); } catch { return null; } },
  set: v => { try { v ? sessionStorage.setItem('user', v) : sessionStorage.removeItem('user'); } catch {} }
};
let attempts = 0, lockedUntil = 0;

const hour = new Date().getHours();
const timeGreeting = hour < 12 ? 'Good morning' : hour < 18 ? 'Good afternoon' : 'Good evening';
$('greeting').textContent = `${timeGreeting}, student`;

function add(parent, tag, text) {
  const el = document.createElement(tag);
  el.textContent = text;
  parent.append(el);
  return el;
}

function showDashboard() {
  $('loginView').hidden = true;
  $('dashView').hidden = false;
  $('hello').textContent = `${timeGreeting}, ${STUDENT.name}`;
  const next = DATA.tasks[0];
  $('summary').textContent = `Nova's suggestion: start with your ${next[0]}, due in ${next[1]} day.`;
  ['classes', 'tasks', 'progress'].forEach(id => $(id).replaceChildren());
  DATA.classes.forEach(c => add($('classes'), 'li', c));
  DATA.tasks.forEach(([t, d]) => add($('tasks'), 'li', `${t}: due in ${d} day${d > 1 ? 's' : ''}`));
  Object.entries(DATA.progress).forEach(([course, value]) => {
    add($('progress'), 'p', `${course}: ${value}%`);
    const bar = add($('progress'), 'progress', '');
    bar.max = 100;
    bar.value = value;
  });
}

$('loginForm').addEventListener('submit', async e => {
  e.preventDefault();
  const id = $('sid').value.trim().toUpperCase(), pw = $('pw').value, msg = $('msg');
  const wait = Math.ceil((lockedUntil - Date.now()) / 1000);
  if (wait > 0) return void (msg.textContent = `Too many attempts. Try again in ${wait} seconds.`);
  if (!/^NU-\d{4}-\d{4}$/.test(id)) return void (msg.textContent = 'Enter your ID like NU-2026-0001.');
  if (!pw) return void (msg.textContent = 'Enter your password.');

  msg.textContent = '';
  $('submit').disabled = true;
  $('submit').textContent = 'Signing in…';
  await new Promise(r => setTimeout(r, 800)); // simulated network delay
  $('submit').disabled = false;
  $('submit').textContent = 'Sign in';

  if (id === STUDENT.id && pw === STUDENT.password) {
    attempts = 0;
    store.set(id);
    $('loginForm').reset();
    showDashboard();
  } else {
    msg.textContent = 'ID or password is incorrect.';
    if (++attempts >= 5) {
      attempts = 0;
      lockedUntil = Date.now() + 30000;
      msg.textContent = 'Too many attempts. Try again in 30 seconds.';
    }
  }
});

$('toggle').onclick = () => {
  const hidden = $('pw').type === 'password';
  $('pw').type = hidden ? 'text' : 'password';
  $('toggle').textContent = hidden ? 'Hide' : 'Show';
};
$('pw').addEventListener('keyup', e => { $('caps').hidden = !e.getModifierState?.('CapsLock'); });
$('demo').onclick = () => { $('sid').value = STUDENT.id; $('pw').value = STUDENT.password; };
$('logout').onclick = () => { store.set(null); $('dashView').hidden = true; $('loginView').hidden = false; };
if (store.get() === STUDENT.id) showDashboard();

// Nova: a rule-based assistant. Swap reply() for a server call to use a real AI model.
function reply(text) {
  const t = text.toLowerCase(), signedIn = !$('dashView').hidden;
  if (/password|login|sign/.test(t)) return 'Use "Fill demo account", then press Sign in. For a real reset, contact IT support.';
  if (/class|schedule|deadline|due|grade|progress/.test(t)) {
    if (!signedIn) return 'Please sign in first so I can show your records.';
    if (/class|schedule/.test(t)) return DATA.classes.join(' | ');
    if (/deadline|due/.test(t)) return DATA.tasks.map(([n, d]) => `${n} (${d}d)`).join(', ');
    return Object.entries(DATA.progress).map(([c, v]) => `${c} ${v}%`).join(', ');
  }
  return 'I can help with sign in, classes, deadlines and course progress.';
}
function say(text, who = '') {
  add($('log'), 'p', text).className = who;
  $('log').scrollTop = $('log').scrollHeight;
}
say("Hi, I'm Nova. What do you need?");
$('novaBtn').onclick = () => {
  $('nova').hidden = !$('nova').hidden;
  $('novaBtn').setAttribute('aria-expanded', !$('nova').hidden);
};
$('chat').addEventListener('submit', e => {
  e.preventDefault();
  const q = $('q').value.trim();
  if (!q) return;
  say(q, 'me');
  $('q').value = '';
  setTimeout(() => say(reply(q)), 500);
});

// Animated neural network background
const canvas = $('net'), ctx = canvas.getContext('2d');
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
let dots = [];
function resize() {
  canvas.width = innerWidth;
  canvas.height = innerHeight;
  dots = Array.from({ length: Math.min(80, innerWidth / 16) }, () => ({
    x: Math.random() * innerWidth, y: Math.random() * innerHeight,
    vx: (Math.random() - .5) * .4, vy: (Math.random() - .5) * .4
  }));
  if (still) draw();
}
function draw() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  dots.forEach((a, i) => {
    a.x += a.vx; a.y += a.vy;
    if (a.x < 0 || a.x > canvas.width) a.vx *= -1;
    if (a.y < 0 || a.y > canvas.height) a.vy *= -1;
    ctx.fillStyle = '#5ee6d0';
    ctx.fillRect(a.x, a.y, 2, 2);
    dots.slice(i + 1).forEach(b => {
      const d = Math.hypot(a.x - b.x, a.y - b.y);
      if (d < 120) {
        ctx.strokeStyle = `rgba(94,230,208,${(1 - d / 120) * .25})`;
        ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
      }
    });
  });
  if (!still) requestAnimationFrame(draw);
}
addEventListener('resize', resize);
resize();
if (!still) draw();
