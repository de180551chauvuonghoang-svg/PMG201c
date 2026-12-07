const fs = require('fs');

let feCode = fs.readFileSync('js/fe_questions.js', 'utf8');
const fn = new Function(feCode + '; return FE_QUESTIONS_TEXT;');
const db = fn();

const falseQs = db['PMG201c_ALL_FALSE'] || [];
if (falseQs.length !== 47) {
  throw new Error(`Expected 47 FALSE questions, got ${falseQs.length}`);
}

// Ordered rules matching the 3 groups
const RULES = [
  // Nhóm 1: Từ khóa ngắn 1-2 chữ
  { group: 'Nhóm 1: Từ khóa ngắn 1–2 chữ', kw: 'definitely', match: q => q.includes('definitely') },
  { group: 'Nhóm 1: Từ khóa ngắn 1–2 chữ', kw: 'himself/herself', match: q => q.includes('himself/herself') },
  { group: 'Nhóm 1: Từ khóa ngắn 1–2 chữ', kw: 'undefined', match: q => q.includes('undefined start and finish') },
  { group: 'Nhóm 1: Từ khóa ngắn 1–2 chữ', kw: 'one-time', match: q => q.includes('one-time process') },
  { group: 'Nhóm 1: Từ khóa ngắn 1–2 chữ', kw: 'shortest path', match: q => q.includes('shortest path') },
  { group: 'Nhóm 1: Từ khóa ngắn 1–2 chữ', kw: 'pad the estimate', match: q => q.includes('pad the estimate') },
  { group: 'Nhóm 1: Từ khóa ngắn 1–2 chữ', kw: 'already completed', match: q => q.includes('already completed') },
  { group: 'Nhóm 1: Từ khóa ngắn 1–2 chữ', kw: 'reduce their value', match: q => q.includes('reduce their value') },
  { group: 'Nhóm 1: Từ khóa ngắn 1–2 chữ', kw: 'good achievements', match: q => q.includes('good achievements') },
  { group: 'Nhóm 1: Từ khóa ngắn 1–2 chữ', kw: 'lack of creativity', match: q => q.includes('lack of creativity') },
  { group: 'Nhóm 1: Từ khóa ngắn 1–2 chữ', kw: 'cannot be included', match: q => q.includes('cannot be included') },
  { group: 'Nhóm 1: Từ khóa ngắn 1–2 chữ', kw: 'not readily quantifiable', match: q => q.includes('not readily quantifiable') },
  { group: 'Nhóm 1: Từ khóa ngắn 1–2 chữ', kw: 'only refers', match: q => q.includes('only refers') },
  { group: 'Nhóm 1: Từ khóa ngắn 1–2 chữ', kw: 'just by', match: q => q.includes('just by the project manager') },
  { group: 'Nhóm 1: Từ khóa ngắn 1–2 chữ', kw: 'managers only', match: q => q.includes('project managers only') },
  { group: 'Nhóm 1: Từ khóa ngắn 1–2 chữ', kw: 'only the Cost Baseline', match: q => q.includes('only the cost baseline') },

  // Nhóm 2: Cụm đầu câu 100% FALSE
  { group: 'Nhóm 2: Cụm đầu câu 100% FALSE', kw: 'Project Sponsor is responsible', match: q => q.includes('project sponsor is responsible') },
  { group: 'Nhóm 2: Cụm đầu câu 100% FALSE', kw: 'Influence means', match: q => q.includes('influence means') },
  { group: 'Nhóm 2: Cụm đầu câu 100% FALSE', kw: 'always a bad thing', match: q => q.includes('always a bad thing') },
  { group: 'Nhóm 2: Cụm đầu câu 100% FALSE', kw: 'always be the functional', match: q => q.includes('always be the functional') },
  { group: 'Nhóm 2: Cụm đầu câu 100% FALSE', kw: 'always be the projectized', match: q => q.includes('always be the projectized') },
  { group: 'Nhóm 2: Cụm đầu câu 100% FALSE', kw: 'never assigned to the project full time', match: q => q.includes('never assigned to the project full time') },
  { group: 'Nhóm 2: Cụm đầu câu 100% FALSE', kw: "doesn't always need to know", match: q => q.includes("doesn't always need to know") },
  { group: 'Nhóm 2: Cụm đầu câu 100% FALSE', kw: 'proper process and authority', match: q => q.includes('proper process and authority') },
  { group: 'Nhóm 2: Cụm đầu câu 100% FALSE', kw: 'not include his management tasks', match: q => q.includes('not include his management tasks') },
  { group: 'Nhóm 2: Cụm đầu câu 100% FALSE', kw: 'who will not be impacted', match: q => q.includes('who will not be impacted') },
  { group: 'Nhóm 2: Cụm đầu câu 100% FALSE', kw: 'maximize the likelihood and impact of negative', match: q => q.includes('maximize the likelihood and impact of negative') },
  { group: 'Nhóm 2: Cụm đầu câu 100% FALSE', kw: 'positive risk is a threat', match: q => q.includes('positive risk is a threat') },
  { group: 'Nhóm 2: Cụm đầu câu 100% FALSE', kw: 'sender is responsible to provide feedback', match: q => q.includes('sender is responsible to provide feedback') },

  // Nhóm 3: Cụm keyword Đảo Vế
  { group: 'Nhóm 3: Cụm keyword Đảo Vế (EVM)', kw: 'Earned value integrates ... quality', match: q => q.includes('earned value integrates') && q.includes('quality') },
  { group: 'Nhóm 3: Cụm keyword Đảo Vế (Quality)', kw: 'Product quality + processes', match: q => q.includes('product quality focuses on the project management processes') },
  { group: 'Nhóm 3: Cụm keyword Đảo Vế (Quality)', kw: 'Project quality + goods and services', match: q => q.includes('project quality focuses on the goods and services') },
  { group: 'Nhóm 3: Cụm keyword Đảo Vế (Quality)', kw: 'quality assurance + eliminate causes', match: q => q.includes('quality assurance') && q.includes('eliminate causes') },
  { group: 'Nhóm 3: Cụm keyword Đảo Vế (Quality)', kw: 'quality assurance + quality assurance manager', match: q => q.includes('quality assurance is to work with a quality assurance manager') },
  { group: 'Nhóm 3: Cụm keyword Đảo Vế (Quality)', kw: 'quality control + applying the planned', match: q => q.includes('quality control') && q.includes('applying the planned') },
  { group: 'Nhóm 3: Cụm keyword Đảo Vế (Tiến độ)', kw: 'Forward Pass + critical path', match: q => q.includes('forward pass') && q.includes('critical path') },
  { group: 'Nhóm 3: Cụm keyword Đảo Vế (Tiến độ)', kw: 'Backward Pass + total duration', match: q => q.includes('backward pass') && q.includes('total duration') },
  { group: 'Nhóm 3: Cụm keyword Đảo Vế (Tiến độ)', kw: 'Fast Tracking + add more resources', match: q => q.includes('fast tracking') && q.includes('add more resources') },
  { group: 'Nhóm 3: Cụm keyword Đảo Vế (Tiến độ)', kw: 'Fast Tracking + not often true if using Crashing', match: q => q.includes('fast tracking approach, but that is not often true if using crashing') },
  { group: 'Nhóm 3: Cụm keyword Đảo Vế (Chi phí)', kw: 'Cost Baseline = Activity Cost Estimates (thiếu Contingency)', match: q => q.includes('cost baseline is equal to the total of activity cost estimates.') },
  { group: 'Nhóm 3: Cụm keyword Đảo Vế (Ước tính)', kw: 'top-down estimating + detail is available', match: q => q.includes('top-down estimating') && q.includes('detail is available') },
  { group: 'Nhóm 3: Cụm keyword Đảo Vế (Ước tính)', kw: 'top-down estimating + uncertain', match: q => q.includes('top-down estimating') && q.includes('uncertain') },
  { group: 'Nhóm 3: Cụm keyword Đảo Vế (Rủi ro)', kw: 'identification of risks + stakeholder register', match: q => q.includes('identification of risks is the stakeholder register') },
  { group: 'Nhóm 3: Cụm keyword Đảo Vế (Rủi ro)', kw: 'input ... is risk register', match: q => q.includes('identification of risks is risk register') }
];

const used = new Set();
const reordered = [];

RULES.forEach(rule => {
  falseQs.forEach((q, idx) => {
    if (used.has(idx)) return;
    if (rule.match(q.question.toLowerCase())) {
      used.add(idx);
      const newNum = reordered.length + 1;
      // Prepend group + unique keyword into explanation
      const oldExp = q.explanation || '';
      const cleanOld = oldExp.replace(/^🏷️ \[.*?\]\n?/m, '');
      reordered.push({
        ...q,
        number: newNum,
        explanation: `🏷️ [${rule.group}] • Keyword nhận diện: "${rule.kw}"\n${cleanOld}`
      });
    }
  });
});

// Safety check if any left
falseQs.forEach((q, idx) => {
  if (!used.has(idx)) {
    console.warn('Unmatched question appended at end:', q.question);
    reordered.push({ ...q, number: reordered.length + 1 });
  }
});

if (reordered.length !== 47) {
  throw new Error(`Reordered length mismatch: ${reordered.length}`);
}

db['PMG201c_ALL_FALSE'] = reordered;

const headerEnd = feCode.indexOf('const FE_QUESTIONS_TEXT =');
const footerStart = feCode.indexOf('\nfunction getFEQuestionText');
const newFeContent = feCode.slice(0, headerEnd) +
  'const FE_QUESTIONS_TEXT = ' +
  JSON.stringify(db, null, 2) +
  ';\n' +
  feCode.slice(footerStart);
fs.writeFileSync('js/fe_questions.js', newFeContent, 'utf8');

// Update questions array in js/data.js for PMG201c_ALL_FALSE
let dataCode = fs.readFileSync('js/data.js', 'utf8');
const startMarker = '"id": "PMG201c_ALL_FALSE"';
const sIdx = dataCode.indexOf(startMarker);
const qArrStart = dataCode.indexOf('"questions": [', sIdx);
const qArrEnd = dataCode.indexOf(']', qArrStart);
const newQArr = '"questions": [\n' + reordered.map(q => `        "${q.imagePath}"`).join(',\n') + '\n      ]';
dataCode = dataCode.slice(0, qArrStart) + newQArr + dataCode.slice(qArrEnd + 1);
fs.writeFileSync('js/data.js', dataCode, 'utf8');

console.log('Reordered 47 FALSE questions successfully:');
reordered.forEach(q => {
  const firstLine = q.explanation.split('\n')[0];
  console.log(`  Câu ${q.number}: ${firstLine}`);
});
