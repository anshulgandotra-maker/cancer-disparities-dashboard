// ─────────────────────────────────────────────────────────────────────────────
// Cancer Health Disparities Dashboard — Chart Module
// ─────────────────────────────────────────────────────────────────────────────

Chart.defaults.font.family = "-apple-system, BlinkMacSystemFont, 'Segoe UI', 'Helvetica Neue', Arial, sans-serif";
Chart.defaults.font.size = 11.5;
Chart.defaults.color = '#6b7280';
Chart.defaults.plugins.legend.labels.usePointStyle = true;
Chart.defaults.plugins.legend.labels.pointStyleWidth = 8;
Chart.defaults.plugins.legend.labels.padding = 16;
Chart.defaults.plugins.legend.labels.font = { size: 11, weight: '500' };
Chart.defaults.plugins.tooltip.backgroundColor = '#0d1b2e';
Chart.defaults.plugins.tooltip.padding = 12;
Chart.defaults.plugins.tooltip.cornerRadius = 8;
Chart.defaults.plugins.tooltip.titleColor = '#f1f5f9';
Chart.defaults.plugins.tooltip.bodyColor = '#94a3b8';
Chart.defaults.plugins.tooltip.borderColor = 'rgba(255,255,255,.08)';
Chart.defaults.plugins.tooltip.borderWidth = 1;
Chart.defaults.plugins.tooltip.displayColors = true;
Chart.defaults.plugins.tooltip.boxWidth = 8;
Chart.defaults.plugins.tooltip.boxHeight = 8;
Chart.defaults.plugins.tooltip.usePointStyle = true;

// Registry of chart instances for live updates
const CHARTS = {};

// ── Helpers ───────────────────────────────────────────────────────────────────

function buildDatasets(dataObj, activeRaces, useAlpha = false) {
  return RACE_KEYS
    .filter(r => activeRaces.has(r) && dataObj.values[r])
    .map(r => ({
      label: RACES[r].label,
      data: dataObj.values[r],
      backgroundColor: useAlpha ? RACES[r].bg : RACES[r].border,
      borderColor: RACES[r].border,
      borderWidth: 2,
      borderRadius: 4,
      pointBackgroundColor: RACES[r].border,
      pointRadius: 4,
      pointHoverRadius: 6,
    }));
}

function buildStackedDatasets(stageData, activeRaces) {
  const stageColors = ['#22d3ee', '#818cf8', '#f87171'];
  const filteredRaces = RACE_KEYS.filter(r => activeRaces.has(r) && stageData.values[r]);
  return stageData.stages.map((stage, i) => ({
    label: stage,
    data: filteredRaces.map(r => stageData.values[r][i]),
    backgroundColor: stageColors[i],
    borderWidth: 0,
    borderRadius: i === stageData.stages.length - 1 ? 4 : 0,
  }));
}

function raceLabels(activeRaces, dataObj) {
  return RACE_KEYS.filter(r => activeRaces.has(r) && dataObj.values[r]).map(r => RACES[r].label);
}

// Build datasets that skip null values (for distress screening decline data)
function buildDatasetsSkipNull(dataObj, activeRaces) {
  return RACE_KEYS
    .filter(r => activeRaces.has(r) && dataObj.values[r])
    .map(r => ({
      label: RACES[r].label,
      data: dataObj.values[r].map(v => v === null ? undefined : v),
      backgroundColor: RACES[r].border,
      borderColor: RACES[r].border,
      borderWidth: 2,
      borderRadius: 4,
      skipNull: true,
    }));
}

// ── 1. CRC Stage at Diagnosis — Stacked Bar ─────────────────────────────────

function createStageChart(activeRaces) {
  const ctx = document.getElementById('chartPsychosocial').getContext('2d');
  CHARTS.stage = new Chart(ctx, {
    type: 'bar',
    data: {
      labels: raceLabels(activeRaces, STAGE_DIAGNOSIS),
      datasets: buildStackedDatasets(STAGE_DIAGNOSIS, activeRaces),
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { position: 'top' },
        tooltip: {
          callbacks: {
            label: ctx => ` ${ctx.dataset.label}: ${ctx.parsed.y}%`,
          },
        },
      },
      scales: {
        x: { stacked: true, grid: { display: false } },
        y: {
          stacked: true,
          beginAtZero: true,
          max: 100,
          ticks: { callback: v => v + '%' },
          grid: { color: 'rgba(0,0,0,0.05)' },
          title: { display: true, text: 'Distribution (%)', color: '#94a3b8' },
        },
      },
    },
  });
}

// ── 2. Clinical Trial Enrollment — Grouped Bar ──────────────────────────────

function createTrialChart(activeRaces) {
  const ctx = document.getElementById('chartCareNeeds').getContext('2d');
  CHARTS.trial = new Chart(ctx, {
    type: 'bar',
    data: {
      labels: TRIAL_ENROLLMENT.categories,
      datasets: buildDatasets(TRIAL_ENROLLMENT, activeRaces),
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { position: 'top' },
        tooltip: {
          callbacks: {
            label: ctx => ` ${ctx.dataset.label}: ${ctx.parsed.y}%`,
          },
        },
      },
      scales: {
        x: { grid: { display: false }, ticks: { maxRotation: 20 } },
        y: {
          beginAtZero: true,
          max: 12,
          ticks: { callback: v => v + '%' },
          grid: { color: 'rgba(0,0,0,0.05)' },
          title: { display: true, text: 'Enrollment Rate (%)', color: '#94a3b8' },
        },
      },
    },
  });
}

// ── 3. Relative Symptom Burden — Grouped Bar ────────────────────────────────

function createSymptomChart(activeRaces) {
  const ctx = document.getElementById('chartTreatment').getContext('2d');
  CHARTS.symptom = new Chart(ctx, {
    type: 'bar',
    data: {
      labels: SYMPTOM_BURDEN.categories,
      datasets: buildDatasets(SYMPTOM_BURDEN, activeRaces),
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { position: 'top' },
        tooltip: {
          callbacks: {
            label: ctx => ` ${ctx.dataset.label}: ${ctx.parsed.y}`,
          },
        },
      },
      scales: {
        x: { grid: { display: false } },
        y: {
          beginAtZero: true,
          max: 150,
          ticks: { callback: v => v },
          grid: { color: 'rgba(0,0,0,0.05)' },
          title: { display: true, text: 'Index (White = 100)', color: '#94a3b8' },
        },
      },
    },
  });
}

// ── 4. Distress Screening — Horizontal Bar ──────────────────────────────────

function createDistressChart(activeRaces) {
  const ctx = document.getElementById('chartStage').getContext('2d');
  CHARTS.distress = new Chart(ctx, {
    type: 'bar',
    data: {
      labels: DISTRESS_SCREENING.categories,
      datasets: buildDatasetsSkipNull(DISTRESS_SCREENING, activeRaces),
    },
    options: {
      indexAxis: 'y',
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { position: 'top' },
        tooltip: {
          callbacks: {
            label: ctx => ctx.parsed.x != null ? ` ${ctx.dataset.label}: ${ctx.parsed.x}%` : '',
          },
        },
      },
      scales: {
        x: {
          beginAtZero: true,
          max: 55,
          ticks: { callback: v => v + '%' },
          grid: { color: 'rgba(0,0,0,0.05)' },
        },
        y: { grid: { display: false } },
      },
    },
  });
}

// ── 5. Unmet Needs — Hispanic Survivors — Horizontal Bar ────────────────────

function createNeedsChart(activeRaces) {
  const ctx = document.getElementById('chartUtilization').getContext('2d');
  const hispanicColor = RACES.hispanic.border;
  const hasHispanic = activeRaces.has('hispanic');
  CHARTS.needs = new Chart(ctx, {
    type: 'bar',
    data: {
      labels: UNMET_NEEDS.categories,
      datasets: hasHispanic ? [{
        label: 'Hispanic / Latino Survivors',
        data: UNMET_NEEDS.values.hispanic,
        backgroundColor: hispanicColor,
        borderColor: hispanicColor,
        borderWidth: 2,
        borderRadius: 4,
      }] : [],
    },
    options: {
      indexAxis: 'y',
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { position: 'top' },
        tooltip: {
          callbacks: {
            label: ctx => ` ${ctx.dataset.label}: ${ctx.parsed.x}%`,
          },
        },
      },
      scales: {
        x: {
          beginAtZero: true,
          max: 60,
          ticks: { callback: v => v + '%' },
          grid: { color: 'rgba(0,0,0,0.05)' },
          title: { display: true, text: '% with moderate-to-high unmet need', color: '#94a3b8' },
        },
        y: { grid: { display: false } },
      },
    },
  });
}

// ── Update All Charts ─────────────────────────────────────────────────────────

function updateAllCharts(activeRaces) {
  // Stage (CRC)
  CHARTS.stage.data.labels = raceLabels(activeRaces, STAGE_DIAGNOSIS);
  CHARTS.stage.data.datasets = buildStackedDatasets(STAGE_DIAGNOSIS, activeRaces);
  CHARTS.stage.update();

  // Trial enrollment
  CHARTS.trial.data.datasets = buildDatasets(TRIAL_ENROLLMENT, activeRaces);
  CHARTS.trial.update();

  // Symptom burden
  CHARTS.symptom.data.datasets = buildDatasets(SYMPTOM_BURDEN, activeRaces);
  CHARTS.symptom.update();

  // Distress screening
  CHARTS.distress.data.datasets = buildDatasetsSkipNull(DISTRESS_SCREENING, activeRaces);
  CHARTS.distress.update();

  // Unmet needs (Hispanic only)
  const hasHispanic = activeRaces.has('hispanic');
  CHARTS.needs.data.datasets = hasHispanic ? [{
    label: 'Hispanic / Latino Survivors',
    data: UNMET_NEEDS.values.hispanic,
    backgroundColor: RACES.hispanic.border,
    borderColor: RACES.hispanic.border,
    borderWidth: 2,
    borderRadius: 4,
  }] : [];
  CHARTS.needs.update();
}

// ── Init All Charts ───────────────────────────────────────────────────────────

function initCharts(activeRaces) {
  createStageChart(activeRaces);
  createTrialChart(activeRaces);
  createSymptomChart(activeRaces);
  createDistressChart(activeRaces);
  createNeedsChart(activeRaces);
}
