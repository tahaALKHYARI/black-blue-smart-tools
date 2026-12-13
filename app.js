const $ = id => document.getElementById(id);
const num = id => Number($(id).value);
const money = n => Number.isFinite(n) ? '$' + n.toLocaleString('en-US',{minimumFractionDigits:2,maximumFractionDigits:2}) : '—';

document.querySelectorAll('.tab').forEach(btn => btn.addEventListener('click', () => {
  document.querySelectorAll('.tab').forEach(x => x.classList.remove('active'));
  document.querySelectorAll('.tool').forEach(x => x.classList.remove('active'));
  btn.classList.add('active');
  $(btn.dataset.tool).classList.add('active');
}));

$('riskBtn').addEventListener('click', () => {
  const balance = num('riskBalance'), pct = num('riskPercent');
  $('riskResult').textContent = balance >= 0 && pct >= 0 && pct <= 100 ? money(balance*pct/100) : 'تحقق من القيم';
});
$('positionBtn').addEventListener('click', () => {
  const risk = num('posRisk'), loss = num('posLoss');
  $('positionResult').textContent = risk >= 0 && loss > 0 ? (risk/loss).toLocaleString('en-US',{maximumFractionDigits:4}) + ' وحدات' : 'تحقق من القيم';
});
$('percentBtn').addEventListener('click', () => {
  const part = num('part'), whole = num('whole');
  $('percentResult').textContent = whole !== 0 ? (part/whole*100).toLocaleString('en-US',{maximumFractionDigits:4})+'%' : 'لا يمكن القسمة على صفر';
});
$('compoundBtn').addEventListener('click', () => {
  const initial = num('initial'), rate = num('rate'), periods = num('periods');
  const result = initial * Math.pow(1+rate/100,periods);
  $('compoundResult').textContent = initial >= 0 && periods >= 0 && Number.isInteger(periods) && Number.isFinite(result) ? money(result) : 'تحقق من القيم';
});
