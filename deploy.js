/**
 * PMG201c 1-Click Fast Deploy Script
 * - Kiem tra cu phap JS tranh loi truoc khi day len mang
 * - Tu dong nang cache ?v=... trong index.html de may khac khong bi cache cu
 * - Git add, commit, push len GitHub Pages
 */
const fs = require('fs');
const vm = require('vm');
const { execSync } = require('child_process');

function run(cmd) {
  return execSync(cmd, { stdio: 'inherit' });
}

console.log('1. Kiem tra cu phap JS...');
execSync('node -c js/app.js', { stdio: 'inherit' });
vm.runInNewContext(
  fs.readFileSync('js/data.js', 'utf8') + '\n' + fs.readFileSync('js/fe_questions.js', 'utf8'),
  {}
);
console.log('   -> Cu phap OK!');

const now = new Date();
const pad = n => String(n).padStart(2, '0');
const ver = `${now.getFullYear()}${pad(now.getMonth() + 1)}${pad(now.getDate())}.${pad(now.getHours())}${pad(now.getMinutes())}`;

console.log(`2. Cap nhat cache-buster index.html -> ?v=${ver}...`);
let html = fs.readFileSync('index.html', 'utf8');
html = html.replace(/(href="css\/style\.css\?v=)[^"]+"/g, `$1${ver}"`);
html = html.replace(/(src="js\/(?:data|fe_questions|app)\.js\?v=)[^"]+"/g, `$1${ver}"`);
fs.writeFileSync('index.html', html, 'utf8');

const msg = process.argv.slice(2).join(' ').trim() || `Quick deploy ${ver}`;

console.log('3. Day code len GitHub...');
run('git add -A');
try {
  execSync('git diff --cached --quiet');
  console.log('   -> Khong co thay doi moi nao de deploy.');
} catch {
  run(`git commit -m "${msg.replace(/"/g, '\\"')}"`);
  run('git push');
  console.log('======================================================');
  console.log(' DEPLOY THANH CONG!');
  console.log(' Link hoc chung (GitHub Pages, cap nhat sau ~20-30s):');
  console.log(' https://de180551chauvuonghoang-svg.github.io/PMG201c/');
  console.log('======================================================');
}
