(() => {
'use strict';
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];

/* ================= DATA (edit these to change every number on the page) ================= */
const DEV = [
  ['UI / UX design (app + web)', 50000],
  ['Website & responsive frontend', 80000],
  ['Backend, database & APIs', 120000],
  ['Broker & buyer dashboards', 90000],
  ['Admin panel & verification', 60000],
  ['Android app (broker + buyer)', 100000],
  ['Maps, chat, push alerts, payments', 50000],
  ['Testing, deployment & 3-month support', 50000]
];
const MKT = [
  ['Google & Meta ads', 150000],
  ['Instagram / YouTube reels & influencers', 60000],
  ['Broker onboarding drive (field team)', 80000],
  ['Local promotion (hoardings, pamphlets, WhatsApp)', 50000],
  ['SEO & content marketing', 30000],
  ['Referral rewards & launch offers', 30000]
];
const sum = a => a.reduce((s, x) => s + x[1], 0);
const DEV_T = sum(DEV), MKT_T = sum(MKT), INVEST = DEV_T + MKT_T;
const CPA = 45, REFERRAL = 0.06, CHURN = 0.02, BROKER_SHARE = 0.08;
const W = [.12, .10, .09, .09, .08, .08, .08, .07, .07, .07, .07, .08]; // marketing spend spread over 12 months
const OPEX = 100000;                 // monthly running cost
const SUB_PRICE = 1499, SUB_PAYING = 0.15;
const MONTHS = ['M1','M2','M3','M4','M5','M6','M7','M8','M9','M10','M11','M12'];

const FLOW = [
  ['bi-person-plus-fill','Broker registers','Sign-up with phone OTP, upload KYC & licence.','Broker','#fbbf24'],
  ['bi-patch-check-fill','Admin verifies','Documents checked, “Verified Broker” badge issued.','Admin','#34d399'],
  ['bi-house-add-fill','Property listed','Photos, video, price, map pin & legal details added.','Broker','#22d3ee'],
  ['bi-search-heart-fill','Buyer searches','Filters by city, budget, type; map & nearby places.','Buyer','#8b5cf6'],
  ['bi-chat-dots-fill','Enquiry & chat','Call, WhatsApp or in-app chat — lead lands in broker inbox.','Both','#f472b6'],
  ['bi-calendar-check-fill','Site visit booked','Date & time scheduled, reminders sent to both.','Both','#fbbf24'],
  ['bi-file-earmark-check-fill','Negotiation & deal','Offer, agreement checklist, status moves to “Sold”.','Both','#22d3ee'],
  ['bi-cash-coin','Commission & review','Platform earns its share; ratings build trust & repeat deals.','Platform','#34d399']
];
const MODULES = [
  ['bi-person-badge-fill','Broker Panel','linear-gradient(135deg,#fbbf24,#f97316)',['Verified profile & KYC','Add / edit / boost listings','Lead & site-visit manager','Earnings & analytics']],
  ['bi-house-heart-fill','Buyer App','linear-gradient(135deg,#22d3ee,#6366f1)',['Smart search & map view','Favourites, compare & alerts','Chat / call / WhatsApp','EMI calculator']],
  ['bi-shield-lock-fill','Admin Control','linear-gradient(135deg,#34d399,#0ea5e9)',['Approve brokers & listings','Fraud / spam moderation','Plans, payments & commission','Reports & user management']]
];
const STRAT = [
  ['Phase 1 · Month 1-2','Launch in one city','#22d3ee',['Onboard 100+ brokers personally','Free Pro plan for first 3 months','Seed 1,000 verified listings']],
  ['Phase 2 · Month 3-6','Scale demand','#8b5cf6',['Google + Meta lead-gen ads','Reels, YouTube site-tour videos','Broker referral rewards']],
  ['Phase 3 · Month 7-12','Convert & retain','#fbbf24',['Paid plans & featured listings','Loan / legal partner tie-ups','Reviews, ratings & success stories']],
  ['Year 2+','Expand','#34d399',['Launch in 5+ nearby cities','Builder & project tie-ups','AI price suggestions & virtual tours']]
];

/* ================= helpers ================= */
const fmt = n => {
  const a = Math.abs(n), s = n < 0 ? '-' : '';
  if (a >= 1e7) return s + '₹' + (a / 1e7).toFixed(2) + ' Cr';
  if (a >= 1e5) return s + '₹' + (a / 1e5).toFixed(2) + ' L';
  return s + '₹' + Math.round(a).toLocaleString('en-IN');
};
const num = n => Math.round(n).toLocaleString('en-IN');
function tween(el, to, f = fmt, dur = 900) {
  if (!el) return;
  const from = el._v || 0; el._v = to;
  cancelAnimationFrame(el._r);
  const t0 = performance.now();
  const step = t => {
    const p = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - p, 3);
    el.textContent = f(from + (to - from) * e);
    if (p < 1) el._r = requestAnimationFrame(step);
  };
  el._r = requestAnimationFrame(step);
}

/* ================= static renders ================= */
$('#flowGrid').innerHTML = FLOW.map((s, i) => `
  <div class="col-md-6 col-lg-3" data-aos="fade-up" data-aos-delay="${(i % 4) * 90}">
    <div class="step" data-i="${i}" style="--c:${s[4]}">
      <span class="num">0${i + 1}</span>
      <div class="ico"><i class="bi ${s[0]}"></i></div>
      <h6>${s[1]}</h6><p>${s[2]}</p><span class="role">${s[3]}</span>
    </div>
  </div>`).join('');

$('#modGrid').innerHTML = MODULES.map((m, i) => `
  <div class="col-md-4" data-aos="flip-up" data-aos-delay="${i * 120}">
    <div class="glass mod"><div class="mi" style="background:${m[2]}"><i class="bi ${m[0]}"></i></div>
      <h5>${m[1]}</h5><ul>${m[3].map(x => `<li>${x}</li>`).join('')}</ul></div>
  </div>`).join('');

$('#stratGrid').innerHTML = STRAT.map((p, i) => `
  <div class="col-md-6 col-lg-3" data-aos="fade-up" data-aos-delay="${i * 100}">
    <div class="glass phase" style="--c:${p[2]}"><div class="ph">${p[0]}</div><h5>${p[1]}</h5>
      <ul>${p[3].map(x => `<li>${x}</li>`).join('')}</ul><div class="ghost">${i + 1}</div></div>
  </div>`).join('');

const rows = (el, data, color) => {
  const max = Math.max(...data.map(d => d[1]));
  el.innerHTML = data.map(d => `<div class="cost-row"><span>${d[0]}</span><b>${fmt(d[1])}</b>
    <div class="bar"><i style="--w:${(d[1] / max * 100).toFixed(0)}%;background:${color}"></i></div></div>`).join('');
};
rows($('#devRows'), DEV, 'linear-gradient(90deg,#0891b2,#22d3ee)');
rows($('#mktRows'), MKT, 'linear-gradient(90deg,#8b5cf6,#c084fc)');
$('#pctDev').textContent = Math.round(DEV_T / INVEST * 100) + '%';
$('#pctMkt').textContent = Math.round(MKT_T / INVEST * 100) + '%';
$('#sumInvest').textContent = fmt(INVEST);

/* ================= models ================= */
function usersModel(B) {
  let u = 0; const total = [];
  W.forEach(w => { u = u * (1 - CHURN) + (B * w) / CPA + u * REFERRAL; total.push(u); });
  return total;
}
const state = { budget: 400000, scen: 'ramp', com: 5, delay: false, g: 0.25 };
function dealsArr() {
  const a = Array.from({ length: 12 }, (_, m) =>
    state.scen === 'low' ? 5 : state.scen === 'high' ? 10 : Math.round(5 + 5 * m / 11));
  if (state.delay) a[0] = a[1] = 0;
  return a;
}
function revModel() {
  const d = dealsArr(), c = state.com * 1e5;
  const monthly = d.map(x => x * c);
  const cum = []; monthly.reduce((s, v, i) => (cum[i] = s + v), 0);
  const net = monthly.map(v => v - OPEX);
  let cn = 0, be = null;
  net.forEach((v, i) => { cn += v; if (be === null && cn >= INVEST) be = i + 1; });
  return { d, monthly, cum, r6: cum[5], r12: cum[11], be, netYear: cn - INVEST };
}

/* ================= charts ================= */
Chart.defaults.color = '#8b94a7';
Chart.defaults.font.family = 'Inter, sans-serif';
Chart.defaults.borderColor = 'rgba(255,255,255,.06)';
Chart.defaults.plugins.legend.labels.usePointStyle = true;
Chart.defaults.plugins.tooltip.backgroundColor = '#0e1220';
Chart.defaults.plugins.tooltip.borderColor = 'rgba(255,255,255,.12)';
Chart.defaults.plugins.tooltip.borderWidth = 1;
Chart.defaults.plugins.tooltip.padding = 10;

const seen = {}, charts = {};
const grad = (ctx, c1, c2) => {
  const g = ctx.createLinearGradient(0, 0, 0, 340); g.addColorStop(0, c1); g.addColorStop(1, c2); return g;
};
const money = { callbacks: { label: c => ` ${c.dataset.label}: ${fmt(c.parsed.y ?? c.parsed)}` } };

function doughnut(id, data, colors) {
  const cv = $('#' + id);
  charts[id] = new Chart(cv, {
    type: 'doughnut',
    data: { labels: data.map(d => d[0]), datasets: [{ data: data.map(d => d[1]), backgroundColor: colors, borderColor: '#0a0c14', borderWidth: 3, hoverOffset: 12 }] },
    options: { maintainAspectRatio: false, cutout: '66%', animation: { animateRotate: true, duration: 1600 },
      plugins: { legend: { display: false }, tooltip: { callbacks: { label: c => ` ${fmt(c.parsed)}` } } } }
  });
}
const cyans = ['#22d3ee', '#06b6d4', '#0ea5e9', '#38bdf8', '#67e8f9', '#0891b2', '#7dd3fc', '#a5f3fc'];
const viols = ['#8b5cf6', '#a78bfa', '#c084fc', '#d946ef', '#6366f1', '#e879f9'];

function renderUsers() {
  if (!seen.userChart) return;
  const total = usersModel(state.budget), brokers = total.map(v => v * BROKER_SHARE);
  const ctx = $('#userChart').getContext('2d');
  const ds = [
    { label: 'Total users', data: total.map(Math.round), borderColor: '#22d3ee', backgroundColor: grad(ctx, 'rgba(34,211,238,.45)', 'rgba(34,211,238,0)'), fill: true, tension: .4, pointRadius: 4, pointBackgroundColor: '#22d3ee' },
    { label: 'Verified brokers', data: brokers.map(Math.round), borderColor: '#fbbf24', backgroundColor: grad(ctx, 'rgba(251,191,36,.35)', 'rgba(251,191,36,0)'), fill: true, tension: .4, pointRadius: 4, pointBackgroundColor: '#fbbf24' }
  ];
  if (charts.userChart) { charts.userChart.data.datasets.forEach((d, i) => d.data = ds[i].data); charts.userChart.update(); return; }
  charts.userChart = new Chart($('#userChart'), {
    type: 'line', data: { labels: MONTHS, datasets: ds },
    options: { maintainAspectRatio: false, interaction: { mode: 'index', intersect: false }, animation: { duration: 1600, easing: 'easeOutQuart' },
      plugins: { tooltip: { callbacks: { label: c => ` ${c.dataset.label}: ${num(c.parsed.y)}` } } },
      scales: { y: { beginAtZero: true, ticks: { callback: v => num(v) } }, x: { grid: { display: false } } } }
  });
}
function updateUserKpis() {
  const t = usersModel(state.budget);
  tween($('#u6'), t[5], num); tween($('#u12'), t[11], num);
  tween($('#b12'), t[11] * BROKER_SHARE, num);
  tween($('#cpu'), state.budget / t[11], v => '₹' + v.toFixed(0));
  tween($('#sUsers'), t[11], num);
}

function renderRev() {
  const m = revModel();
  tween($('#r6'), m.r6); tween($('#r12'), m.r12); tween($('#sRev'), m.r12);
  const be = $('#be'); be._v = 0;
  be.textContent = m.be ? 'Month ' + m.be : '> 12 months';
  tween($('#roi'), m.netYear / INVEST * 100, v => Math.round(v).toLocaleString('en-IN') + '%');
  if (!seen.revChart) return;
  const ctx = $('#revChart').getContext('2d');
  const ds = [
    { type: 'bar', label: 'Monthly revenue', data: m.monthly, backgroundColor: grad(ctx, 'rgba(139,92,246,.95)', 'rgba(34,211,238,.35)'), borderRadius: 8, order: 2 },
    { type: 'line', label: 'Cumulative revenue', data: m.cum, borderColor: '#fbbf24', backgroundColor: '#fbbf24', tension: .35, pointRadius: 4, order: 1 },
    { type: 'line', label: 'Total investment', data: Array(12).fill(INVEST), borderColor: '#f87171', borderDash: [6, 6], pointRadius: 0, order: 0 }
  ];
  if (charts.revChart) { charts.revChart.data.datasets.forEach((d, i) => d.data = ds[i].data); charts.revChart.update(); return; }
  charts.revChart = new Chart($('#revChart'), {
    data: { labels: MONTHS, datasets: ds },
    options: { maintainAspectRatio: false, interaction: { mode: 'index', intersect: false }, animation: { duration: 1500, easing: 'easeOutQuart' },
      plugins: { tooltip: money },
      scales: { y: { beginAtZero: true, ticks: { callback: v => fmt(v) } }, x: { grid: { display: false } } } }
  });
}
function renderTable() {
  const c = state.com * 1e5;
  $('#revTable').innerHTML = [5, 6, 7, 8, 9, 10].map(n =>
    `<tr class="${n === 5 || n === 10 ? 'hl' : ''}"><td>${n}</td><td>${fmt(n * c)}</td><td>${fmt(n * c * 6)}</td><td>${fmt(n * c * 12)}</td></tr>`).join('');
}

function futureModel() {
  const m = revModel(), g = state.g;
  const brokers12 = usersModel(state.budget)[11] * BROKER_SHARE;
  const pay1 = brokers12 * SUB_PAYING;
  const com = [], sub = [];
  for (let y = 0; y < 5; y++) {
    com.push(m.r12 * Math.pow(1 + g, y));
    sub.push(pay1 * (y === 0 ? 0.5 : Math.pow(1 + g, y)) * SUB_PRICE * 12);
  }
  const tot = com.map((v, i) => v + sub[i]);
  const cum = []; tot.reduce((s, v, i) => (cum[i] = s + v), 0);
  return { com, sub, tot, cum };
}
function renderFuture() {
  const f = futureModel();
  tween($('#f2'), f.tot[1]); tween($('#f3'), f.tot[2]); tween($('#f5'), f.cum[4]); tween($('#sY3'), f.tot[2]);
  if (!seen.futChart) return;
  const ds = [
    { type: 'bar', label: 'Deal commission', data: f.com, backgroundColor: 'rgba(34,211,238,.85)', borderRadius: 6, stack: 's', yAxisID: 'y' },
    { type: 'bar', label: 'Subscriptions & ads', data: f.sub, backgroundColor: 'rgba(139,92,246,.9)', borderRadius: 6, stack: 's', yAxisID: 'y' },
    { type: 'line', label: 'Cumulative revenue', data: f.cum, borderColor: '#34d399', backgroundColor: '#34d399', tension: .35, pointRadius: 5, yAxisID: 'y1' }
  ];
  if (charts.futChart) { charts.futChart.data.datasets.forEach((d, i) => d.data = ds[i].data); charts.futChart.update(); return; }
  charts.futChart = new Chart($('#futChart'), {
    data: { labels: ['Year 1', 'Year 2', 'Year 3', 'Year 4', 'Year 5'], datasets: ds },
    options: { maintainAspectRatio: false, interaction: { mode: 'index', intersect: false }, animation: { duration: 1600, easing: 'easeOutQuart' },
      plugins: { tooltip: money },
      scales: { x: { stacked: true, grid: { display: false } }, y: { stacked: true, beginAtZero: true, ticks: { callback: v => fmt(v) } },
        y1: { position: 'right', beginAtZero: true, grid: { display: false }, ticks: { callback: v => fmt(v), color: '#34d399' } } } }
  });
}

/* ================= lazy init when sections come into view ================= */
const initMap = {
  devChart: () => doughnut('devChart', DEV, cyans),
  mktChart: () => doughnut('mktChart', MKT, viols),
  userChart: renderUsers, revChart: renderRev, futChart: renderFuture
};
const io = new IntersectionObserver(es => es.forEach(e => {
  if (!e.isIntersecting) return;
  const id = e.target.id; if (seen[id]) return;
  seen[id] = true; initMap[id](); io.unobserve(e.target);
}), { threshold: .25 });
Object.keys(initMap).forEach(id => io.observe($('#' + id)));

/* counters / bars that animate on view */
const io2 = new IntersectionObserver(es => es.forEach(e => {
  if (!e.isIntersecting) return;
  const el = e.target;
  if (el.dataset.count) {
    const to = +el.dataset.count, sfx = el.dataset.suffix || '', lakh = el.dataset.fmt === 'lakh';
    tween(el, to, v => lakh ? '₹' + Math.round(v) + ' L' : Math.round(v) + sfx, 1600);
  }
  if (el.classList.contains('cost-row')) el.classList.add('in');
  if (el.id === 'grandTotal') {
    tween(el, INVEST, fmt, 1800);
    $('#sbDev').style.width = (DEV_T / INVEST * 100) + '%'; $('#sbMkt').style.width = (MKT_T / INVEST * 100) + '%';
  }
  if (el.id === 'devTotal') tween(el, DEV_T, fmt, 1500);
  if (el.id === 'mktTotal') tween(el, MKT_T, fmt, 1500);
  io2.unobserve(el);
}), { threshold: .4 });
$$('[data-count],.cost-row,#grandTotal,#devTotal,#mktTotal').forEach(el => io2.observe(el));

/* ================= controls ================= */
$('#budgetSeg').addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return;
  $$('#budgetSeg button').forEach(x => x.classList.toggle('on', x === b));
  state.budget = +b.dataset.b; updateUserKpis(); renderUsers(); renderFuture();
});
$('#scenSeg').addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return;
  $$('#scenSeg button').forEach(x => x.classList.toggle('on', x === b));
  state.scen = b.dataset.s; renderRev(); renderFuture();
});
$('#comRange').addEventListener('input', e => {
  state.com = +e.target.value; $('#comLbl').textContent = '₹' + state.com.toFixed(1) + ' L';
  renderRev(); renderTable(); renderFuture();
});
$('#delayChk').addEventListener('change', e => { state.delay = e.target.checked; renderRev(); renderFuture(); });
$('#gRange').addEventListener('input', e => {
  state.g = e.target.value / 100; $('#gLbl').textContent = e.target.value + '%'; renderFuture();
});

updateUserKpis(); renderRev(); renderTable(); renderFuture();

/* ================= flow auto-play ================= */
const steps = $$('.step'); let cur = 0, timer;
function setStep(i) {
  cur = i; steps.forEach((s, k) => s.classList.toggle('active', k === i));
  $('#flowFill').style.width = ((i + 1) / steps.length * 100) + '%';
}
const play = () => { clearInterval(timer); timer = setInterval(() => setStep((cur + 1) % steps.length), 2200); };
steps.forEach((s, i) => { s.addEventListener('mouseenter', () => { clearInterval(timer); setStep(i); }); s.addEventListener('mouseleave', play); });
setStep(0); play();

/* ================= typed headline ================= */
const words = ['brokers meet buyers', 'land finds its owner', 'houses find homes', 'deals close faster'];
let wi = 0, ci = 0, del = false;
(function type() {
  const w = words[wi], el = $('#typed');
  el.textContent = w.slice(0, ci);
  if (!del && ci === w.length) { del = true; return setTimeout(type, 1600); }
  if (del && ci === 0) { del = false; wi = (wi + 1) % words.length; }
  ci += del ? -1 : 1;
  setTimeout(type, del ? 35 : 75);
})();

/* ================= card spotlight + tilt ================= */
$$('.mod,.kpi,.phase').forEach(c => c.addEventListener('mousemove', e => {
  const r = c.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top;
  c.style.setProperty('--mx', x + 'px'); c.style.setProperty('--my', y + 'px');
  if (c.classList.contains('mod')) c.style.transform = `perspective(700px) rotateY(${(x / r.width - .5) * 10}deg) rotateX(${(.5 - y / r.height) * 10}deg) translateY(-4px)`;
}));
$$('.mod').forEach(c => c.addEventListener('mouseleave', () => c.style.transform = ''));

/* ================= cursor glow / progress / dots / keyboard ================= */
const glow = $('#glow');
addEventListener('mousemove', e => { glow.style.left = e.clientX + 'px'; glow.style.top = e.clientY + 'px'; });
const secs = $$('.slide');
$('#dots').innerHTML = secs.map(s => `<a href="#${s.id}"><span>${s.dataset.title}</span></a>`).join('');
const dotEls = $$('#dots a');
function onScroll() {
  const h = document.documentElement;
  $('#prog').style.width = (h.scrollTop / (h.scrollHeight - h.clientHeight) * 100) + '%';
  let idx = 0; secs.forEach((s, i) => { if (s.getBoundingClientRect().top < innerHeight * .5) idx = i; });
  dotEls.forEach((d, i) => d.classList.toggle('on', i === idx)); onScroll.idx = idx;
}
addEventListener('scroll', onScroll, { passive: true }); onScroll();
addEventListener('keydown', e => {
  if (e.target.matches('input,textarea')) return;
  const go = d => { const i = Math.max(0, Math.min(secs.length - 1, (onScroll.idx || 0) + d)); secs[i].scrollIntoView({ behavior: 'smooth' }); };
  if (['ArrowRight', 'ArrowDown', 'PageDown'].includes(e.key) && e.key !== 'ArrowDown') { e.preventDefault(); go(1); }
  if (['ArrowLeft', 'PageUp'].includes(e.key)) { e.preventDefault(); go(-1); }
  if (e.key === 'f' || e.key === 'F') $('#fsBtn').click();
});
$('#fsBtn').addEventListener('click', () => document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen());

/* ================= animated network background ================= */
(() => {
  const cv = $('#net'), c = cv.getContext('2d'); let w, h, pts = [];
  const mouse = { x: -999, y: -999 };
  addEventListener('mousemove', e => { mouse.x = e.clientX; mouse.y = e.clientY; });
  function size() {
    w = cv.width = innerWidth; h = cv.height = innerHeight;
    pts = Array.from({ length: Math.min(90, Math.floor(w * h / 17000)) }, () => ({ x: Math.random() * w, y: Math.random() * h, vx: (Math.random() - .5) * .35, vy: (Math.random() - .5) * .35 }));
  }
  addEventListener('resize', size); size();
  (function draw() {
    c.clearRect(0, 0, w, h);
    pts.forEach((p, i) => {
      p.x += p.vx; p.y += p.vy;
      if (p.x < 0 || p.x > w) p.vx *= -1; if (p.y < 0 || p.y > h) p.vy *= -1;
      c.beginPath(); c.arc(p.x, p.y, 1.6, 0, 6.3); c.fillStyle = 'rgba(139,200,255,.8)'; c.fill();
      for (let j = i + 1; j < pts.length; j++) {
        const q = pts[j], d = Math.hypot(p.x - q.x, p.y - q.y);
        if (d < 130) { c.strokeStyle = `rgba(100,160,255,${.16 * (1 - d / 130)})`; c.beginPath(); c.moveTo(p.x, p.y); c.lineTo(q.x, q.y); c.stroke(); }
      }
      const dm = Math.hypot(p.x - mouse.x, p.y - mouse.y);
      if (dm < 160) { c.strokeStyle = `rgba(34,211,238,${.4 * (1 - dm / 160)})`; c.beginPath(); c.moveTo(p.x, p.y); c.lineTo(mouse.x, mouse.y); c.stroke(); }
    });
    requestAnimationFrame(draw);
  })();
})();

AOS.init({ duration: 800, easing: 'ease-out-cubic', once: false, mirror: true, offset: 60 });
})();
