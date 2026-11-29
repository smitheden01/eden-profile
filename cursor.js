/* Custom cursor: a yarn-ball dot that trails a strand of yarn.
   Over tiles and the poster it opens into a small label.
   Only runs with a real mouse; touch devices keep normal behaviour.
   To remove it, delete the <script src="cursor.js"> line from each page. */
// Respect reduced motion: pause autoplaying videos and show controls instead
if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  document.querySelectorAll('video[autoplay]').forEach(v => { v.removeAttribute('autoplay'); v.pause(); v.controls = true; });
}

(() => {
  if (!window.matchMedia('(pointer: fine)').matches) return;
  const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // What the label says over different things
  const labels = [
    ['.poster', 'Enter'],
    ['.tile[href*="work/"]', 'View'],
    ['.tile[href="#about"]', 'About'],
    ['.next', 'Next'],
  ];

  const ns = 'http://www.w3.org/2000/svg';
  const trail = document.createElementNS(ns, 'svg');
  trail.setAttribute('class', 'cur-trail');
  trail.setAttribute('aria-hidden', 'true');
  const strand = document.createElementNS(ns, 'path');
  trail.appendChild(strand);
  const ring = document.createElement('div');
  ring.className = 'cur-ring';
  ring.setAttribute('aria-hidden', 'true');
  const label = document.createElement('span');
  ring.appendChild(label);
  const dot = document.createElement('div');
  dot.className = 'cur-dot';
  dot.setAttribute('aria-hidden', 'true');
  document.body.append(trail, ring, dot);
  document.documentElement.classList.add('has-cursor');

  let x = -100, y = -100, rx = x, ry = y, seen = false;
  const pts = [];
  const N = 22;

  document.addEventListener('mousemove', e => {
    x = e.clientX; y = e.clientY;
    if (!seen) { rx = x; ry = y; seen = true; document.documentElement.classList.add('cur-on'); }
  });
  document.addEventListener('mouseleave', () => document.documentElement.classList.remove('cur-on'));
  document.addEventListener('mouseenter', () => seen && document.documentElement.classList.add('cur-on'));
  document.addEventListener('mousedown', () => document.documentElement.classList.add('cur-down'));
  document.addEventListener('mouseup', () => document.documentElement.classList.remove('cur-down'));

  document.addEventListener('mouseover', e => {
    const t = e.target;
    let text = '';
    for (const [sel, words] of labels) { if (t.closest && t.closest(sel)) { text = words; break; } }
    label.textContent = text;
    ring.classList.toggle('labelled', !!text);
    ring.classList.toggle('link', !text && !!(t.closest && t.closest('a, button')));
  });

  const frame = () => {
    // the label ring eases after the dot
    const k = calm ? 1 : 0.2;
    rx += (x - rx) * k; ry += (y - ry) * k;
    dot.style.transform = `translate(${x}px, ${y}px)`;
    ring.style.transform = `translate(${rx}px, ${ry}px)`;

    if (!calm) {
      pts.push([x, y]);
      if (pts.length > N) pts.shift();
      // when the mouse rests, the strand winds back into the dot
      for (const p of pts) { p[0] += (x - p[0]) * 0.06; p[1] += (y - p[1]) * 0.06; }
      let d = '';
      if (pts.length > 2) {
        d = `M${pts[0][0].toFixed(1)} ${pts[0][1].toFixed(1)}`;
        for (let i = 1; i < pts.length - 1; i++) {
          const mx = (pts[i][0] + pts[i + 1][0]) / 2, my = (pts[i][1] + pts[i + 1][1]) / 2;
          d += ` Q${pts[i][0].toFixed(1)} ${pts[i][1].toFixed(1)} ${mx.toFixed(1)} ${my.toFixed(1)}`;
        }
      }
      strand.setAttribute('d', d);
    }
    requestAnimationFrame(frame);
  };
  requestAnimationFrame(frame);
})();
