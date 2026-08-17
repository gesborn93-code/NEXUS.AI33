import './style.css';

const logs = [
  { tag: 'boot', msg: 'runtime handshake completed on cold start', stamp: '00:00:00.412' },
  { tag: 'route', msg: 'index resolved, static shell hydrated', stamp: '00:00:00.588' },
  { tag: 'signal', msg: 'listening for inbound events on primary channel', stamp: '00:00:01.006' },
  { tag: 'idle', msg: 'no pending jobs — holding at rest', stamp: '00:00:01.140' },
];

const stats = [
  { num: '33', unit: '', label: 'build iteration' },
  { num: '0', unit: 'ms', label: 'queue depth' },
  { num: '4', unit: '', label: 'active channels' },
  { num: '1', unit: 'x', label: 'instance running' },
];

function svgNoise() {
  return `
    <svg class="grain" xmlns="http://www.w3.org/2000/svg">
      <filter id="n"><feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" stitchTiles="stitch"/></filter>
      <rect width="100%" height="100%" filter="url(#n)"/>
    </svg>
  `;
}

function render() {
  const app = document.getElementById('app');

  app.innerHTML = `
    <div class="mesh"></div>
    ${svgNoise()}
    <div class="wrap">
      <nav class="top">
        <div class="mark">NEXUS<span>.AI33</span></div>
        <div class="nav-links">
          <a href="#panel">Status</a>
          <a href="#log">Log</a>
          <a href="https://github.com/gesborn93-code/NEXUS.AI33" target="_blank" rel="noopener">Source</a>
        </div>
      </nav>

      <section class="hero">
        <div>
          <p class="eyebrow">Scaffold deployed</p>
          <h1 class="headline">A blank room, <em>wired</em> and waiting.</h1>
        </div>
        <div class="hero-side">
          <p>This build replaces an empty repository with a working entry point, so the next commit has somewhere to land instead of a failing pipeline.</p>
          <div class="btn-row">
            <button class="btn primary" id="ping">Send a ping</button>
            <a class="btn" href="https://docs.netlify.com/site-deploys/overview/" target="_blank" rel="noopener">Deploy docs</a>
          </div>
        </div>
      </section>

      <div class="panel" id="panel">
        <div class="panel-head">
          <span>telemetry</span>
          <span id="clock">--:--:--</span>
        </div>
        <div class="panel-grid">
          ${stats.map(s => `
            <div class="cell">
              <span class="num">${s.num}<small>${s.unit}</small></span>
              <span class="lbl">${s.label}</span>
            </div>
          `).join('')}
        </div>
      </div>

      <section class="log-section" id="log">
        <div>
          <h2 class="log-title">What just <em>happened</em></h2>
          <p class="log-desc">The previous deploy failed because Vite had no index.html to build from. This page exists so the build has a valid entry point to compile — swap it for the real interface whenever it's ready.</p>
        </div>
        <div class="log-list">
          ${logs.map(l => `
            <div class="log-row">
              <span class="tag">${l.tag}</span>
              <span class="msg">${l.msg}</span>
              <span class="stamp">${l.stamp}</span>
            </div>
          `).join('')}
        </div>
      </section>

      <footer>
        <span>NEXUS.AI33 — running on Netlify</span>
        <span id="year"></span>
      </footer>
    </div>
  `;

  document.getElementById('year').textContent = new Date().getFullYear();

  const clock = document.getElementById('clock');
  const tick = () => {
    clock.textContent = new Date().toLocaleTimeString('en-GB');
  };
  tick();
  setInterval(tick, 1000);

  document.getElementById('ping').addEventListener('click', (e) => {
    const btn = e.currentTarget;
    const original = btn.textContent;
    btn.textContent = 'Pong — 12ms';
    btn.disabled = true;
    setTimeout(() => {
      btn.textContent = original;
      btn.disabled = false;
    }, 1600);
  });
}

render();
