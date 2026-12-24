const $ = (s) => document.querySelector(s);
const $$ = (s) => Array.from(document.querySelectorAll(s));
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const ease = 'cubic-bezier(.22,.76,.2,1)';
const svg = (id) => '<svg><use href="#' + id + '"/></svg>';
const arrow = '<svg class="ne"><use href="#arrow"/></svg>';
const animateIn = (el) => {
  if (!reduced.matches)
    el.animate([{ opacity: 0, transform: 'translateY(14px)' }, {}], { duration: 480, easing: ease });
};

const intro = $('#intro'),
  hero = $('.hero'),
  covers = $$('.covers img');
let entrances = [],
  endIntro,
  heroIndex = 0;
function stopIntro() {
  clearTimeout(endIntro);
  intro.classList.remove('active');
  entrances.forEach((animation) => animation.cancel());
  entrances = [];
}
function playIntro() {
  if (reduced.matches) return;
  stopIntro();
  intro.classList.add('active');
  const rise = (el, delay, from) =>
    el.animate([from, { transform: 'none', opacity: 1 }], {
      duration: 950,
      delay,
      fill: 'backwards',
      easing: ease,
    });
  entrances = [
    rise(covers[heroIndex], 710, { transform: 'scale(1.16)' }),
    ...$$('.lead .overline, h1 b, .lead p, .explore, .heroBase, .bar').map((item, i) =>
      rise(item, 900 + 95 * i, {
        transform: item.matches('b') ? 'translateY(110%)' : 'translateY(22px)',
        opacity: 0,
      }),
    ),
  ];
  endIntro = setTimeout(() => intro.classList.remove('active'), 1720);
}
intro.onclick = stopIntro;
intro.addEventListener('animationend', (e) => {
  if (e.animationName === 'partRight') intro.classList.remove('active');
});
$('#replay').onclick = () => {
  window.scrollTo({ top: 0, behavior: 'instant' });
  playIntro();
};
addEventListener('keydown', (e) => {
  if (e.key === 'Escape' || e.key === 'Tab') stopIntro();
});
function positionHeader() {
  const y = Math.max(0, scrollY);
  if (y > 8 && entrances.length) stopIntro();
  $('header').classList.toggle('scrolled', y > 42);
  if (y <= hero.offsetHeight + 20)
    $('.covers').style.transform = reduced.matches ? 'none' : 'translateY(' + Math.round(y * 0.21) + 'px)';
}
addEventListener('scroll', positionHeader, { passive: true });
positionHeader();
if (!location.hash && scrollY < 5) playIntro();

const highlights = ['Courtyard House', 'The family island', 'The coffee cupboard', 'The garden pantry'];
let revealPhoto, pressX;
function feature(dir) {
  stopIntro();
  if (revealPhoto) revealPhoto.finish();
  const outgoing = covers[heroIndex];
  heroIndex = (heroIndex + dir + covers.length) % covers.length;
  const incoming = covers[heroIndex];
  outgoing.className = 'leaving';
  incoming.className = 'current';
  $('#featured small').textContent = '0' + (heroIndex + 1) + ' / 04';
  $('#featured span').textContent = highlights[heroIndex];
  animateIn($('#featured'));
  if (reduced.matches) {
    outgoing.className = '';
    return;
  }
  const closed =
    dir > 0 ? 'polygon(100% 0,120% 0,100% 100%,100% 100%)' : 'polygon(0 0,0 0,-20% 100%,0 100%)';
  revealPhoto = incoming.animate(
    [
      { clipPath: closed, transform: 'scale(1.12)' },
      { clipPath: 'polygon(-20% 0,120% 0,100% 100%,0 100%)', transform: 'none' },
    ],
    { duration: 1020, easing: 'cubic-bezier(.74,0,.16,1)' },
  );
  revealPhoto.onfinish = () => {
    if (outgoing.className === 'leaving') outgoing.className = '';
  };
}
$('#prevProject').onclick = () => feature(-1);
$('#nextProject').onclick = () => feature(1);
$('#featured').onclick = () =>
  heroIndex
    ? project(heroIndex - 1)
    : info(
        'Dalkeith · Western Australia',
        highlights[0],
        'courtyard',
        'A long stone island opens onto the garden. Dark walnut doors conceal the fridge, while the deep green fluting picks up the colours of the courtyard.',
        faqs[2],
        0,
      );
hero.onpointerdown = (e) => {
  if (!e.target.closest('button,select,a,label')) pressX = e.clientX;
};
hero.onpointercancel = () => (pressX = undefined);
hero.onpointerup = (e) => {
  if (pressX != null && Math.abs(pressX - e.clientX) > 55) feature(pressX > e.clientX ? 1 : -1);
  pressX = undefined;
};

const menu = $('#menu');
function toggleMenu(open) {
  menu.setAttribute('aria-expanded', open);
  $('#nav').classList.toggle('open', open);
}
menu.onclick = () => toggleMenu(!$('#nav').classList.contains('open'));
document.addEventListener('click', (e) => {
  if (e.target !== menu) toggleMenu(false);
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') toggleMenu(false);
});
const reveal = new IntersectionObserver(
  (entries) =>
    entries.forEach(({ target, isIntersecting }) => {
      if (isIntersecting) {
        target.classList.remove('waiting');
        reveal.unobserve(target);
      }
    }),
  { rootMargin: '0px 0px -5%' },
);
if (!reduced.matches)
  $$('[data-reveal]').forEach((el) => {
    el.classList.add('waiting');
    reveal.observe(el);
  });
const highlight = new IntersectionObserver(
  (entries) =>
    entries.forEach(({ target, isIntersecting }) => {
      const link = $('nav a[href="#' + target.id + '"]');
      if (link) link.classList.toggle('active', isIntersecting);
    }),
  { rootMargin: '-20% 0px -51%' },
);
$$('section').forEach((el) => highlight.observe(el));

const services = [
  [
    'Kitchen renovations',
    'perth',
    'We plan the layout with you, build your kitchen in our workshop and fit it in your home.',
    'A measured plan, material samples, made-to-fit joinery, benchtops and installation.',
  ],
  [
    'Custom cabinetry',
    'coffee',
    'We make cabinetry for the way you use your space, down to the drawer dividers.',
    'A storage plan, door and handle samples, fitted drawers, adjustable shelves and hardware.',
  ],
  [
    'Walk-in pantries',
    'pantry',
    'We find a home for the appliances, jars and groceries that crowd your benchtop.',
    'A shelf layout, appliance bays, task lighting plan, work surfaces and custom storage.',
  ],
];
const projects = [
  [
    'Claremont',
    'The family island',
    'perth',
    'The island faces the garden so the cook can see the kids outside. A soft curve keeps the path to the back door clear.',
    'The three stools are the busiest seats in the house. We sit here for breakfast, homework and everything in between.',
    'Mia',
  ],
  [
    'Cottesloe',
    'The coffee cupboard',
    'coffee',
    'Oak shelves and a concealed power point turn a shallow stretch of cabinetry into a breakfast station. The doors fold away while the coffee is brewing.',
    'We used to move the coffee machine every time we cooked. Now everything has a place and we have our bench back.',
    'Liam',
  ],
  [
    'Kalamunda',
    'The garden pantry',
    'pantry',
    'Open shelves put everyday ingredients in reach. The work surface runs to the window, leaving a sunny spot for herbs and a clear bench for baking.',
    'We can see what we have at a glance, and there’s finally room to roll out a batch of pastry.',
    'Clare',
  ],
  [
    'Claremont',
    'The curved benchtop',
    'stone',
    'A rounded travertine edge follows the grain of the fluted oak. The overhang leaves room to sit without taking space from the drawers.',
    'The soft edge makes it so easy to move between the kitchen and the table, even when everyone is home.',
    'Mia',
  ],
];
const faqs = [
  [
    'How much does a kitchen renovation cost?',
    'The footprint, cabinetry, appliances and any plumbing changes shape the quote. Choose a budget in the planner to include it in your project brief.',
  ],
  [
    'How long will my kitchen take?',
    'The schedule depends on design sign-off, material availability and site work. Ask for separate dates for cabinet production and installation before you plan around the disruption.',
  ],
  [
    'Can I keep my existing layout?',
    'Yes. We can work around existing water and power points and reconfigure the storage, doors and benchtops.',
  ],
  [
    'Do you make custom cabinetry on its own?',
    'Yes. Choose custom cabinetry in the planner to start with a pantry, coffee cupboard or fitted storage.',
  ],
  [
    'What should I bring to a site visit?',
    'A rough floor plan, photos and a list of appliances are useful. Bring your saved kitchen brief too.',
  ],
];
const details = ([q, a]) => '<details><summary>' + q + '</summary><p>' + a + '</p></details>';
$('#questions').innerHTML = faqs.map(details).join('');
const switchTo = (id, index) =>
  $$(id + ' button').forEach((el, i) => el.setAttribute('aria-pressed', i === index));
let service = 0;
function selectService(i) {
  service = i;
  switchTo('#servicesList', i);
  $('#serviceText').textContent = services[i][2];
  animateIn($('#serviceText'));
  const photo = $('.desk figure+figure img');
  photo.src = services[i][1] + '.webp';
  photo.alt = services[i][0];
  animateIn(photo);
  $('.desk figure+figure figcaption').innerHTML =
    ['The finished kitchen', 'The coffee cupboard', 'The walk-in pantry'][i] + ' <span>↗</span>';
}
selectService(0);
$$('#servicesList button').forEach((btn, i) => (btn.onclick = () => selectService(i)));
$('#included').onclick = () =>
  info(
    'Our services',
    services[service][0],
    services[service][1],
    services[service][2],
    ['What’s included?', services[service][3]],
    service,
  );

let active = 1,
  startX;
const gallery = $('#gallery');
projects.forEach(([place, title, file], i) => {
  gallery.insertAdjacentHTML(
    'beforeend',
    '<button class="card"><img loading="lazy" src="' +
      file +
      '.webp" alt=""><span class="project-title"><small>' +
      place +
      ' · WA</small>' +
      title +
      '</span><i class="round"></i></button>',
  );
  $('#dots').insertAdjacentHTML('beforeend', '<button aria-label="Show ' + title + '"></button>');
});
function slide(to) {
  active = (to + projects.length) % projects.length;
  $$('.card').forEach((el, i) => {
    const pos = ((i - active + 5) % 4) - 1;
    el.style.setProperty('--pos', pos);
    el.style.opacity = pos === 2 ? 0 : 1;
    el.style.visibility = pos === 2 ? 'hidden' : 'visible';
    el.className = 'card' + (pos ? ' side' : '') + (pos === 1 ? ' next' : '');
    el.querySelector('.round').textContent = pos < 0 ? '←' : pos ? '→' : '↗';
    el.setAttribute('aria-label', (pos ? 'Show ' : 'Open ') + projects[i][1]);
    el.onclick = () => (pos ? slide(i) : project(i));
  });
  switchTo('#dots', active);
  const [area, , , , review, name] = projects[active];
  $('#reviews').innerHTML =
    '<small><b class="google">G</b><span class="stars">★★★★★</span>' +
    name +
    ' · ' +
    area +
    '</small><blockquote>“' +
    review +
    '”</blockquote>';
  animateIn($('#reviews'));
}
slide(1);
$$('#dots button').forEach((b, i) => (b.onclick = () => slide(i)));
gallery.onkeydown = (e) => {
  if (e.key === 'ArrowLeft') slide(active - 1);
  if (e.key === 'ArrowRight') slide(active + 1);
};
gallery.onpointerdown = (e) => {
  startX = e.clientX;
};
gallery.onpointercancel = () => (startX = null);
gallery.onpointerup = (e) => {
  if (startX != null && Math.abs(e.clientX - startX) > 35) {
    slide(active + (e.clientX < startX ? 1 : -1));
    gallery.addEventListener('click', (e) => e.stopPropagation(), {
      capture: true,
      once: true,
      signal: AbortSignal.timeout(240),
    });
  }
  startX = null;
};
function project(i, area = false) {
  const [place, title, img, copy] = projects[i],
    s = i === 3 ? 0 : i;
  info(
    area ? 'Perth service areas' : place + ' · Western Australia',
    area ? services[s][0] + ' in ' + place : title,
    img,
    copy,
    faqs[s === 1 ? 3 : s === 2 ? 4 : 0],
    s,
  );
}
projects.slice(0, 3).forEach(([place, , img], i) => {
  $('#places').insertAdjacentHTML(
    'beforeend',
    '<button data-area="' +
      i +
      '"><img loading="lazy" alt="" src="' +
      img +
      '.webp"><span>' +
      place +
      '<small>' +
      services[i][0] +
      '</small></span></button>',
  );
  $('#map').insertAdjacentHTML('beforeend', '<button data-area="' + i + '">' + place + '</button>');
});
$$('[data-area]').forEach((btn) => {
  const i = +btn.dataset.area;
  btn.onclick = () => project(i, true);
  btn.onmouseenter = () => $$('#map button')[i].classList.add('active');
  btn.onmouseleave = () => $$('#map button')[i].classList.remove('active');
});
const detail = $('#info'),
  brief = $('#brief'),
  model = $('#model');
function info(tag, title, img, copy, question, s) {
  $('#info img').src = img + '.webp';
  $('#info article').innerHTML =
    '<div class="kicker">' +
    tag +
    '</div><h2>' +
    title +
    '</h2><p>' +
    copy +
    '</p>' +
    details(question) +
    '<button class="pill primary">Plan in 3D ' +
    arrow +
    '</button>';
  $('#info article button').onclick = () => {
    detail.close();
    openPlan(s);
  };
  detail.showModal();
  detail.scrollTop = 0;
}
$$('dialog').forEach((el) => {
  el.querySelector('.close').onclick = () => el.close();
  el.onclick = (e) => {
    if (e.target === el) {
      const r = el.getBoundingClientRect();
      if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom)
        el.close();
    }
  };
});

// One scene moves between the page and the dialog, retaining its camera and layout.
let kitchen,
  mode = 0,
  loadScene;
function loadModel() {
  if (loadScene) return loadScene;
  loadScene = new Promise((resolve) => {
    const script = document.createElement('script');
    script.src = 'three.min.js';
    script.onload = resolve;
    script.onerror = resolve;
    document.head.append(script);
  }).then(() => {
    try {
      kitchen = buildKitchen($('.stage'), reduced);
      kitchen.change(mode, 1);
      kitchen.finish(picks[3] ?? 0);
    } catch (err) {
      console.warn('3D preview unavailable', err);
      $('.stage').innerHTML =
        '<img src="' + ['perth', 'stone', 'coffee'][mode] + '.webp" alt="Kitchen layout inspiration">';
      $('.rotate').textContent = 'Photo preview · 3D requires WebGL 2';
    }
  });
  return loadScene;
}
const lazy = new IntersectionObserver(
  (entries) => {
    if (entries.some((e) => e.isIntersecting)) {
      lazy.disconnect();
      loadModel();
    }
  },
  { rootMargin: '550px' },
);
lazy.observe($('#planner'));
function changeMode(i, size = 1) {
  mode = i;
  switchTo('#modes', i);
  kitchen?.change(i, size);
  if ($('.stage img')) $('.stage img').src = ['perth', 'stone', 'coffee'][mode] + '.webp';
}
$$('#modes button').forEach((b, i) => (b.onclick = () => changeMode(i)));
$$('[data-turn]').forEach((b) => (b.onclick = () => kitchen?.turn(+b.dataset.turn)));
$('#reset').onclick = () => kitchen?.turn(0);
const questions = [
  ['What are you planning?', services.map((s) => s[0]), ['perth', 'coffee', 'pantry']],
  [
    'How big is your kitchen?',
    ['Compact kitchen', 'Family kitchen', 'Large kitchen'],
    ['coffee', 'perth', 'pantry'],
  ],
  [
    'What matters most to you?',
    ['Island seating', 'More prep space', 'Extra storage'],
    ['perth', 'stone', 'coffee'],
  ],
  [
    'Which finish do you prefer?',
    ['Natural oak', 'Soft sage', 'Dark walnut', 'Forest green'],
    ['perth', 'coffee', 'stone', 'courtyard'],
  ],
  [
    'What’s your budget?',
    ['Under $25,000', '$25,000 to $40,000', '$40,000 to $60,000', '$60,000 to $80,000', '$80,000 or more'],
  ],
  [
    'When would you like to start?',
    ['As soon as possible', 'In 1–3 months', 'In 3–6 months', 'Just exploring'],
  ],
  [
    'Who will make the final decision?',
    ['Just me', 'My partner and I', 'I’m deciding with someone else', 'I’m asking for the owner'],
  ],
];
const labels = ['Project', 'Size', 'Island', 'Finish', 'Budget (AUD)', 'Timing', 'Decision maker'];
const fields = [
  ['service', 0, 'Select type', ['Renovation', 'Cabinetry', 'Pantry']],
  ['finish', 3, 'Select finish', ['Natural oak', 'Soft sage', 'Dark walnut', 'Forest green']],
  ['budget', 4, 'Select range', ['Under $25k', '$25k – $40k', '$40k – $60k', '$60k – $80k', '$80k +']],
];
const picks = {};
let answers = [],
  step = 0,
  contact = {},
  trail = [],
  editing = false,
  route = [];
const reviewStep = questions.length + 1;
function syncFields() {
  for (const [id, i] of fields) $('#' + id).value = picks[i] ?? '';
}
function updateDesign() {
  changeMode(answers[2] ?? mode, answers[1] ?? 1);
  kitchen?.finish(answers[3] ?? 0);
}
for (const [id, i, placeholder, options] of fields) {
  const field = $('#' + id);
  field.add(new Option(placeholder, ''));
  options.forEach((name, index) => field.add(new Option(name, index)));
  field.onchange = () => {
    if (field.value === '') delete picks[i];
    else picks[i] = Number(field.value);
    if (i === 3) kitchen?.finish(picks[3] ?? 0);
  };
}
$('#quick').onsubmit = (e) => {
  e.preventDefault();
  openPlan();
};
function openPlan(preselect) {
  answers = Object.assign([], picks);
  contact = {};
  trail = [];
  editing = false;
  if (preselect != null) answers[0] = preselect;
  route = questions.map((_, i) => i).filter((i) => answers[i] == null);
  route.push(questions.length, reviewStep);
  if (answers[0] > 0) answers[2] = 2;
  else answers[2] = mode;
  step = route[0];
  $('#brief .dock').append(model);
  brief.showModal();
  renderStep();
  loadModel().then(() => {
    kitchen?.resize();
    updateDesign();
  });
}
brief.onclose = () => {
  $('#planner .dock').append(model);
  kitchen?.resize();
};
$$('[data-plan]').forEach(
  (btn) => (btn.onclick = () => openPlan(btn.closest('#work') ? (active === 3 ? 0 : active) : undefined)),
);
$('#back').onclick = () => {
  if (editing) {
    step = reviewStep;
    editing = false;
  } else if (trail.length) step = trail.pop();
  renderStep();
};
function advance() {
  if (editing) {
    editing = false;
    step = reviewStep;
  } else {
    trail.push(step);
    step = route[route.indexOf(step) + 1];
  }
  renderStep();
}
function renderStep() {
  const panel = $('#brief article');
  $('#back').hidden = !trail.length && !editing;
  const hint = editing
    ? 'Editing ' + labels[step]
    : 'Step ' + (route.indexOf(step) + 1) + ' of ' + (route.length - 1);
  if (step < questions.length) {
    const [title, options, imgs] = questions[step];
    panel.innerHTML =
      '<h2>' +
      title +
      '</h2>' +
      options
        .map(
          (opt, i) =>
            '<button class="choice ' +
            (answers[step] === i ? 'selected' : '') +
            '">' +
            (imgs ? '<img alt="" src="' + imgs[i] + '.webp">' : '') +
            opt +
            '</button>',
        )
        .join('') +
      '<small>' +
      hint +
      ' · Your details stay on this device.</small>';
    $$('.choice').forEach(
      (btn, i) =>
        (btn.onclick = () => {
          answers[step] = i;
          if (step === 0 && !editing && i > 0) answers[2] = 2;
          if (step <= 3) updateDesign();
          if (step in picks) {
            picks[step] = i;
            syncFields();
          }
          advance();
        }),
    );
  } else if (step === questions.length) {
    panel.innerHTML =
      '<h2>Make it yours.</h2><p>These details are optional. They appear only in your downloaded brief.</p><form><label>Name<input name="name" maxlength="90" autocomplete="name"></label><label>Phone<input name="phone" type="tel" maxlength="30" autocomplete="tel"></label><label>Email<input type="email" autocomplete="email" maxlength="150" name="email"></label><label>Design notes<textarea name="notes" maxlength="1000" rows="2"></textarea></label><button class="pill primary">Review my kitchen ' +
      arrow +
      '</button><small>' +
      hint +
      ' · No appointment will be booked.</small></form>';
    const form = panel.querySelector('form');
    for (const key in contact) form.elements.namedItem(key).value = contact[key];
    form.oninput = () => (contact = Object.fromEntries(new FormData(form)));
    form.onsubmit = (e) => {
      e.preventDefault();
      form.oninput();
      advance();
    };
  } else {
    panel.innerHTML =
      '<h2>Your kitchen, <em>ready.</em></h2><p>Select a detail to change it, or rotate your kitchen to choose a view for the brief.</p><div class="summary"></div><button id="download" class="pill primary">Download design brief ↓</button><small>Printable HTML · Saved to your device</small>';
    questions.forEach(([, options], i) => {
      const b = document.createElement('button');
      b.innerHTML = '<small>' + labels[i] + ' ↗</small>' + options[answers[i]];
      b.onclick = () => {
        step = i;
        editing = true;
        renderStep();
      };
      panel.querySelector('.summary').append(b);
    });
    $('#download').onclick = download;
  }
  brief.scrollTop = 0;
  animateIn(panel);
  panel.querySelector('button,input')?.focus({ preventScroll: true });
}
// Vela-style portable document. User-supplied notes are always treated as text.
function escaped(value) {
  const div = document.createElement('div');
  div.textContent = value;
  return div.innerHTML;
}
function download() {
  const img = kitchen?.snapshot();
  const rows = questions
    .map(([, opts], i) => [labels[i], opts[answers[i]]])
    .concat(Object.entries(contact).filter(([, value]) => value.trim()));
  const html =
    '<!doctype html><html lang="en-AU"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Orlo Kitchens — Design brief</title><style>body{max-width:720px;margin:3% auto;padding:0 6%;font:15px/1.45 Arial;color:#163e35}h1{font:normal 38px Georgia;margin:12px 0}img{width:100%;height:32vh;object-fit:contain;border-radius:20px;background:#edf1e6}p{display:grid;grid-template-columns:35% 1fr;border-bottom:1px solid #163e3522;padding-bottom:7px;margin:8px 0;overflow-wrap:anywhere;white-space:pre-wrap;break-inside:avoid}b{text-transform:capitalize}</style><body><strong>ORLO KITCHENS &nbsp; / &nbsp; PERTH, WA</strong><h1>Your kitchen brief</h1>' +
    (img ? '<img alt="Your kitchen design" src="' + img + '">' : '') +
    rows.map(([key, v]) => '<p><b>' + escaped(key) + '</b>' + escaped(v) + '</p>').join('') +
    '<small>Concept only. No enquiry was sent or appointment booked.</small></body></html>';
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([html], { type: 'text/html' }));
  a.download = 'Orlo-Kitchen-Brief.html';
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 30000);
}
