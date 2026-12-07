const fs = require('fs');
const code = fs.readFileSync('js/fe_questions.js', 'utf8');
eval(code.replace('const FE_QUESTIONS_TEXT =', 'global.FE_QUESTIONS_TEXT ='));

const EXAMS = [
  'PMG201c_FE_SU2023_646', 'PMG201_TE2_SU2023_676', 'PMG201c_FE_FA2023_1189',
  'PMG201c_FESP24_1814', 'PMG201c_RESP24_1862', 'PMG201c_SU2024_1_2527',
  'PMG201c_SU2024_2_2575', 'PMG201c_FA2024_FE_3127', 'PMG201c_FA2024_RE_3167',
  'PMG201c_SP2025_FE_3814', 'PMG201c_SP2025_C2FE_3821', 'PMG201c_SP2025_RE_3866',
  'PMG201c_SU25_FE_4759', 'PMG201c_SU25_RE_4834', 'PMG201c_FA25_FE_5632',
  'PMG201c_FA25_RE_5711', 'PMG201c_SP26_FE_6358', 'PMG201c_SP26_RE_6506',
  'PMG201c_SU26_FE_7251', 'PMG201c_SU26_FEHCM_7269', 'PMG201c_SU26_RE_7305'
];

function norm(s) {
  return (s || '').toLowerCase().replace(/[^a-z0-9\s]/g, ' ').replace(/\s+/g, ' ').trim();
}

const tfMap = new Map();
EXAMS.forEach(eKey => {
  const qs = global.FE_QUESTIONS_TEXT[eKey] || [];
  qs.forEach(q => {
    const opts = Object.values(q.options || {}).map(v => v.toLowerCase().trim());
    const isTF = opts.length === 2 && opts.some(v => v.startsWith('true')) && opts.some(v => v.startsWith('false'));
    if (!isTF && !(q.question || '').toLowerCase().includes('true or false')) return;

    const nq = norm(q.question);
    const ansKey = (q.answer || [])[0];
    const ansVal = (q.options && q.options[ansKey]) || '';
    const isTrue = ansVal.toLowerCase().startsWith('true');

    if (!tfMap.has(nq)) {
      tfMap.set(nq, { q: q.question, ans: isTrue ? 'TRUE' : 'FALSE', count: 0, exams: new Set() });
    }
    const item = tfMap.get(nq);
    if (!item.exams.has(eKey)) {
      item.exams.add(eKey);
      item.count++;
    }
  });
});

const all = Array.from(tfMap.values());
const falses = all.filter(x => x.ans === 'FALSE').sort((a, b) => b.count - a.count);
const trues = all.filter(x => x.ans === 'TRUE');

console.log(`=== ALL ${falses.length} FALSE QUESTIONS (sorted by frequency) ===`);
falses.forEach((f, i) => {
  const body = f.q.replace(/^True or False[:,]?\s*/i, '');
  const firstWords = body.split(' ').slice(0, 6).join(' ');
  const normPrefix = norm(body).split(' ').slice(0, 4).join(' ');
  const trueMatches = trues.filter(t => {
    const tb = norm(t.q.replace(/^True or False[:,]?\s*/i, ''));
    return tb.startsWith(normPrefix);
  }).length;
  console.log(`${i+1}. (${f.count}/21) [Trùng đầu câu ở TRUE: ${trueMatches}] ${body}`);
});
