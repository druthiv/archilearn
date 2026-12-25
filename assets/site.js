// River illustration on the home page
(function () {
  var slider = document.getElementById('take');
  if (!slider) return;
  var get = function (id) { return document.getElementById(id); };
  var left = function (y) { return 380 + (y - 140) * 50 / 220; };
  var right = function (y) { return 1200 - left(y); };
  var notes = [
    'The sandy bed holds the river up, and water soaks sideways to fill the well.',
    'The bed is lower, so the river is too. Groundwater beside it starts to drop.',
    'The well is running low, and the base of the bridge is showing.',
    'The well is dry, and the sand that held the base of the bridge is gone.'
  ];
  function draw() {
    var t = slider.value / 100;
    var bed = 240 + t * 105, river = 190 + t * 125, table = 215 + t * 125;
    get('sand').setAttribute('points', [left(bed), bed, 430, 360, 770, 360, right(bed), bed].join(' '));
    get('water').setAttribute('points', [left(river), river, left(bed), bed, right(bed), bed, right(river), river].join(' '));
    get('ground').setAttribute('points', [-1200, table, left(river), river, 430, 360, 770, 360, right(river), river, 2400, table, 2400, 550, -1200, 550].join(' '));
    get('well').setAttribute('y', Math.min(table, 320));
    get('well').setAttribute('height', Math.max(0, 320 - table));
    var c = [[85, 122, 46], [168, 134, 74]];
    var mix = c[0].map(function (v, i) { return Math.round(v + (c[1][i] - v) * t); });
    document.querySelectorAll('#trees circle').forEach(function (n) { n.style.fill = 'rgb(' + mix + ')'; });
    var text = notes[t < .15 ? 0 : t < .5 ? 1 : t < .84 ? 2 : 3];
    if (get('river-note').textContent !== text) get('river-note').textContent = text;
  }
  slider.addEventListener('input', draw);
  draw();
})();

// Filter buttons on the materials page
(function () {
  var bar = document.querySelector('.filter');
  if (!bar) return;
  bar.hidden = false;
  var buttons = Array.prototype.slice.call(bar.querySelectorAll('button'));
  function show(kind) {
    if (!buttons.some(function (b) { return b.dataset.for === kind; })) kind = 'all';
    buttons.forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.for === kind)); });
    document.querySelectorAll('.material').forEach(function (m) {
      m.hidden = kind !== 'all' && m.dataset.for.split(' ').indexOf(kind) < 0;
    });
  }
  buttons.forEach(function (b) { b.addEventListener('click', function () { show(b.dataset.for); }); });
  show(new URLSearchParams(location.search).get('for') || 'all');
})();

// Light and dark button
(function () {
  var button = document.getElementById('theme');
  if (!button) return;
  button.hidden = false;
  button.addEventListener('click', function () {
    var root = document.documentElement;
    var dark = root.dataset.theme ? root.dataset.theme === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches;
    root.dataset.theme = dark ? 'light' : 'dark';
    try { localStorage.setItem('theme', root.dataset.theme); } catch (e) {}
  });
})();
