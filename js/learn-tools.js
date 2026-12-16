/**
 * A PLUS MATHS CLASS - Interactive Visual Math Simulators & Study Hub Logic
 * 1. Linear Graph Plotter (y = mx + c) on HTML5 Canvas
 * 2. Geometry Angle & Compass Construction Explorer on HTML5 Canvas
 * 3. Commercial Maths & Percentage Visual Simulator
 * 4. Concept Lessons & Formula Vault Filter
 */

(function () {
  if (!window.APlusCurriculum) return;

  // ---------- 1. Linear Graph Simulator (y = mx + c) ----------
  function initGraphSimulator() {
    const canvas = document.getElementById('graphCanvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const mSlider = document.getElementById('sliderM');
    const cSlider = document.getElementById('sliderC');
    const mVal = document.getElementById('valM');
    const cVal = document.getElementById('valC');
    const eqDisplay = document.getElementById('eqDisplay');
    const xIntDisplay = document.getElementById('xIntDisplay');

    function drawGraph() {
      const m = parseFloat(mSlider.value);
      const c = parseFloat(cSlider.value);
      mVal.textContent = m.toFixed(1);
      cVal.textContent = c.toFixed(1);

      const sign = c >= 0 ? `+ ${c.toFixed(1)}` : `− ${Math.abs(c).toFixed(1)}`;
      eqDisplay.textContent = `y = ${m.toFixed(1)}x ${sign}`;

      if (Math.abs(m) < 0.001) {
        xIntDisplay.textContent = c === 0 ? 'Coincides with x-axis' : 'Parallel to x-axis (No x-intercept)';
      } else {
        const xInt = -c / m;
        xIntDisplay.textContent = `x-intercept: (${xInt.toFixed(2)}, 0)  |  y-intercept: (0, ${c.toFixed(1)})`;
      }

      const w = canvas.width;
      const h = canvas.height;
      const cx = w / 2;
      const cy = h / 2;
      const scale = 28; // pixels per unit

      ctx.clearRect(0, 0, w, h);

      // Background
      ctx.fillStyle = '#081224';
      ctx.fillRect(0, 0, w, h);

      // Grid lines
      ctx.strokeStyle = 'rgba(148, 163, 184, 0.16)';
      ctx.lineWidth = 1;
      for (let gx = cx % scale; gx < w; gx += scale) {
        ctx.beginPath();
        ctx.moveTo(gx, 0);
        ctx.lineTo(gx, h);
        ctx.stroke();
      }
      for (let gy = cy % scale; gy < h; gy += scale) {
        ctx.beginPath();
        ctx.moveTo(0, gy);
        ctx.lineTo(w, gy);
        ctx.stroke();
      }

      // Axes
      ctx.strokeStyle = '#94a3b8';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(0, cy);
      ctx.lineTo(w, cy);
      ctx.moveTo(cx, 0);
      ctx.lineTo(cx, h);
      ctx.stroke();

      // Axis labels
      ctx.fillStyle = '#cbd5e1';
      ctx.font = '12px JetBrains Mono, monospace';
      for (let unit = -7; unit <= 7; unit++) {
        if (unit === 0) continue;
        const px = cx + unit * scale;
        const py = cy - unit * scale;
        if (px > 12 && px < w - 16) ctx.fillText(String(unit), px - 5, cy + 16);
        if (py > 14 && py < h - 10) ctx.fillText(String(unit), cx + 6, py + 4);
      }
      ctx.fillText('0', cx + 5, cy + 15);

      // Plot line y = mx + c
      const xMin = -cx / scale;
      const xMax = cx / scale;
      const y1 = m * xMin + c;
      const y2 = m * xMax + c;

      ctx.strokeStyle = '#ffd13b';
      ctx.lineWidth = 3.5;
      ctx.beginPath();
      ctx.moveTo(cx + xMin * scale, cy - y1 * scale);
      ctx.lineTo(cx + xMax * scale, cy - y2 * scale);
      ctx.stroke();

      // Highlight y-intercept (0, c)
      const yIntPy = cy - c * scale;
      if (yIntPy >= 0 && yIntPy <= h) {
        ctx.fillStyle = '#ef3346';
        ctx.beginPath();
        ctx.arc(cx, yIntPy, 6, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#ffffff';
        ctx.fillText(`c = ${c.toFixed(1)}`, cx + 10, yIntPy - 6);
      }

      // Highlight x-intercept if non-zero gradient
      if (Math.abs(m) >= 0.05) {
        const xi = -c / m;
        const xIntPx = cx + xi * scale;
        if (xIntPx >= 10 && xIntPx <= w - 10) {
          ctx.fillStyle = '#10b981';
          ctx.beginPath();
          ctx.arc(xIntPx, cy, 6, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    }

    mSlider.addEventListener('input', drawGraph);
    cSlider.addEventListener('input', drawGraph);
    drawGraph();
  }

  // ---------- 2. Interactive Geometry Angle Explorer ----------
  function initAngleSimulator() {
    const canvas = document.getElementById('angleCanvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const slider = document.getElementById('angleSlider');
    const degVal = document.getElementById('angleDegVal');
    const infoBox = document.getElementById('angleInfoBox');
    const presetBtns = document.querySelectorAll('[data-angle-preset]');

    function getAngleClassification(deg) {
      if (deg === 0) return { si: 'ශුන්‍ය කෝණය (Zero Angle)', en: 'Zero Angle' };
      if (deg < 90) return { si: 'සුළු කෝණය (Acute Angle)', en: 'Acute Angle (< 90°)' };
      if (deg === 90) return { si: 'සෘජු කෝණය (Right Angle)', en: 'Right Angle (= 90°)' };
      if (deg < 180) return { si: 'මහා කෝණය (Obtuse Angle)', en: 'Obtuse Angle (90° < θ < 180°)' };
      if (deg === 180) return { si: 'සරල කෝණය (Straight Angle)', en: 'Straight Angle (= 180°)' };
      return { si: 'පරාවර්ත කෝණය (Reflex Angle)', en: 'Reflex Angle (> 180°)' };
    }

    function drawAngle() {
      const deg = parseInt(slider.value, 10);
      degVal.textContent = `${deg}°`;
      const cls = getAngleClassification(deg);
      const comp = deg <= 90 ? `${90 - deg}°` : 'N/A (> 90°)';
      const supp = deg <= 180 ? `${180 - deg}°` : 'N/A (> 180°)';

      infoBox.innerHTML = `
        <div><strong>Type:</strong> ${cls.si}</div>
        <div class="mt-1"><strong>Complementary (අනුපූරක):</strong> ${comp} &nbsp;|&nbsp; <strong>Supplementary (පරිපූරක):</strong> ${supp}</div>
      `;

      const w = canvas.width;
      const h = canvas.height;
      const ox = w * 0.42;
      const oy = h * 0.62;
      const radius = 140;

      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = '#081224';
      ctx.fillRect(0, 0, w, h);

      // Protractor arc guide
      ctx.strokeStyle = 'rgba(148, 163, 184, 0.2)';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.arc(ox, oy, radius, Math.PI, 0);
      ctx.stroke();

      // Compass construction helper circle
      ctx.strokeStyle = 'rgba(245, 183, 0, 0.22)';
      ctx.setLineDash([5, 5]);
      ctx.beginPath();
      ctx.arc(ox, oy, 72, 0, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([]);

      // Angle sector fill
      const rad = (deg * Math.PI) / 180;
      ctx.fillStyle = 'rgba(245, 183, 0, 0.22)';
      ctx.beginPath();
      ctx.moveTo(ox, oy);
      ctx.arc(ox, oy, 64, 0, -rad, true);
      ctx.closePath();
      ctx.fill();

      // Base ray (0 deg)
      ctx.strokeStyle = '#38bdf8';
      ctx.lineWidth = 3.5;
      ctx.beginPath();
      ctx.moveTo(ox, oy);
      ctx.lineTo(ox + radius + 20, oy);
      ctx.stroke();

      // Rotating ray
      const ex = ox + (radius + 20) * Math.cos(-rad);
      const ey = oy + (radius + 20) * Math.sin(-rad);
      ctx.strokeStyle = '#ffd13b';
      ctx.lineWidth = 3.5;
      ctx.beginPath();
      ctx.moveTo(ox, oy);
      ctx.lineTo(ex, ey);
      ctx.stroke();

      // Vertex dot
      ctx.fillStyle = '#ef3346';
      ctx.beginPath();
      ctx.arc(ox, oy, 6, 0, Math.PI * 2);
      ctx.fill();

      // Degree label
      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 16px JetBrains Mono, monospace';
      ctx.fillText(`${deg}°`, ox + 78 * Math.cos(-rad / 2) - 10, oy + 78 * Math.sin(-rad / 2) + 5);
    }

    slider.addEventListener('input', drawAngle);
    presetBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        slider.value = btn.dataset.anglePreset;
        drawAngle();
      });
    });
    drawAngle();
  }

  // ---------- 3. Commercial Maths & Simple/Compound Interest Calculator ----------
  function initInterestCalculator() {
    const pEl = document.getElementById('calcPrincipal');
    const rEl = document.getElementById('calcRate');
    const tEl = document.getElementById('calcYears');
    const outEl = document.getElementById('calcResult');
    if (!pEl || !rEl || !tEl || !outEl) return;

    function updateCalc() {
      const p = Math.max(0, parseFloat(pEl.value) || 0);
      const r = Math.max(0, parseFloat(rEl.value) || 0);
      const t = Math.max(0, parseFloat(tEl.value) || 0);

      const si = (p * r * t) / 100;
      const siTotal = p + si;

      const ciTotal = p * Math.pow(1 + r / 100, t);
      const ci = ciTotal - p;

      outEl.innerHTML = `
        <div class="grid-2" style="gap: 12px;">
          <div style="background: var(--surface-tint); padding: 14px; border-radius: 10px;">
            <div style="font-size: 0.82rem; font-weight: 700; color: var(--text-secondary);">සුළු පොලිය (Simple Interest)</div>
            <div class="mono" style="font-size: 1.25rem; font-weight: 800; color: var(--navy-900);">Rs. ${si.toLocaleString('en-US', { maximumFractionDigits: 2 })}</div>
            <div style="font-size: 0.82rem; color: var(--text-muted);">මුළු මුදල (Total): Rs. ${siTotal.toLocaleString('en-US', { maximumFractionDigits: 2 })}</div>
          </div>
          <div style="background: var(--gold-100); padding: 14px; border-radius: 10px;">
            <div style="font-size: 0.82rem; font-weight: 700; color: #7c5800;">වැල් පොලිය (Compound Interest)</div>
            <div class="mono" style="font-size: 1.25rem; font-weight: 800; color: var(--navy-900);">Rs. ${ci.toLocaleString('en-US', { maximumFractionDigits: 2 })}</div>
            <div style="font-size: 0.82rem; color: #7c5800;">මුළු මුදල (Total): Rs. ${ciTotal.toLocaleString('en-US', { maximumFractionDigits: 2 })}</div>
          </div>
        </div>
      `;
    }

    [pEl, rEl, tEl].forEach((el) => el.addEventListener('input', updateCalc));
    updateCalc();
  }

  // ---------- 4. Lessons & Formula Vault Render ----------
  function initLessonsAndFormulas() {
    const lessonsGrid = document.getElementById('lessonsGrid');
    const lessonBtns = document.querySelectorAll('[data-lesson-filter]');
    const formulaGrid = document.getElementById('formulaGrid');
    const formulaSearch = document.getElementById('formulaSearch');

    if (lessonsGrid) {
      function renderLessons(filter) {
        const list = filter === 'all'
          ? window.APlusCurriculum.LESSONS
          : window.APlusCurriculum.LESSONS.filter((l) => l.track === filter);

        lessonsGrid.innerHTML = list.map((l) => `
          <article class="card card-hover">
            <span class="badge badge-gold mb-2">${l.gradeTag}</span>
            <h3 style="margin: 0 0 8px; font-size: 1.15rem;">${l.title}</h3>
            <p class="text-muted" style="font-size: 0.92rem; margin: 0 0 12px;">${l.summary}</p>
            <div class="math-display" style="font-size: 0.88rem; margin-bottom: 14px;">${l.formula}</div>
            <div style="background: var(--surface-tint); border-radius: 10px; padding: 14px;">
              <div style="font-weight: 800; font-size: 0.9rem; color: var(--navy-900); margin-bottom: 6px;">Worked Example: ${l.exampleQ}</div>
              <ul style="margin: 0; padding-left: 18px; font-size: 0.88rem; color: var(--text-secondary);">
                ${l.steps.map((s) => `<li style="margin-bottom: 4px;">${s}</li>`).join('')}
              </ul>
            </div>
          </article>
        `).join('');
      }

      lessonBtns.forEach((btn) => {
        btn.addEventListener('click', () => {
          lessonBtns.forEach((b) => b.classList.remove('active'));
          btn.classList.add('active');
          renderLessons(btn.dataset.lessonFilter);
        });
      });

      renderLessons('all');
    }

    if (formulaGrid) {
      function renderFormulas(query = '') {
        const q = query.trim().toLowerCase();
        const items = window.APlusCurriculum.FORMULAS.filter((f) =>
          !q || f.title.toLowerCase().includes(q) || f.cat.toLowerCase().includes(q) || f.formula.toLowerCase().includes(q)
        );
        formulaGrid.innerHTML = items.map((f) => `
          <div class="card">
            <span class="badge badge-blue mb-2">${f.cat}</span>
            <h4 style="margin: 0 0 8px;">${f.title}</h4>
            <div class="math-display" style="font-size: 0.86rem; margin-bottom: 8px;">${f.formula}</div>
            <p class="text-muted" style="font-size: 0.84rem; margin: 0;">${f.note}</p>
          </div>
        `).join('');
      }
      if (formulaSearch) {
        formulaSearch.addEventListener('input', (e) => renderFormulas(e.target.value));
      }
      renderFormulas();
    }
  }

  document.addEventListener('DOMContentLoaded', () => {
    initGraphSimulator();
    initAngleSimulator();
    initInterestCalculator();
    initLessonsAndFormulas();
  });
})();
