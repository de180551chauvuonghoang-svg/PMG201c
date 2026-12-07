const fs = require('fs');
const code = fs.readFileSync('js/fe_questions.js', 'utf8');
eval(code.replace('const FE_QUESTIONS_TEXT =', 'global.FE_QUESTIONS_TEXT ='));

const EXAMS = [
  { key: 'PMG201c_FE_SU2023_646', label: 'SU23_FE', year: 2023 },
  { key: 'PMG201_TE2_SU2023_676', label: 'SU23_TE2', year: 2023 },
  { key: 'PMG201c_FE_FA2023_1189', label: 'FA23_FE', year: 2023 },
  { key: 'PMG201c_FESP24_1814', label: 'SP24_FE', year: 2024 },
  { key: 'PMG201c_RESP24_1862', label: 'SP24_RE', year: 2024 },
  { key: 'PMG201c_SU2024_1_2527', label: 'SU24_FE1', year: 2024 },
  { key: 'PMG201c_SU2024_2_2575', label: 'SU24_FE2', year: 2024 },
  { key: 'PMG201c_FA2024_FE_3127', label: 'FA24_FE', year: 2024 },
  { key: 'PMG201c_FA2024_RE_3167', label: 'FA24_RE', year: 2024 },
  { key: 'PMG201c_SP2025_FE_3814', label: 'SP25_FE', year: 2025 },
  { key: 'PMG201c_SP2025_C2FE_3821', label: 'SP25_C2FE', year: 2025 },
  { key: 'PMG201c_SP2025_RE_3866', label: 'SP25_RE', year: 2025 },
  { key: 'PMG201c_SU25_FE_4759', label: 'SU25_FE', year: 2025 },
  { key: 'PMG201c_SU25_RE_4834', label: 'SU25_RE', year: 2025 },
  { key: 'PMG201c_FA25_FE_5632', label: 'FA25_FE', year: 2025 },
  { key: 'PMG201c_FA25_RE_5711', label: 'FA25_RE', year: 2025 },
  { key: 'PMG201c_SP26_FE_6358', label: 'SP26_FE', year: 2026 },
  { key: 'PMG201c_SP26_RE_6506', label: 'SP26_RE', year: 2026 },
  { key: 'PMG201c_SU26_FE_7251', label: 'SU26_FE', year: 2026 },
  { key: 'PMG201c_SU26_FEHCM_7269', label: 'SU26_HCM', year: 2026 },
  { key: 'PMG201c_SU26_RE_7305', label: 'SU26_RE', year: 2026 },
];

const FA26_KEYS = [
  { n: 1, kind: 'MC', keys: ['three types of matrix organizations'] },
  { n: 2, kind: 'TF', keys: ['forward pass is used through the activities to determine the critical path'] },
  { n: 3, kind: 'TF', keys: ['project is defined as being unique and temporary', 'expected output'] },
  { n: 4, kind: 'MC', keys: ['best describes a project management plan'] },
  { n: 5, kind: 'MC', keys: ['three components of the triple constraints'] },
  { n: 6, kind: 'MC', keys: ['working in a matrix organization to complete her project'] },
  { n: 7, kind: 'MC', keys: ['schedule performance index (spi) is greater than 1'] },
  { n: 8, kind: 'MC', keys: ['sponsor has just signed the project charter'] },
  { n: 9, kind: 'TF', keys: ['fast tracking is the approach to re-plan the work', 'overlapping'] },
  { n: 10, kind: 'TF', keys: ['during quality control is to implement the quality management plan'] },
  { n: 11, kind: 'MC2', keys: ['cost can be either direct or indirect'] },
  { n: 12, kind: 'MC', keys: ['running two weeks behind schedule'] },
  { n: 13, kind: 'MC', keys: ['pert', 'expected cost (ce)'] },
  { n: 14, kind: 'MC', keys: ['correct view of conflict'] },
  { n: 15, kind: 'TF', keys: ['product quality focuses on the goods and services'] },
  { n: 16, kind: 'MC', keys: ['two team members disagree on how to solve a project issue'] },
  { n: 17, kind: 'TF', keys: ['process improvement plan is a component', 'reduce their value'] },
  { n: 18, kind: 'MC', keys: ['not the major source of conflict'] },
  { n: 19, kind: 'MC', keys: ['not the approaches to conflict'] },
  { n: 20, kind: 'MC', keys: ['raci', 'those responsible persons are'] },
  { n: 21, kind: 'MC', keys: ['compute the schedule performance index (spi) by applying'] },
  { n: 22, kind: 'MC', keys: ['beginning to staff your project'] },
  { n: 23, kind: 'MC', keys: ['scope creep results in all of the followings'] },
  { n: 24, kind: 'MC', keys: ['five developers and a communicator', 'channels increased'] },
  { n: 25, kind: 'TF', keys: ['authority means you have the right to apply resources'] },
  { n: 26, kind: 'TF', keys: ['effective project communication management creates a bridge'] },
  { n: 27, kind: 'MC', keys: ['part of the project management process is the project scope statement created'] },
  { n: 28, kind: 'MC', keys: ['definition of a stakeholder includes'] },
  { n: 29, kind: 'MC', keys: ['develop online modules', '100% completed before', 'review online modules'] },
  { n: 30, kind: 'MC', keys: ['high interest and high power then as the project manager you'] },
  { n: 31, kind: 'MC', keys: ['five engagement levels of stakeholders'] },
  { n: 32, kind: 'MC', keys: ['broken down into small pieces', 'how far to decompose'] },
  { n: 33, kind: 'MC', keys: ['stakeholder register should not contain'] },
  { n: 34, kind: 'MC', keys: ['status review meetings', 'which report is not preferred'] },
  { n: 35, kind: 'MC', keys: ['calculate late finish (lf) and late start (ls) perform a'] },
  { n: 36, kind: 'TF', keys: ['once you plan for managing risks, you are not finished'] },
  { n: 37, kind: 'MC', keys: ['response you choose is to share a risk'] },
  { n: 38, kind: 'MC', keys: ['network diagram can be used to'] },
  { n: 39, kind: 'MC', keys: ['lateral communication is communication'] },
  { n: 40, kind: 'MC', keys: ['regarding management and contingency reserves'] },
  { n: 41, kind: 'TF', keys: ['positive risk is an opportunity; a negative risk is a threat'] },
  { n: 42, kind: 'MC', keys: ['negative risk has a high likelihood of occurring'] },
  { n: 43, kind: 'MC', keys: ['it system expansion for a new branch office'] },
  { n: 44, kind: 'MC', keys: ['action should not include in the scope management plan'] },
  { n: 45, kind: 'TF', keys: ['performing quality assurance within the context of a project involves applying'] },
  { n: 46, kind: 'MC', keys: ['wbs is used to derive all but one'] },
  { n: 47, kind: 'MC', keys: ['not against it, but did not seem to be particularly interested'] },
  { n: 48, kind: 'MC', keys: ['discipline of quality management complements', 'both recognize the importance of'] },
  { n: 49, kind: 'MC', keys: ['build a new fence', 'calculate project current pv'] },
  { n: 50, kind: 'TF', keys: ['term resources only refers to people'] },
];

const specialNorms = new Set(
  (global.FE_QUESTIONS_TEXT['PMG201c_SPECIAL_TRICK_EXAM'] || [])
    .filter(q => !q.disabled)
    .map(q => (q.question || '').toLowerCase())
);

let matchedCount = 0;
const yearHits = { 2023: 0, 2024: 0, 2025: 0, 2026: 0 };
const examHits = {};
EXAMS.forEach(e => examHits[e.label] = 0);
const unmatched = [];
let tfMatched = 0, tfTotal = 0;
let mcMatched = 0, mcTotal = 0;
let specialHits = 0;

FA26_KEYS.forEach(item => {
  if (item.kind === 'TF') tfTotal++; else mcTotal++;
  const foundIn = [];
  let inSpecial = false;

  EXAMS.forEach(e => {
    const qs = global.FE_QUESTIONS_TEXT[e.key] || [];
    const hit = qs.find(q => {
      const ql = (q.question || '').toLowerCase().replace(/\s+/g, ' ');
      return item.keys.every(k => ql.includes(k));
    });
    if (hit) {
      foundIn.push({ label: e.label, year: e.year, num: hit.number });
      examHits[e.label]++;
    }
  });

  for (const sq of specialNorms) {
    if (item.keys.every(k => sq.replace(/\s+/g, ' ').includes(k))) {
      inSpecial = true;
      break;
    }
  }
  if (inSpecial) specialHits++;

  if (foundIn.length > 0) {
    matchedCount++;
    if (item.kind === 'TF') tfMatched++; else mcMatched++;
    const years = new Set(foundIn.map(x => x.year));
    years.forEach(y => yearHits[y]++);
    console.log(`Q${item.n} [${item.kind}]${inSpecial ? ' [ĐỀ ĐẶC BIỆT]' : ''}: TRÙNG ${foundIn.length}/21 đề -> ${foundIn.map(x => x.label).join(', ')}`);
  } else {
    unmatched.push(item);
    console.log(`Q${item.n} [${item.kind}]: CHƯA THẤY TRONG BANK (${item.keys.join(' + ')})`);
  }
});

console.log('\n=== TỔNG KẾT ===');
console.log(`Tổng số câu trùng đề cũ: ${matchedCount}/50 (${matchedCount * 2}%)`);
console.log(`Câu mới chưa từng có trong 21 đề: ${unmatched.length}/50 (${unmatched.length * 2}%)`);
console.log(`Theo dạng: True/False trùng ${tfMatched}/${tfTotal} (${Math.round(tfMatched/tfTotal*100)}%) | Multiple Choice trùng ${mcMatched}/${mcTotal} (${Math.round(mcMatched/mcTotal*100)}%)`);
console.log(`Trùng Đề Đặc Biệt (50 câu mẹo): ${specialHits}/50 câu`);
console.log('Trùng theo năm (số câu của FA26 từng xuất hiện trong năm đó):', yearHits);
console.log('Top đề cũ trùng nhiều nhất với FA26:');
Object.entries(examHits).sort((a, b) => b[1] - a[1]).forEach(([lbl, cnt]) => {
  console.log(`  - ${lbl}: ${cnt}/50 câu (${cnt * 2}%)`);
});
