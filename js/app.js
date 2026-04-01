// ─────────────────────────────────────────────────────────────────────────────
// Cancer Health Disparities Dashboard — App Module
// Handles: race filter, stat card rendering, findings, sources
// ─────────────────────────────────────────────────────────────────────────────

let activeRaces = new Set(RACE_KEYS);

// ── Bootstrap ─────────────────────────────────────────────────────────────────

document.addEventListener('DOMContentLoaded', () => {
  renderSummaryStats();
  renderKeyFindings();
  buildRaceFilters();
  initCharts(activeRaces);
  renderInsightNotes();
});

// ── Summary Stat Cards ────────────────────────────────────────────────────────

function renderSummaryStats() {
  const container = document.getElementById('summaryStats');
  container.innerHTML = SUMMARY_STATS.map(s => `
    <div class="stat-card ${s.highlight ? 'stat-card--highlight' : ''}">
      <span class="stat-icon">${s.icon}</span>
      <div class="stat-body">
        <div class="stat-value">${s.value}</div>
        <div class="stat-label">${s.label}</div>
        <div class="stat-subtext">${s.subtext}</div>
      </div>
    </div>
  `).join('');
}

// ── Key Findings ──────────────────────────────────────────────────────────────

function renderKeyFindings() {
  const container = document.getElementById('keyFindings');
  container.innerHTML = KEY_FINDINGS.map((f, i) => `
    <div class="finding-card">
      <div class="finding-number">${String(i + 1).padStart(2, '0')}</div>
      <div class="finding-body">
        <h4>${f.title}</h4>
        <p>${f.body}</p>
      </div>
    </div>
  `).join('');
}

// ── Insight Notes (per chart) ─────────────────────────────────────────────────

function renderInsightNotes() {
  const notes = {
    notePsychosocial:  PSYCHOSOCIAL.note,
    noteCareNeeds:     CARE_NEEDS.note,
    noteTreatment:     TREATMENT_MINDSET.note,
    noteStage:         STAGE_DIAGNOSIS.note,
    noteUtilization:   SERVICE_UTILIZATION.note,
  };
  for (const [id, text] of Object.entries(notes)) {
    const el = document.getElementById(id);
    if (el) el.textContent = text;
  }
}

// ── Race Filter Pills ─────────────────────────────────────────────────────────

function buildRaceFilters() {
  const container = document.getElementById('raceFilters');
  container.innerHTML = RACE_KEYS.map(r => `
    <button
      class="filter-pill filter-pill--active"
      data-race="${r}"
      style="--pill-color: ${RACES[r].color};"
      aria-pressed="true"
    >
      <span class="pill-dot"></span>
      ${RACES[r].label}
    </button>
  `).join('');

  container.addEventListener('click', e => {
    const btn = e.target.closest('.filter-pill');
    if (!btn) return;

    const race = btn.dataset.race;
    const isActive = activeRaces.has(race);

    // Prevent deselecting all groups
    if (isActive && activeRaces.size === 1) return;

    if (isActive) {
      activeRaces.delete(race);
      btn.classList.remove('filter-pill--active');
      btn.setAttribute('aria-pressed', 'false');
    } else {
      activeRaces.add(race);
      btn.classList.add('filter-pill--active');
      btn.setAttribute('aria-pressed', 'true');
    }

    updateAllCharts(activeRaces);
  });

  // Reset button
  document.getElementById('resetFilters').addEventListener('click', () => {
    activeRaces = new Set(RACE_KEYS);
    container.querySelectorAll('.filter-pill').forEach(btn => {
      btn.classList.add('filter-pill--active');
      btn.setAttribute('aria-pressed', 'true');
    });
    updateAllCharts(activeRaces);
  });
}

// ── Smooth scroll for nav links ───────────────────────────────────────────────

document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const target = document.querySelector(a.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});
