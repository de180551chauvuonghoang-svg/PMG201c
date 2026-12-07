const fs = require('fs');
let d = fs.readFileSync('js/data.js', 'utf8');
d = d.replace('⭐ ĐỀ ĐẶC BIỆT: 50 Câu Mẹo Nhớ Cụm Dễ Nhầm', '⭐ ĐỀ ĐẶC BIỆT: 55 Câu Mẹo Nhớ Cụm Dễ Nhầm');
d = d.replace('"totalQuestions": 50,', '"totalQuestions": 55,');
const extra = ['Cau_51.webp', 'Cau_52.webp', 'Cau_53.webp', 'Cau_54.webp', 'Cau_55.webp']
  .map(f => `        "${f}"`).join(',\n');
d = d.replace(
  /("id": "PMG201c_SPECIAL_TRICK_EXAM"[\s\S]*?"Cau_50\.webp")(\s*\])/,
  `$1,\n${extra}$2`
);
fs.writeFileSync('js/data.js', d, 'utf8');

eval(d.replace('const APP_DATA =', 'global.APP_DATA ='));
const fn = new Function(fs.readFileSync('js/fe_questions.js', 'utf8') + '; return { FE_QUESTIONS_TEXT, getFEQuestionText };');
const api = fn();
const exam = global.APP_DATA.feExams.find(e => e.id === 'PMG201c_SPECIAL_TRICK_EXAM');
const qs = api.FE_QUESTIONS_TEXT['PMG201c_SPECIAL_TRICK_EXAM'];
const missing = qs.filter(q => !q.disabled && !fs.existsSync('FE/' + q.imagePath));
console.log('Title:', exam.title, '| data.js total:', exam.totalQuestions, '| data.js len:', exam.questions.length, '| qs len:', qs.length, '| missingImgs:', missing.length);
