// ─────────────────────────────────────────────────────────────────────────────
// Cancer Health Disparities Dashboard — Data Module
// All values sourced directly from peer-reviewed publications and SEER data.
// Each data object includes its primary citation.
// ─────────────────────────────────────────────────────────────────────────────

const RACES = {
  asian:    { label: 'Asian / Pacific Islander', color: '#3b82f6', bg: 'rgba(59,130,246,0.15)',  border: 'rgba(59,130,246,0.8)'  },
  white:    { label: 'White (Non-Hispanic)',      color: '#10b981', bg: 'rgba(16,185,129,0.15)',  border: 'rgba(16,185,129,0.8)'  },
  black:    { label: 'Black / African American',  color: '#8b5cf6', bg: 'rgba(139,92,246,0.15)', border: 'rgba(139,92,246,0.8)' },
  hispanic: { label: 'Hispanic / Latino',         color: '#f59e0b', bg: 'rgba(245,158,11,0.15)', border: 'rgba(245,158,11,0.8)' },
};

const RACE_KEYS = Object.keys(RACES);

// ── 1. Colorectal Cancer Stage at Diagnosis ────────────────────────────────
// SEER 17 registries, 2015–2019, ages 50–74, N = 371,227 cases.
// Percentages are of all diagnosed cases (remainder is unstaged, ~3–4%).
const STAGE_DIAGNOSIS = {
  title: 'Colorectal Cancer — Stage at Diagnosis',
  subtitle: 'Distribution of localized, regional, and distant disease (%, SEER 2015–2019)',
  stages: ['Localized', 'Regional', 'Distant'],
  values: {
    white:    [40.3, 36.0, 20.7],
    black:    [37.6, 33.5, 25.8],
    asian:    [38.4, 38.7, 19.0],
    hispanic: [37.6, 37.6, 20.6],
  },
  note: 'Black patients had the highest proportion of distant-stage colorectal cancer (25.8%), 5.1 percentage points above White patients. Asian/PI patients had the lowest distant-stage rate (19.0%) but the highest regional-stage rate (38.7%).',
  source: 'Fang et al., "Who, where, when: CRC disparities by race and ethnicity, subsite, and stage," Cancer 2023 (PMC10358189). Data: SEER 17, 2015–2019.',
};

// ── 2. Clinical Trial Enrollment by Cancer Type ─────────────────────────────
// N = 50,411 patients, January 2017 – June 2022.
// Asian/PI excluded from analysis due to small sample size.
const TRIAL_ENROLLMENT = {
  title: 'Clinical Trial Enrollment by Cancer Type',
  subtitle: 'Participation rate among eligible patients (%, 2017–2022)',
  categories: ['Lung (NSCLC)', 'Breast (met.)', 'Colorectal (met.)', 'Myeloma', 'Pancreatic (met.)'],
  values: {
    white:    [7.5, 6.3, 6.8, 6.1, 9.8],
    black:    [3.9, 4.3, 5.0, 4.8, 5.1],
    hispanic: [5.8, 3.2, 3.5, 4.0, 4.8],
    // asian: excluded from study due to small sample size
  },
  note: 'Black and Latinx patients enrolled at roughly half the rate of White patients across all five cancer types. The disparity widened during COVID-19: Black enrollment dropped from 5.3% (2017–2019) to 3.3% (2020–2022).',
  source: 'Loree et al., JAMA Network Open 2023 (PMC10362465). N = 50,411. Note: Asian/PI excluded due to insufficient sample size.',
};

// ── 3. Relative Symptom Burden ──────────────────────────────────────────────
// ESAS-r-CSS scores in routine oncology care, N = 5,798.
// Values are rate ratios relative to White patients (= 100 index).
// Statistically significant findings marked in note.
const SYMPTOM_BURDEN = {
  title: 'Relative Symptom Burden',
  subtitle: 'Index vs. White reference group (White = 100), ESAS-r-CSS',
  categories: ['Total Symptom Burden', 'Severe Symptom Count'],
  values: {
    white:    [100, 100],
    black:    [111, 124],
    asian:    [85, 79],
    hispanic: [100, 100],
  },
  note: 'Black patients reported 11% higher total symptom burden (p = .016) and 24% more severe symptoms (p = .0006) compared to White patients. Asian patients trended lower (−15% total, −21% severe) but did not reach statistical significance (p ≈ .08). Hispanic ethnicity showed no significant difference.',
  source: 'Hernandez et al., Psycho-Oncology / Cancer Reports 2022 (PMC8955049). N = 5,798; ESAS-r-CSS, 2015–2018.',
};

// ── 4. Distress Screening Rates ─────────────────────────────────────────────
// Lung and ovarian cancer survivors, N = 2,258.
// Percentage with documented distress screening in medical record.
const DISTRESS_SCREENING = {
  title: 'Distress Screening Rates',
  subtitle: 'Percentage of survivors with documented distress screening (%)',
  categories: ['Screened for Distress', 'Declined Further Services*'],
  values: {
    white:    [46, 9.7],
    black:    [47, 31.5],
    asian:    [39, null],
    hispanic: [36, null],
  },
  note: 'Hispanic (36%) and Asian/PI (39%) survivors were screened at lower rates than White (46%) and Black (47%) survivors. Among those screened positive, Black survivors were 3× more likely to decline further psychosocial services (31.5% vs. 9.7% for White). *Service decline data available only for Black and White groups.',
  source: 'Libert et al., JCO Oncology Practice 2023 (PMC9835932). N = 2,258 lung and ovarian cancer survivors.',
};

// ── 5. Unmet Supportive Care Needs — Hispanic Survivors ─────────────────────
// N = 288, breast/prostate/colorectal cancer survivors.
// Percentage with ≥1 moderate-to-high unmet need per CaSUN domain.
const UNMET_NEEDS = {
  title: 'Unmet Needs — Hispanic Cancer Survivors',
  subtitle: 'Patients with ≥1 moderate-to-high unmet need by domain (%, CaSUN)',
  categories: ['Psychological', 'Health System / Info', 'Sexuality', 'Physical / Daily Living', 'Patient Care / Support'],
  values: {
    hispanic: [49.3, 36.8, 29.2, 19.4, 19.4],
  },
  note: 'Nearly half (49.3%) of Hispanic survivors reported unmet psychological needs. The most prevalent individual needs: fear of metastasis (32.6%), concern for close others (31.3%), inability to do previous activities (29.2%). Separately, Nápoles et al. (2015) found >80% of Asian American/PI survivors reported at least one unmet need across 3.9 domains on average.',
  source: 'Moreno et al., Supportive Care in Cancer 2019 (PMC6386634). N = 288; breast, prostate, colorectal. AAPI reference: Nápoles et al., J Cancer Education 2015 (PMID 26621507).',
};

// ── Summary Stat Cards ───────────────────────────────────────────────────────
const SUMMARY_STATS = [
  {
    label: 'Late-Stage CRC Gap',
    value: '+5.1 pp',
    subtext: 'Black vs. White distant-stage colorectal cancer (SEER 2015–2019)',
    highlight: true,
  },
  {
    label: 'Clinical Trial Gap',
    value: '−2.8 pp',
    subtext: 'Black vs. White enrollment across 5 cancer types (Loree 2023)',
    highlight: false,
  },
  {
    label: 'Severe Symptom Burden',
    value: '+24%',
    subtext: 'Black vs. White severe symptom count (Hernandez 2022)',
    highlight: false,
  },
  {
    label: 'Unmet Psychological Need',
    value: '49.3%',
    subtext: 'Hispanic survivors with moderate-to-high unmet need (Moreno 2019)',
    highlight: false,
  },
];

// ── Key Findings ─────────────────────────────────────────────────────────────
const KEY_FINDINGS = [
  {
    title: 'Black Patients Bear Disproportionate Symptom Burden',
    body: 'In routine oncology care (N = 5,798), Black patients reported 24% more severe symptoms than White patients after adjusting for demographics, cancer type, and disease status. This disparity suggests that standard symptom management protocols may not adequately address the needs of Black cancer patients.',
  },
  {
    title: 'Distress Screening Misses Minority Patients',
    body: 'Hispanic (36%) and Asian/PI (39%) survivors were screened for distress at lower rates than White (46%) and Black (47%) survivors. Even when screened, Black survivors declined further services at 3× the rate of White survivors (31.5% vs. 9.7%), indicating that screening alone does not ensure equitable access to psychosocial care.',
  },
  {
    title: 'Clinical Trial Disparities Worsened During COVID-19',
    body: 'Black patient trial enrollment dropped from 5.3% (2017–2019) to 3.3% (2020–2022), a 38% decline. Across all cancer types studied, Black and Latinx patients enrolled at roughly half the rate of White patients, limiting the generalizability of treatment evidence to diverse populations.',
  },
];
