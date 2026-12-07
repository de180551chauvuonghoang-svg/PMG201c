const fs = require('fs');
const code = fs.readFileSync('js/fe_questions.js', 'utf8');
eval(code.replace('const FE_QUESTIONS_TEXT =', 'global.FE_QUESTIONS_TEXT ='));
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
  return (s || '')
    .toLowerCase()
    .replace(/^true or false[:,]?\s*/i, '')
    .replace(/[^a-z0-9\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

const tfMap = new Map();
EXAMS.forEach(eKey => {
  const qs = global.FE_QUESTIONS_TEXT[eKey] || [];
  const examMeta = global.APP_DATA.feExams.find(e => e.id === eKey);
  qs.forEach(q => {
    const opts = Object.values(q.options || {}).map(v => v.toLowerCase().trim());
    const isTF = opts.length === 2 && opts.some(v => v.startsWith('true')) && opts.some(v => v.startsWith('false'));
    if (!isTF) return;

    const nq = norm(q.question);
    const ansKey = (q.answer || [])[0];
    const ansVal = (q.options && q.options[ansKey]) || '';
    const isTrue = ansVal.toLowerCase().startsWith('true');

    if (!tfMap.has(nq)) {
      const imgFile = examMeta && examMeta.questions && examMeta.questions[q.number - 1];
      const imgPath = imgFile ? `${eKey}/${imgFile}` : '';
      tfMap.set(nq, {
        q,
        isTrue,
        sourceExam: eKey,
        sourceIndex: q.number,
        imagePath: imgPath,
        count: 0,
        exams: new Set()
      });
    }
    const item = tfMap.get(nq);
    if (!item.exams.has(eKey)) {
      item.exams.add(eKey);
      item.count++;
    }
  });
});

console.log('Total unique T/F across 22 exams:', tfMap.size);
const items = Array.from(tfMap.values());
console.log('TRUE:', items.filter(x => x.isTrue).length, '| FALSE:', items.filter(x => !x.isTrue).length);
const missingImgs = items.filter(x => !x.imagePath || !fs.existsSync('FE/' + x.imagePath));
console.log('Missing images:', missingImgs.length);
