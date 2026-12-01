(() => {
  'use strict';

  const DISCORD_INVITE_URL = 'https://discord.gg/cshwsKpP5';
  const toastRegion = document.getElementById('toast-region');

  function showToast(message) {
    const el = document.createElement('div');
    el.className = 'toast';
    el.textContent = message;
    toastRegion.appendChild(el);
    setTimeout(() => {
      el.style.opacity = '0';
      el.style.transition = 'opacity 0.2s ease';
      setTimeout(() => el.remove(), 220);
    }, 2200);
  }

  async function copyText(text) {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
        return true;
      }
    } catch (_) {
      // Fallback below
    }
    try {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      const ok = document.execCommand('copy');
      ta.remove();
      return ok;
    } catch (_) {
      return false;
    }
  }

  // Live Discord invite telemetry
  fetch('https://discord.com/api/v10/invites/cshwsKpP5?with_counts=true')
    .then(r => (r.ok ? r.json() : null))
    .then(d => {
      if (d && d.approximate_member_count) {
        document.getElementById('live-counts').textContent =
          `${d.approximate_member_count.toLocaleString()} MEMBERS • ${(d.approximate_presence_count || 0).toLocaleString()} ONLINE`;
      }
    })
    .catch(() => {});

  document.getElementById('btn-copy-invite').addEventListener('click', async () => {
    const ok = await copyText(DISCORD_INVITE_URL);
    showToast(ok ? 'Discord invite copied: discord.gg/cshwsKpP5' : 'Could not copy invite link.');
  });

  // =========================================================
  // DRIVER & BUILD MATRIX
  // =========================================================
  const drivers = [
    { name: 'Turnip v25.0 R4', gpu: 'adreno', target: 'Adreno 7xx', notes: 'DXVK 2.4 Async • Zero Flicker • Best 8 Gen 2/3', st: 'RECOMMENDED', cls: 'rec' },
    { name: 'Turnip v24.3 R9', gpu: 'adreno', target: 'Adreno 6xx', notes: 'Best Stability for SD 870 / 865 / 888', st: 'STABLE', cls: 'ok' },
    { name: 'Turnip v25.1 Dev-2', gpu: 'adreno', target: 'Adreno 750', notes: 'Reduced Shader Stutter in Los Santos Core', st: 'BETA', cls: 'beta' },
    { name: 'Vortek Vulkan Wrap', gpu: 'mali', target: 'Mali G610/710', notes: 'Shader Cache Pre-Warm • Dimensity Series', st: 'BETA', cls: 'beta' },
    { name: 'Legacy Core Preset', gpu: 'universal', target: 'Universal', notes: 'Clean Grass & Shadow LOD Optimization Pack', st: 'STABLE', cls: 'ok' },
    { name: 'DXVK 2.4.1 GPL', gpu: 'universal', target: 'Vulkan 1.3+', notes: 'Graphics Pipeline Library • Smooth Frame Times', st: 'STABLE', cls: 'ok' }
  ];

  const statDriversEl = document.getElementById('stat-drivers');
  if (statDriversEl) statDriversEl.textContent = `${drivers.length} BUILDS`;

  const tbody = document.getElementById('driver-body');
  const driverSearch = document.getElementById('driver-search');
  let activeGpuFilter = 'all';

  function renderDrivers() {
    const q = driverSearch.value.trim().toLowerCase();
    const list = drivers.filter(d => {
      const gpuMatch = activeGpuFilter === 'all' || d.gpu === activeGpuFilter;
      const textMatch = !q || `${d.name} ${d.target} ${d.notes} ${d.st}`.toLowerCase().includes(q);
      return gpuMatch && textMatch;
    });

    if (!list.length) {
      tbody.innerHTML = '<tr><td colspan="4" style="color:var(--muted);padding:12px 6px;">No matching driver builds for current filter.</td></tr>';
      return;
    }

    tbody.innerHTML = list
      .map(d => `
        <tr>
          <td style="color:#fff;font-weight:700;">${d.name}</td>
          <td style="color:var(--cyan);">${d.target}</td>
          <td style="color:var(--muted);">${d.notes}</td>
          <td><span class="st ${d.cls}">${d.st}</span></td>
        </tr>
      `)
      .join('');
  }

  renderDrivers();

  document.querySelectorAll('.fbtn').forEach(b => {
    b.addEventListener('click', () => {
      document.querySelectorAll('.fbtn').forEach(x => x.classList.remove('active'));
      b.classList.add('active');
      activeGpuFilter = b.dataset.gpu;
      renderDrivers();
    });
  });

  driverSearch.addEventListener('input', renderDrivers);

  // =========================================================
  // INTERACTIVE FPS CONFIG PRESET BUILDER
  // =========================================================
  const baseConfigs = {
    flagship: {
      banner: 'GRAND-V-MOBILE // FLAGSHIP 60FPS',
      res: '1600x720',
      shadow: 1,
      texture: 2,
      shader: 1,
      reflection: 1,
      particle: 1,
      grassDefault: 1,
      fpsCap: 60
    },
    mid: {
      banner: 'GRAND-V-MOBILE // BALANCED 45FPS',
      res: '1280x720',
      shadow: 0,
      texture: 1,
      shader: 0,
      reflection: 0,
      particle: 0,
      grassDefault: 0,
      fpsCap: 45
    },
    lite: {
      banner: 'GRAND-V-MOBILE // LOW-END 30FPS LOCK',
      res: '960x540',
      shadow: 0,
      texture: 0,
      shader: 0,
      reflection: 0,
      particle: 0,
      grassDefault: 0,
      fpsCap: 30
    }
  };

  const sel = document.getElementById('tier-select');
  const pre = document.getElementById('cfg-preview');
  const optDxvk = document.getElementById('opt-dxvk');
  const optGrass = document.getElementById('opt-grass');
  const optPacing = document.getElementById('opt-pacing');

  function buildConfigXml() {
    const cfg = baseConfigs[sel.value] || baseConfigs.flagship;
    const grass = optGrass.checked ? 0 : cfg.grassDefault;
    const shadow = optGrass.checked && sel.value !== 'flagship' ? 0 : cfg.shadow;
    const lines = [
      `<!-- ${cfg.banner} -->`,
      '<Settings>',
      '  <graphics>',
      `    <Resolution value="${cfg.res}" />`,
      `    <TextureQuality value="${cfg.texture}" />`,
      `    <ShaderQuality value="${cfg.shader}" />`,
      `    <ShadowQuality value="${shadow}" />`,
      `    <ReflectionQuality value="${cfg.reflection}" />`,
      `    <ParticleQuality value="${cfg.particle}" />`,
      `    <GrassQuality value="${grass}" />`,
      '  </graphics>',
      '  <runtime>',
      `    <DXVK_ASYNC value="${optDxvk.checked ? 1 : 0}" />`,
      `    <FrameLimit value="${optPacing.checked ? cfg.fpsCap : 0}" />`,
      '  </runtime>',
      '</Settings>'
    ];
    return lines.join('\n');
  }

  function syncCfg() {
    pre.textContent = buildConfigXml();
  }

  [sel, optDxvk, optGrass, optPacing].forEach(el => el.addEventListener('change', syncCfg));
  syncCfg();

  document.getElementById('btn-copy-cfg').addEventListener('click', async (e) => {
    const ok = await copyText(pre.textContent);
    if (ok) {
      const orig = e.target.textContent;
      e.target.textContent = '✓ COPIED TO CLIPBOARD';
      showToast('settings.xml snippet copied to clipboard.');
      setTimeout(() => { e.target.textContent = orig; }, 1500);
    } else {
      showToast('Clipboard copy failed.');
    }
  });

  document.getElementById('btn-download-cfg').addEventListener('click', () => {
    const blob = new Blob([pre.textContent + '\n'], { type: 'application/xml;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `grand-v-${sel.value}-settings.xml`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    showToast(`Downloaded grand-v-${sel.value}-settings.xml`);
  });

  // =========================================================
  // RELEASE CHANGELOG TIMELINE
  // =========================================================
  const releases = [
    {
      version: 'v2.5.0',
      title: 'Turnip 25.0 R4 & Frame-Pacing Portal Overhaul',
      date: '2026-03-18',
      category: 'drivers',
      badge: 'LATEST',
      changes: [
        { tag: 'NEW', cls: 'new', text: 'Promoted Mesa Turnip v25.0 R4 to Recommended for Adreno 7xx with zero skybox flicker.' },
        { tag: 'PERF', cls: 'perf', text: 'Added DXVK 2.4.1 Graphics Pipeline Library entry cutting city-drive shader compilation hitches by ~38%.' },
        { tag: 'NEW', cls: 'new', text: 'Launched interactive settings.xml toggle switches and direct .XML file export.' }
      ]
    },
    {
      version: 'v2.4.2',
      title: 'Mali Vortek Pre-Warm & 45 FPS Balanced Profile',
      date: '2026-02-09',
      category: 'configs',
      badge: 'STABLE',
      changes: [
        { tag: 'PERF', cls: 'perf', text: 'Tuned Balanced 720p profile for Snapdragon 870 / 7+ Gen 2 targeting locked 45 FPS thermal equilibrium.' },
        { tag: 'NEW', cls: 'new', text: 'Documented Vortek Vulkan wrapper beta status for Mali G610/G710 Dimensity chipsets.' },
        { tag: 'FIX', cls: 'fix', text: 'Resolved grass LOD pop-in spikes when combining Legacy Core Preset with low shadow distance.' }
      ]
    },
    {
      version: 'v2.3.8',
      title: 'Live Discord Telemetry & Adreno 6xx Baseline Lock',
      date: '2025-12-21',
      category: 'core',
      badge: 'STABLE',
      changes: [
        { tag: 'NEW', cls: 'new', text: 'Integrated live Discord invite member & presence counters (discord.gg/cshwsKpP5) with offline fallback.' },
        { tag: 'PERF', cls: 'perf', text: 'Locked Turnip v24.3 R9 as the gold stability driver for Adreno 650 / 660 handsets.' }
      ]
    },
    {
      version: 'v2.2.0',
      title: 'Grand-V-Mobile Legacy Hub Initial Public Release',
      date: '2025-10-14',
      category: 'core',
      badge: 'ARCHIVE',
      changes: [
        { tag: 'NEW', cls: 'new', text: 'Published unified zero-dependency optimization matrix and 3-tier settings.xml preset builder.' },
        { tag: 'FIX', cls: 'fix', text: 'Standardized clean 960×540 low-end 30 FPS lock preset for 6 GB RAM devices.' }
      ]
    }
  ];

  const timelineEl = document.getElementById('changelog-timeline');

  function renderTimeline(cat = 'all') {
    const items = cat === 'all' ? releases : releases.filter(r => r.category === cat);
    timelineEl.innerHTML = items
      .map(rel => `
        <li class="tl-item cat-${rel.category}">
          <div class="tl-head">
            <div class="tl-title-grp">
              <span class="ver-badge">${rel.version}</span>
              <span class="tl-title">${rel.title}</span>
              <span class="st ${rel.badge === 'LATEST' ? 'rec' : 'ok'}">${rel.badge}</span>
            </div>
            <time class="tl-date" datetime="${rel.date}">${rel.date}</time>
          </div>
          <ul class="tl-list">
            ${rel.changes
              .map(c => `<li><span class="chg-tag ${c.cls}">${c.tag}</span><span>${c.text}</span></li>`)
              .join('')}
          </ul>
        </li>
      `)
      .join('');
  }

  renderTimeline();

  document.querySelectorAll('.cbtn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.cbtn').forEach(x => x.classList.remove('active'));
      btn.classList.add('active');
      renderTimeline(btn.dataset.cat);
    });
  });
})();
