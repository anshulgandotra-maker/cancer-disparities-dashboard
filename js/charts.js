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
    .filter(r => activeRaces.has(r))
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
  return stageData.stages.map((stage, i) => ({
    label: stage,
    data: RACE_KEYS.filter(r => activeRaces.has(r)).map(r => stageData.values[r][i]),
    backgroundColor: stageColors[i],
    borderWidth: 0,
    borderRadius: i === stageData.stages.length - 1 ? 4 : 0,
  }));
}

function raceLabels(activeRaces) {
  return RACE_KEYS.filter(r => activeRaces.has(r)).map(r => RACES[r].label);
}

// ── 1. Psychosocial Symptom Burden — Grouped Bar ─────────────────────────────

function createPsychosocialChart(activeRaces) {
  const ctx = document.getElementById('chartPsychosocial').getContext('2d');
  CHARTS.psychosocial = new Chart(ctx, {
    type: 'bar',
    data: {
      labels: PSYCHOSOCIAL.categories,
      datasets: buildDatasets(PSYCHOSOCIAL, activeRaces),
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
          max: 100,
          ticks: { callback: v => v + '%' },
          grid: { color: 'rgba(0,0,0,0.05)' },
          title: { display: true, text: 'Prevalence (%)', color: '#94a3b8' },
        },
      },
    },
  });
}

// ── 2. Unmet Care Needs — Radar ───────────────────────────────────────────────

function createCareNeedsChart(activeRaces) {
  const ctx = document.getElementById('chartCareNeeds').getContext('2d');
  CHARTS.careNeeds = new Chart(ctx, {
    type: 'radar',
    data: {
      labels: CARE_NEEDS.categories,
      datasets: RACE_KEYS
        .filter(r => activeRaces.has(r))
        .map(r => ({
          label: RACES[r].label,
          data: CARE_NEEDS.values[r],
          backgroundColor: RACES[r].bg,
          borderColor: RACES[r].border,
          borderWidth: 2,
          pointBackgroundColor: RACES[r].border,
          pointRadius: 3,
          fill: true,
        })),
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { position: 'bottom' },
        tooltip: {
          callbacks: {
            label: ctx => ` ${ctx.dataset.label}: ${ctx.parsed.r}%`,
          },
        },
      },
      scales: {
        r: {
          beginAtZero: true,
          max: 80,
          ticks: { stepSize: 20, callback: v => v + '%', backdropColor: 'transparent' },
          grid: { color: 'rgba(0,0,0,0.07)' },
          angleLines: { color: 'rgba(0,0,0,0.07)' },
          pointLabels: { font: { size: 11 }, color: '#475569' },
        },
      },
    },
  });
}

// ── 3. Treatment Mindsets — Horizontal Bar ────────────────────────────────────

function createTreatmentChart(activeRaces) {
  const ctx = document.getElementById('chartTreatment').getContext('2d');
  CHARTS.treatment = new Chart(ctx, {
    type: 'bar',
    data: {
      labels: TREATMENT_MINDSET.categories,
      datasets: buildDatasets(TREATMENT_MINDSET, activeRaces),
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
          max: 100,
          ticks: { callback: v => v + '%' },
          grid: { color: 'rgba(0,0,0,0.05)' },
          title: { display: true, text: '% Endorsing', color: '#94a3b8' },
        },
        y: { grid: { display: false } },
      },
    },
  });
}

// ── 4. Stage at Diagnosis — Stacked Bar ──────────────────────────────────────

function createStageChart(activeRaces) {
  const ctx = document.getElementById('chartStage').getContext('2d');
  CHARTS.stage = new Chart(ctx, {
    type: 'bar',
    data: {
      labels: raceLabels(activeRaces),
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

// ── 5. Service Utilization — Grouped Bar ─────────────────────────────────────

function createUtilizationChart(activeRaces) {
  const ctx = document.getElementById('chartUtilization').getContext('2d');
  CHARTS.utilization = new Chart(ctx, {
    type: 'bar',
    data: {
      labels: SERVICE_UTILIZATION.categories,
      datasets: buildDatasets(SERVICE_UTILIZATION, activeRaces),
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
          max: 60,
          ticks: { callback: v => v + '%' },
          grid: { color: 'rgba(0,0,0,0.05)' },
          title: { display: true, text: 'Utilization Rate (%)', color: '#94a3b8' },
        },
      },
    },
  });
}

// ── Update All Charts ─────────────────────────────────────────────────────────

function updateAllCharts(activeRaces) {
  // Psychosocial
  CHARTS.psychosocial.data.datasets = buildDatasets(PSYCHOSOCIAL, activeRaces);
  CHARTS.psychosocial.update();

  // Care Needs
  CHARTS.careNeeds.data.datasets = RACE_KEYS
    .filter(r => activeRaces.has(r))
    .map(r => ({
      label: RACES[r].label,
      data: CARE_NEEDS.values[r],
      backgroundColor: RACES[r].bg,
      borderColor: RACES[r].border,
      borderWidth: 2,
      pointBackgroundColor: RACES[r].border,
      pointRadius: 3,
      fill: true,
    }));
  CHARTS.careNeeds.update();

  // Treatment
  CHARTS.treatment.data.datasets = buildDatasets(TREATMENT_MINDSET, activeRaces);
  CHARTS.treatment.update();

  // Stage (labels change with race selection)
  CHARTS.stage.data.labels = raceLabels(activeRaces);
  CHARTS.stage.data.datasets = buildStackedDatasets(STAGE_DIAGNOSIS, activeRaces);
  CHARTS.stage.update();

  // Utilization
  CHARTS.utilization.data.datasets = buildDatasets(SERVICE_UTILIZATION, activeRaces);
  CHARTS.utilization.update();
}

// ── Init All Charts ───────────────────────────────────────────────────────────

function initCharts(activeRaces) {
  createPsychosocialChart(activeRaces);
  createCareNeedsChart(activeRaces);
  createTreatmentChart(activeRaces);
  createStageChart(activeRaces);
  createUtilizationChart(activeRaces);
}
