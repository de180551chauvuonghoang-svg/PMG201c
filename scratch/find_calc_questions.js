const fs = require('fs');
const code = fs.readFileSync('js/fe_questions.js', 'utf8');
const fn = new Function(code + '; return FE_QUESTIONS_TEXT;');
const db = fn();
eval(fs.readFileSync('js/data.js', 'utf8').replace('const APP_DATA =', 'global.APP_DATA ='));

const EXAMS = [
  'PMG201c_FA26_FE_228696',
  'PMG201c_SP26_FE_6358', 'PMG201c_SP26_RE_6506', 'PMG201c_SU26_FE_7251',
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

const calcMap = new Map();

EXAMS.forEach(eKey => {
  const examMeta = global.APP_DATA.feExams.find(e => e.id === eKey);
  (db[eKey] || []).forEach(q => {
    const opts = Object.values(q.options || {});
    if (opts.length <= 2) return; // skip T/F
    const ql = (q.question || '').toLowerCase();
    const ol = opts.join(' ').toLowerCase();

    const isCalc =
      ql.includes('calculate') ||
      ql.includes('compute') ||
      ql.includes('how many communication channels') ||
      ql.includes('critical path') ||
      ql.includes('pert') ||
      ql.includes('expected cost') ||
      ql.includes('expected duration') ||
      ql.includes('status chart') ||
      ql.includes('build a new fence') ||
      ql.includes('spi') ||
      ql.includes('cpi') ||
      ql.includes('formula') ||
      ql.includes('early finish') ||
      ql.includes('early start') ||
      ql.includes('late finish') ||
      ql.includes('late start') ||
      /\$\d+/.test(ol) ||
      /^\d+$/.test((q.options[q.answer[0]] || '').trim());

    if (!isCalc) return;
    // Exclude pure conceptual questions that happen to mention critical path / spi / formula? Let's inspect all!
    const nq = norm(q.question);
    if (!calcMap.has(nq)) {
      const imgFile = examMeta && examMeta.questions && examMeta.questions[q.number - 1];
      calcMap.set(nq, {
        q,
        sourceExam: eKey,
        sourceIndex: q.number,
        imagePath: imgFile ? `${eKey}/${imgFile}` : '',
        count: 0,
        exams: new Set()
      });
    }
    const item = calcMap.get(nq);
    if (!item.exams.has(eKey)) {
      item.exams.add(eKey);
      item.count++;
    }
  });
});

console.log('Total candidate calc questions:', calcMap.size);
Array.from(calcMap.values()).forEach((item, i) => {
  const ans = (item.q.answer || []).map(a => `${a}: ${item.q.options[a]}`).join(' | ');
  console.log(`${i+1}. (${item.count}/22) [${item.sourceExam} Q${item.sourceIndex}] ${item.q.question.slice(0, 115)} -> ANS: ${ans}`);
});
