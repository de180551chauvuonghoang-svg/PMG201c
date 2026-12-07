const fs = require('fs');
let d = fs.readFileSync('js/data.js', 'utf8');
d = d.replace('⭐ ĐỀ ĐẶC BIỆT: 55 Câu Mẹo Nhớ Cụm Dễ Nhầm', '⭐ ĐỀ ĐẶC BIỆT: 53 Câu Mẹo Nhớ Cụm Dễ Nhầm');
d = d.replace('"totalQuestions": 55,', '"totalQuestions": 53,');
d = d.replace(/,\s*"Cau_54\.webp",\s*"Cau_55\.webp"/, '');
fs.writeFileSync('js/data.js', d, 'utf8');

eval(d.replace('const APP_DATA =', 'global.APP_DATA ='));
const fn = new Function(fs.readFileSync('js/fe_questions.js', 'utf8') + '; return FE_QUESTIONS_TEXT;');
const db = fn();
const exam = global.APP_DATA.feExams.find(e => e.id === 'PMG201c_SPECIAL_TRICK_EXAM');
console.log('Title:', exam.title, '| data.js len:', exam.questions.length, '| fe_questions len:', db['PMG201c_SPECIAL_TRICK_EXAM'].length);
