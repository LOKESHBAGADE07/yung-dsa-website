// Compose the type and record locally. No user text in URLs, file names or storage.
(() => {
  const panel = document.querySelector('#make');
  const canvas = panel.querySelector('canvas');
  const label = panel.querySelector('input[type=text]');
  const save = panel.querySelector('[data-save]');
  const afterSave = panel.querySelector('[data-after-save]');
  const message = panel.querySelector('[role=status]');
  const spec = panel.querySelector('output');
  const ink = { gold: '#f6bb54', red: '#ff5944', ice: '#93caff' };
  const design = name => panel.querySelector('input[name="' + name + '"]:checked').value;
  const font = 'League Gothic';
  const mono = 'Space Mono';
  const fullWidth = 1440;
  const height = () => design('format') === 'tall' ? 3200 : 2560;
  const text = () => label.value.trim().toUpperCase() || 'YERWADA';
  if (!canvas.getContext('2d') || !canvas.toBlob || !document.fonts) return;

  function draw(surface, width) {
    // All dimensions below are in design units. A small live preview keeps
    // input responsive. Allocate the full-resolution surface only for export.
    const h = height() / 2, y = Math.round(h * .54), accent = ink[design('ink')];
    surface.width = width;
    surface.height = h * width / 720;
    const c = surface.getContext('2d');
    c.scale(width / 720, width / 720);
    const circle = (x, y, r) => {
      c.beginPath();
      c.arc(x, y, r, 0, Math.PI * 2);
    };
    function type(word, size, x, top, fill, face = mono, max = 600) {
      c.font = size + 'px "' + face + '", sans-serif';
      c.fillStyle = fill;
      c.textAlign = 'center';
      c.fillText(word, x, top, max);
    }
    const paper = '#fff5dd';
    const bg = c.createRadialGradient(360, y, 230, 380, y, h * .52);
    bg.addColorStop(0, accent + '58');
    bg.addColorStop(.55, accent + '13');
    bg.addColorStop(1, '#060606');
    c.fillStyle = '#0b0b0b';
    c.fillRect(0, 0, 720, h);
    c.fillStyle = bg;
    c.fillRect(0, 0, 720, h);
    c.save();
    c.translate(360, y);
    const vinyl = c.createLinearGradient(-270, -180, 270, 200);
    ['#0a0908','#3e3d3a','#11100f','#070707','#22211e','#060606'].forEach((v,i) => vinyl.addColorStop(i/5,v));
    circle(0,0,331);
    c.fillStyle = vinyl;
    c.fill();
    for (let r = 112; r <= 330; r += 3) {
      circle(0,0,r);
      c.strokeStyle = r % 15 === 1 ? '#fff5dd37' : '#fff5dd16';
      c.stroke();
    }
    for (let i = 0; i < 120; i++) {
      c.fillStyle = i % 10 === 0 ? accent : '#fff5dd70';
      c.fillRect(-1, -346, 2, i % 10 === 0 ? 12 : 4);
      c.rotate(Math.PI / 60);
    }
    circle(0,0,111);
    c.fillStyle = accent;
    c.fill();
    type('P U N E', 18, 0, -68, '#111');
    c.save();
    c.transform(1,0,-.14,1,0,0);
    type('06', 160, 0, 64, '#111', font);
    c.restore();
    circle(0,0,7);
    c.fillStyle = paper;
    c.fill();
    type('YUNG', 212, 0, -122, paper, font);
    type('DSA', 218, 0, 282, paper, font);
    c.restore();
    type(text(), 40, 360, y + 415, accent);
    type('FAN EDIT   /   YUNGDSA.COM', 16, 360, y + 458, paper);
  }

  function preview() {
    draw(canvas, 540);
    message.textContent = '';
    spec.textContent = fullWidth + ' × ' + height() + ' px';
    canvas.setAttribute('aria-label', 'Yung DSA vinyl wallpaper in ' + design('ink') + ' with ' + text());
  }

  function enable() {
    preview();
    panel.addEventListener('input', preview);
    afterSave.querySelector('[data-copy-maker]').addEventListener('click', async () => {
      const link = 'https://yungdsa.com/wallpapers/#make';
      try {
        await navigator.clipboard.writeText(link);
        message.textContent = 'Maker link copied. Your line stays private.';
      } catch {
        message.textContent = link;
      }
    });
    save.addEventListener('click', () => {
      save.disabled = true;
      message.textContent = 'Preparing PNG…';
      const full = document.createElement('canvas');
      const filename = 'pune-06-' + design('ink') + '-' + design('format') + '.png';
      function failed() {
        message.textContent = 'Could not create the PNG. Try the original wallpaper below.';
        save.disabled = false;
      }
      try {
        draw(full, fullWidth);
        full.toBlob(blob => {
          full.width = full.height = 0;
          if (!blob) return failed();
          const link = document.createElement('a');
          link.href = URL.createObjectURL(blob);
          link.download = filename;
          panel.append(link);
          link.click();
          link.remove();
          setTimeout(() => URL.revokeObjectURL(link.href), 60000);
          message.textContent = 'PNG ready. If it opens in a tab, long-press to save.';
          afterSave.hidden = false;
          save.disabled = false;
        }, 'image/png');
      } catch { failed(); }
    });
    save.disabled = false;
    panel.querySelector('[data-composer]').hidden = false;
    panel.querySelector('[data-static]').hidden = true;
  }
  Promise.all([font,mono].map(name => document.fonts.load('40px "' + name + '"')))
    .then(enable).catch(() => { /* The original static artwork stays available. */ });
})();
