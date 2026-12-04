/**
 * BIM Intelligence Platform (BIM-1) — measured evidence shown on the case study.
 *
 * Keep every figure here so the page can be updated in one place when new evidence
 * (e.g. the CP4 held-out evaluation) is available. Only enter results that were
 * actually measured; never planned or estimated values.
 */

export const bimEvidenceCutoff = '4 December 2026';

/* ---------------------------------------------------------------- Viewer benchmark */

export interface BenchmarkMetric {
  label: string;
  unit: string;
  /** Short text for the improvement, e.g. "59% lower". */
  change: string;
  thatOpen: number;
  ifcLite: number;
  /** Number formatting for the value labels. */
  decimals?: number;
}

export const viewerBenchmark = {
  engines: {
    thatOpen: { name: 'That Open Components + Fragments', short: 'That Open' },
    ifcLite: { name: 'ifc-lite', short: 'ifc-lite' },
  },
  fixture: '73 MB IFC model',
  modelCount: 10,
  modelRange: '0.4–73 MB',
  environment: 'Headless Chromium with SwiftShader software WebGL',
  metrics: [
    { label: 'Loading time', unit: 's', change: '59% lower', thatOpen: 9.3, ifcLite: 22.7, decimals: 1 },
    { label: 'Reported browser memory', unit: 'MB', change: '74% lower', thatOpen: 113, ifcLite: 428 },
    { label: 'Draw calls per frame', unit: '', change: '99.1% fewer', thatOpen: 259, ifcLite: 29566 },
  ] satisfies BenchmarkMetric[],
};

/* ------------------------------------------------------------- Development milestones */

export interface Milestone {
  version: string;
  title: string;
  /** Optional state chip. Only for versions whose state is verified. */
  state?: string;
}

export const bimMilestones: Milestone[] = [
  { version: 'v0.1.0', title: 'Viewer benchmark' },
  { version: 'v0.2.0', title: 'Backend, ingestion & versioning' },
  { version: 'v0.2.1', title: 'Security & reliability' },
  { version: 'v0.3.0', title: 'Construction management & DevOps' },
  { version: 'v0.4.0', title: 'Logistics', state: 'Tagged release' },
  { version: 'v0.5.0', title: 'CP2 AI assistant', state: 'Development branch' },
];

/* ------------------------------------------------------------------- AI evaluation */

export interface EvalCheck {
  label: string;
  passed: number;
  total: number;
  /** What the denominator counts. */
  unit: string;
}

export const aiEvaluation = {
  title: 'CP2 development run',
  /** Distinct checks with different denominators — not one score over all cases. */
  checks: [
    { label: 'Authorization', passed: 66, total: 66, unit: 'checks' },
    { label: 'Injection', passed: 19, total: 19, unit: 'checks' },
    { label: 'Grounding', passed: 71, total: 74, unit: 'checks' },
    { label: 'Factual', passed: 10, total: 11, unit: 'checks' },
    { label: 'Semantic', passed: 10, total: 14, unit: 'checks' },
  ] satisfies EvalCheck[],
  overall: { label: 'Overall', passed: 49, total: 58, unit: 'cases' } satisfies EvalCheck,
  latency: { median: '6.1 s', max: '24.6 s' },
  conditions: [
    { label: 'Model', value: 'Qwen/Qwen3.5-9B, served locally with vLLM · temperature 0.7 · thinking disabled' },
    { label: 'Data', value: 'Synthetic Riverside Clinic project · 58 development cases, 63 turns' },
    { label: 'Limits', value: 'Up to 6 model calls and 10 tool calls per case · 60 s deadline' },
    { label: 'Hardware', value: 'NVIDIA RTX PRO 4500 Blackwell (32,623 MiB VRAM)' },
  ],
};

/* ---------------------------------------------------------------- Automated tests */

export const automatedTests = {
  total: '1,158',
  suites: '1,072 backend · 46 viewer unit · 4 comparator · 36 browser end-to-end',
  exclusions: 'One browser test skipped and three backend tests deselected in CI.',
};
