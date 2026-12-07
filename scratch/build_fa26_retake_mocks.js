const fs = require('fs');
let feCode = fs.readFileSync('js/fe_questions.js', 'utf8');
const fn = new Function(feCode + '; return FE_QUESTIONS_TEXT;');
const db = fn();
let dataCode = fs.readFileSync('js/data.js', 'utf8');
eval(dataCode.replace('const APP_DATA =', 'global.APP_DATA ='));

const EXAMS = [
  'PMG201c_SP26_RE_6506', 'PMG201c_SP26_FE_6358', 'PMG201c_SU26_FE_7251',
  'PMG201c_SU26_FEHCM_7269', 'PMG201c_SU26_RE_7305', 'PMG201c_FA25_FE_5632',
  'PMG201c_FA25_RE_5711', 'PMG201c_SU25_FE_4759', 'PMG201c_SU25_RE_4834',
  'PMG201c_SP2025_FE_3814', 'PMG201c_SP2025_C2FE_3821', 'PMG201c_SP2025_RE_3866',
  'PMG201c_FA2024_FE_3127', 'PMG201c_FA2024_RE_3167', 'PMG201c_SU2024_1_2527',
  'PMG201c_SU2024_2_2575', 'PMG201c_FESP24_1814', 'PMG201c_RESP24_1862',
  'PMG201c_FE_FA2023_1189', 'PMG201_TE2_SU2023_676', 'PMG201c_FE_SU2023_646'
];

function norm(s) {
  return (s || '').toLowerCase().replace(/[^a-z0-9\s]/g, ' ').replace(/\s+/g, ' ').trim();
}

const fa26Set = new Set((db['PMG201c_FA26_FE_228696'] || []).map(q => norm(q.question)));

// Collect unique pool of questions from 21 exams (excluding FA26_FE_228696 so RE tests fresh/retake variants!)
const poolMap = new Map();
EXAMS.forEach(eKey => {
  const examMeta = global.APP_DATA.feExams.find(e => e.id === eKey);
  (db[eKey] || []).forEach(q => {
    const nq = norm(q.question);
    if (fa26Set.has(nq)) return; // skip exact duplicates of FA26 FE so retake feels like real retake!
    const imgFile = examMeta && examMeta.questions && examMeta.questions[q.number - 1];
    const imgPath = imgFile ? `${eKey}/${imgFile}` : '';
    if (!imgPath || !fs.existsSync('FE/' + imgPath)) return;

    if (!poolMap.has(nq)) {
      poolMap.set(nq, {
        q,
        nq,
        sourceExam: eKey,
        sourceIndex: q.number,
        imagePath: imgPath,
        count: 0,
        exams: new Set()
      });
    }
    const item = poolMap.get(nq);
    if (!item.exams.has(eKey)) {
      item.exams.add(eKey);
      item.count++;
    }
  });
});

// Classify by topic/chapter for Kiểu 1
function classify(item) {
  const ql = item.q.question.toLowerCase();
  if (ql.includes('build a new fence') || ql.includes('status chart')) return 'evm_chart';
  if (ql.includes('earned value') || ql.includes('cpi') || ql.includes('spi') || ql.includes('estimate to completion') || ql.includes('schedule variance') || ql.includes('cost variance')) return 'evm_formula';
  if (ql.includes('charter') || ql.includes('initiated') || ql.includes('integrator') || ql.includes('process group') || ql.includes('projectized') || ql.includes('functional organization') || ql.includes('matrix') || ql.includes('lessons learned') || ql.includes('authority') || ql.includes('influence') || ql.includes('business need')) return 'init_org';
  if (ql.includes('scope') || ql.includes('wbs') || ql.includes('deliverable') || ql.includes('work package')) return 'scope';
  if (ql.includes('schedule') || ql.includes('duration') || ql.includes('critical path') || ql.includes('float') || ql.includes('forward pass') || ql.includes('backward pass') || ql.includes('fast tracking') || ql.includes('crashing') || ql.includes('early start') || ql.includes('early finish') || ql.includes('late finish') || ql.includes('late start') || ql.includes('dependency') || ql.includes('milestone') || ql.includes('pert') || ql.includes('estimating') || ql.includes('bottom-up') || ql.includes('top-down') || ql.includes('parametric') || ql.includes('analogous') || ql.includes('predecessor') || ql.includes('successor') || ql.includes('relationship')) return 'schedule_est';
  if (ql.includes('quality') || ql.includes('process improvement') || ql.includes('cost baseline') || ql.includes('project budget') || ql.includes('management reserve') || ql.includes('s-curve') || ql.includes('pad the estimate') || ql.includes('cost management')) return 'cost_quality';
  if (ql.includes('conflict') || ql.includes('human resource') || ql.includes('raci') || ql.includes('ram') || ql.includes('communication') || ql.includes('downward') || ql.includes('upward') || ql.includes('performance reporting') || ql.includes('sender') || ql.includes('staff')) return 'hr_comm';
  if (ql.includes('risk') || ql.includes('stakeholder') || ql.includes('threat') || ql.includes('opportunity') || ql.includes('power/interest') || ql.includes('rbs')) return 'risk_stakeholder';
  return 'other';
}

const pool = Array.from(poolMap.values()).sort((a, b) => b.count - a.count);
const used = new Set();

function pick(cats, n, preferTF = null) {
  const res = [];
  for (const item of pool) {
    if (res.length >= n) break;
    if (used.has(item.nq)) continue;
    const c = classify(item);
    if (!cats.includes(c)) continue;
    const opts = Object.values(item.q.options || {}).map(v => v.toLowerCase().trim());
    const isTF = opts.length === 2 && opts.some(v => v.startsWith('true')) && opts.some(v => v.startsWith('false'));
    if (preferTF !== null && isTF !== preferTF) continue;
    used.add(item.nq);
    res.push(item);
  }
  return res;
}

// Build Mock 1 (Kiểu 1: Theo trình tự chương giống SP26 RE / SU26 RE / SU26 FEHCM)
const m1_initScope = [
  ...pick(['init_org'], 5),
  ...pick(['scope'], 5)
];
const m1_sched = pick(['schedule_est'], 10);
const m1_costQual = pick(['cost_quality'], 10);
const m1_hrComm = pick(['hr_comm'], 10);
const m1_riskStake = pick(['risk_stakeholder'], 8);
const m1_evmChart = pick(['evm_chart'], 1);
const m1_evmFormula = pick(['evm_formula'], 1);

let mock1Items = [
  ...m1_initScope,
  ...m1_sched,
  ...m1_costQual,
  ...m1_hrComm,
  ...m1_riskStake
];
// Top up to 48 if any bucket fell short
if (mock1Items.length < 48) {
  mock1Items.push(...pick(['init_org', 'scope', 'schedule_est', 'cost_quality', 'hr_comm', 'risk_stakeholder', 'other'], 48 - mock1Items.length));
}
mock1Items = mock1Items.slice(0, 48);
mock1Items.push(...m1_evmChart, ...m1_evmFormula);

// Build Mock 2 (Kiểu 2: Xáo trộn ngẫu nhiên giống SP26 FE / FA26 FE, giữ EVM chart ở Q49)
const m2_evmChart = pick(['evm_chart'], 1);
const m2_tf = pick(['init_org', 'scope', 'schedule_est', 'cost_quality', 'hr_comm', 'risk_stakeholder', 'evm_formula', 'other'], 16, true);
const m2_mc = pick(['init_org', 'scope', 'schedule_est', 'cost_quality', 'hr_comm', 'risk_stakeholder', 'evm_formula', 'other'], 33, false);

let mock2Pool = [...m2_tf, ...m2_mc];
if (mock2Pool.length < 49) {
  mock2Pool.push(...pick(['init_org', 'scope', 'schedule_est', 'cost_quality', 'hr_comm', 'risk_stakeholder', 'evm_formula', 'other'], 49 - mock2Pool.length));
}
// Deterministic shuffle for Mock 2 (seeded)
let seed = 20261207;
function rand() {
  seed = (seed * 1664525 + 1013904223) % 4294967296;
  return seed / 4294967296;
}
for (let i = mock2Pool.length - 1; i > 0; i--) {
  const j = Math.floor(rand() * (i + 1));
  [mock2Pool[i], mock2Pool[j]] = [mock2Pool[j], mock2Pool[i]];
}
const mock2Items = [
  ...mock2Pool.slice(0, 48),
  ...m2_evmChart,
  mock2Pool[48]
];

function formatExam(items) {
  return items.map((item, idx) => {
    const orig = item.q;
    const examDisplay = item.sourceExam.replace('PMG201c_', '').replace('PMG201_', '').replace(/_/g, ' ');
    return {
      number: idx + 1,
      type: orig.type || 'single',
      instruction: orig.instruction || '(Choose 1 answer)',
      question: orig.question,
      options: orig.options,
      answer: orig.answer,
      explanation: `${orig.explanation ? orig.explanation + '\n' : ''}• Nguồn đề: ${examDisplay} (Câu ${item.sourceIndex})`,
      imagePath: item.imagePath,
      sourceExam: item.sourceExam,
      sourceIndex: item.sourceIndex
    };
  });
}

const mock1Qs = formatExam(mock1Items);
const mock2Qs = formatExam(mock2Items);

db['PMG201c_FA26_RE_MOCK_1'] = mock1Qs;
db['PMG201c_FA26_RE_MOCK_2'] = mock2Qs;

const headerEnd = feCode.indexOf('const FE_QUESTIONS_TEXT =');
const footerStart = feCode.indexOf('\nfunction getFEQuestionText');
const newFe = feCode.slice(0, headerEnd) +
  'const FE_QUESTIONS_TEXT = ' +
  JSON.stringify(db, null, 2) +
  ';\n' +
  feCode.slice(footerStart);
fs.writeFileSync('js/fe_questions.js', newFe, 'utf8');

// Add both to js/data.js right after PMG201c_FA26_FE_228696
const targetMarker = '    {\n      "id": "PMG201c_FE_SU2023_646",';
const targetMarkerCRLF = '    {\r\n      "id": "PMG201c_FE_SU2023_646",';

function makeDataEntry(id, title, qs) {
  const qFiles = qs.map(q => `        "${q.imagePath}"`).join(',\n');
  return `    {
      "id": "${id}",
      "title": "${title}",
      "folder": "FE",
      "totalQuestions": ${qs.length},
      "questions": [
${qFiles}
      ]
    }`;
}

if (!dataCode.includes('"PMG201c_FA26_RE_MOCK_1"')) {
  const block = makeDataEntry('PMG201c_FA26_RE_MOCK_1', '🎯 FA26 RE DỰ ĐOÁN - Kiểu 1 (Theo Chương)', mock1Qs) +
    ',\n' +
    makeDataEntry('PMG201c_FA26_RE_MOCK_2', '🔀 FA26 RE DỰ ĐOÁN - Kiểu 2 (Xáo Trộn)', mock2Qs) +
    ',\n';
  if (dataCode.includes(targetMarker)) {
    dataCode = dataCode.replace(targetMarker, block + targetMarker);
  } else if (dataCode.includes(targetMarkerCRLF)) {
    dataCode = dataCode.replace(targetMarkerCRLF, block.replace(/\n/g, '\r\n') + targetMarkerCRLF);
  } else {
    throw new Error('Could not find insertion marker in js/data.js');
  }
  fs.writeFileSync('js/data.js', dataCode, 'utf8');
}

console.log(`Built Mock 1 (${mock1Qs.length} Qs) and Mock 2 (${mock2Qs.length} Qs) with 0 overlap with FA26_FE and 0 overlap with each other.`);
