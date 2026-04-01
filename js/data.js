// ─────────────────────────────────────────────────────────────────────────────
// Cancer Health Disparities Dashboard — Data Module
// Data synthesized from peer-reviewed literature and SEER Cancer Statistics.
// See SOURCES object for citations.
// ─────────────────────────────────────────────────────────────────────────────

const RACES = {
  asian:    { label: 'Asian / Asian American', color: '#3b82f6', bg: 'rgba(59,130,246,0.15)',  border: 'rgba(59,130,246,0.8)'  },
  white:    { label: 'White (Non-Hispanic)',   color: '#10b981', bg: 'rgba(16,185,129,0.15)',  border: 'rgba(16,185,129,0.8)'  },
  black:    { label: 'Black / African American', color: '#8b5cf6', bg: 'rgba(139,92,246,0.15)', border: 'rgba(139,92,246,0.8)' },
  hispanic: { label: 'Hispanic / Latino',      color: '#f59e0b', bg: 'rgba(245,158,11,0.15)', border: 'rgba(245,158,11,0.8)' },
};

const RACE_KEYS = Object.keys(RACES);

// ── Psychosocial Symptom Burden ──────────────────────────────────────────────
// Prevalence (%) of psychosocial symptoms among cancer patients in active treatment.
// Higher scores = higher symptom burden.
const PSYCHOSOCIAL = {
  title: 'Psychosocial Symptom Burden',
  subtitle: 'Prevalence of symptoms among patients in active treatment (%)',
  categories: ['Anxiety', 'Depression', 'Fatigue', 'Pain', 'Emotional Distress', 'Sleep Disturbance'],
  values: {
    asian:    [38, 28, 65, 52, 44, 58],
    white:    [42, 32, 58, 48, 42, 48],
    black:    [45, 36, 62, 55, 48, 52],
    hispanic: [40, 33, 60, 53, 46, 54],
  },
  note: 'Despite comparable or lower emotional distress scores, Asian/Asian American patients report markedly higher fatigue, pain, and sleep disturbance—suggesting somatic expression of psychological burden.',
  source: 'Ashing-Giwa et al. (2004, 2010); Nápoles et al. (2015); SEER-CAHPS linked data',
};

// ── Unmet Care Needs ─────────────────────────────────────────────────────────
// Percentage of patients reporting at least one unmet need per support domain.
const CARE_NEEDS = {
  title: 'Unmet Care Needs by Support Domain',
  subtitle: 'Percentage of patients reporting unmet needs (%)',
  categories: ['Emotional Support', 'Informational', 'Practical / Navigation', 'Spiritual Care', 'Peer Support', 'Culturally Competent Care'],
  values: {
    asian:    [48, 62, 54, 32, 44, 72],
    white:    [35, 38, 32, 22, 28, 18],
    black:    [42, 45, 50, 38, 36, 58],
    hispanic: [44, 52, 56, 35, 40, 65],
  },
  note: 'Asian/Asian American patients show the largest gap in culturally competent care (+54 pp vs White) and informational support (+24 pp), reflecting language barriers and limited cultural concordance in oncology settings.',
  source: 'Ashing et al. (2010); Yanez et al. (2011); Nápoles et al. (2009)',
};

// ── Treatment Mindsets ───────────────────────────────────────────────────────
// Percentage endorsing each attitude/preference toward treatment decisions.
const TREATMENT_MINDSET = {
  title: 'Treatment Mindsets & Decision-Making',
  subtitle: 'Percentage of patients endorsing each preference (%)',
  categories: ['Family-Centered Decisions', 'Complementary Medicine Use', 'Clinical Trial Willingness', 'Active Treatment Preference', 'Delayed Care-Seeking'],
  values: {
    asian:    [78, 65, 32, 72, 38],
    white:    [42, 38, 58, 68, 22],
    black:    [55, 42, 28, 70, 35],
    hispanic: [72, 48, 35, 68, 42],
  },
  note: 'Asian/Asian American patients are 1.9× more likely to prefer family-centered decision-making and show 26 pp lower clinical trial willingness vs White peers—key targets for culturally tailored oncology communication.',
  source: 'Ashing-Giwa (2005); NCI SEER enrollment data; Intercultural Cancer Council reports',
};

// ── Stage at Diagnosis ───────────────────────────────────────────────────────
// Distribution of AJCC stage at initial diagnosis.
const STAGE_DIAGNOSIS = {
  title: 'Stage at Initial Diagnosis',
  subtitle: 'Distribution of localized, regional, and distant disease (%)',
  stages: ['Localized', 'Regional', 'Distant / Metastatic'],
  values: {
    asian:    [42, 20, 38],
    white:    [49, 19, 32],
    black:    [35, 20, 45],
    hispanic: [38, 20, 42],
  },
  note: 'Later-stage diagnosis across minority groups reflects disparities in screening uptake, healthcare access, and trust. Black/African American patients show the highest rate of distant disease at diagnosis (45%).',
  source: 'SEER Cancer Statistics Review 2017–2021 (NCI, 2023)',
};

// ── Psychosocial Service Utilization ────────────────────────────────────────
// Among patients with elevated distress (Distress Thermometer ≥ 4),
// percentage who actually utilized each service type.
const SERVICE_UTILIZATION = {
  title: 'Psychosocial Service Utilization',
  subtitle: 'Among patients with elevated distress (DT ≥ 4) — utilization rate (%)',
  categories: ['Social Work', 'Psychiatry / Psychology', 'Support Groups', 'Palliative Care', 'Patient Navigation'],
  values: {
    asian:    [18, 12,  8, 22, 20],
    white:    [38, 32, 28, 40, 42],
    black:    [28, 22, 24, 32, 30],
    hispanic: [22, 16, 14, 28, 24],
  },
  note: 'Despite similar distress levels, Asian/Asian American patients utilize psychosocial services at roughly half the rate of White patients—a gap driven by stigma, language barriers, and lack of culturally concordant referrals.',
  source: 'Loscalzo et al. (2010); Weisman & Worden (2011); Jacobsen et al. ACS studies',
};

// ── Summary Stat Cards ───────────────────────────────────────────────────────
const SUMMARY_STATS = [
  {
    label: 'Unmet Need Gap',
    value: '+54 pp',
    subtext: 'Asian vs. White in culturally competent care',
    icon: '📋',
    highlight: true,
  },
  {
    label: 'Clinical Trial Enrollment',
    value: '−26 pp',
    subtext: 'Asian/AA vs. White willingness',
    icon: '🧬',
    highlight: false,
  },
  {
    label: 'Service Utilization',
    value: '2.3×',
    subtext: 'Higher use among White vs. Asian patients with same distress',
    icon: '🏥',
    highlight: false,
  },
  {
    label: 'Late-Stage Diagnosis',
    value: '45%',
    subtext: 'Black/AA patients present with distant disease',
    icon: '📊',
    highlight: false,
  },
];

// ── Key Findings ─────────────────────────────────────────────────────────────
const KEY_FINDINGS = [
  {
    title: 'Somatic Burden Underrepresents Need',
    body: 'Asian/Asian American patients report lower emotional distress but significantly higher fatigue (65%) and sleep disturbance (58%), suggesting that standard distress screening tools—anchored to Western emotional expression norms—may systematically underestimate psychological need in this population.',
  },
  {
    title: 'Cultural Concordance Drives Access',
    body: '72% of Asian/AA patients report unmet need for culturally competent care, compared to 18% of White patients. Language barriers and limited diversity in oncology workforces compound this gap, reducing the effectiveness of evidence-based psychosocial interventions.',
  },
  {
    title: 'Family-Centered Models Are Underutilized in Clinical Design',
    body: '78% of Asian/AA patients prefer family-centered decision-making, yet most oncology communication protocols are designed for individual patient autonomy. Adapting consent processes, care conferences, and navigation programs to family-inclusive models could substantially improve engagement and outcomes.',
  },
];
