const fs = require('fs');
const vm = require('vm');

const dataJsPath = 'js/data.js';
const feJsPath = 'js/fe_questions.js';

const ctx = {};
const dataJs = fs.readFileSync(dataJsPath, 'utf8');
const feJs = fs.readFileSync(feJsPath, 'utf8');
vm.runInNewContext(dataJs + '\n' + feJs + '\nthis.APP_DATA = APP_DATA; this.FE_QUESTIONS_TEXT = FE_QUESTIONS_TEXT;', ctx);

const norm = s => (s || '').toLowerCase().replace(/^true or false:\s*/i, '').replace(/[^a-z0-9]+/g, ' ').trim();

const studied = new Set();
[
  'PMG201c_SPECIAL_TRICK_EXAM',
  'PMG201c_ALL_FALSE',
  'PMG201c_ALL_CALC',
  'PMG201c_FA26_FE_228696',
  'PMG201c_SP26_FE_6358',
  'PMG201c_SP26_RE_6506',
  'PMG201c_SU26_FEHCM_7269',
  'PMG201c_SU26_RE_7305',
  'PMG201c_SU26_FE_7251',
  'PMG201c_FE_SU2023_646',
  'PMG201c_SU25_FE_4759',
  'PMG201c_SP2025_C2FE_3821',
  'PMG201c_FA2024_RE_3167'
].forEach(id => (ctx.FE_QUESTIONS_TEXT[id] || []).forEach(q => studied.add(norm(q.question))));

// Put 2025 first (SU25_RE_4834, FA25_FE_5632), then 2024 & 2023 (FESP24_1814, RESP24_1862, TE2_SU2023_676, FE_FA2023_1189)
const targetExams = [
  'PMG201c_SU25_RE_4834',
  'PMG201c_FA25_FE_5632',
  'PMG201c_FESP24_1814',
  'PMG201c_RESP24_1862',
  'PMG201_TE2_SU2023_676',
  'PMG201c_FE_FA2023_1189'
];

const pickedQs = [];
const pickedPaths = [];

targetExams.forEach(examId => {
  const examData = ctx.APP_DATA.feExams.find(e => e.id === examId);
  const qs = ctx.FE_QUESTIONS_TEXT[examId] || [];
  qs.forEach(q => {
    const k = norm(q.question);
    if (!k || studied.has(k)) return;
    studied.add(k);
    const imgFile = examData.questions[q.number - 1];
    const relPath = `${examId}/${imgFile}`;
    if (!fs.existsSync(`FE/${relPath}`)) throw new Error(`Missing FE/${relPath}`);
    const cloned = JSON.parse(JSON.stringify(q));
    cloned.number = pickedQs.length + 1;
    cloned.imagePath = relPath;
    cloned.sourceExam = examId;
    cloned.sourceIndex = q.number;
    const origExpl = (cloned.explanation || '').trim();
    cloned.explanation = (origExpl ? origExpl + '\n' : '') + `• Nguồn đề gốc: ${examId} (Câu ${q.number})`;
    pickedQs.push(cloned);
    pickedPaths.push(relPath);
  });
});

console.log(`Extracted ${pickedQs.length} unique new questions from the 6 exams!`);
pickedQs.forEach(q => console.log(`  Q${String(q.number).padStart(2)} [${q.sourceExam}#${q.sourceIndex}] -> ${q.question.slice(0, 80)}`));

const EXAM_ID = 'PMG201c_EXTRA_NEW_POOL';
const newExamObj = {
  id: EXAM_ID,
  title: `💎 ĐỀ VÉT TINH HOA: ${pickedQs.length} Câu Mới Các Năm (2023–2025)`,
  folder: 'FE',
  totalQuestions: pickedQs.length,
  questions: pickedPaths
};

// Update js/data.js (insert right after PMG201c_ALL_CALC, or replace if exists)
const formattedEntry = JSON.stringify(newExamObj, null, 6)
  .split('\n')
  .map((line, i) => (i === 0 ? line : '    ' + line))
  .join('\n');

let updatedDataJs = dataJs;
if (updatedDataJs.includes(`"${EXAM_ID}"`)) {
  throw new Error('PMG201c_EXTRA_NEW_POOL already exists in js/data.js');
}
updatedDataJs = updatedDataJs.replace(
  /(\{\s*"id":\s*"PMG201c_ALL_CALC"[\s\S]*?"questions":\s*\[[\s\S]*?\]\s*\})/,
  (_, p1) => `${p1},\n    ${formattedEntry}`
);
if (updatedDataJs === dataJs) throw new Error('Failed to insert in js/data.js');
fs.writeFileSync(dataJsPath, updatedDataJs, 'utf8');

// Update js/fe_questions.js (insert right after PMG201c_ALL_CALC)
const serializedQs = JSON.stringify(pickedQs, null, 4);
const updatedFeJs = feJs.replace(
  /("PMG201c_ALL_CALC":\s*\[[\s\S]*?\])(\s*,\s*\n\s*"PMG201c_FA26_RE_MOCK_1")/,
  (_, p1, p2) => `${p1},\n  "${EXAM_ID}": ${serializedQs}${p2}`
);
if (updatedFeJs === feJs) throw new Error('Failed to insert in js/fe_questions.js');
fs.writeFileSync(feJsPath, updatedFeJs, 'utf8');

console.log('Successfully added PMG201c_EXTRA_NEW_POOL!');
