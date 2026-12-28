import { compare } from './compare.mjs';
const get = id => document.getElementById(id);
const before = get('before'), after = get('after');
function refresh() {
  const report = compare(before.value, after.value);
  get('download').hidden = !report;
  get('details').replaceChildren();
  get('result').textContent = report ? report.summary.join(' · ') : 'Enter both lists or try the sample to see the differences.';
  if (!report) return;
  for (const [label, ids] of report.groups) {
    if (!ids.length) continue;
    const detail = document.createElement('details');
    const title = document.createElement('summary');
    title.textContent = label + ' (' + ids.length + ')';
    const list = document.createElement('pre');
    list.textContent = ids.join('\n');
    detail.append(title, list);
    get('details').append(detail);
  }
}
before.addEventListener('input', refresh);
after.addEventListener('input', refresh);
get('sample').addEventListener('click', () => {
  before.value = 'order-01\norder-02\norder-03\norder-04\norder-05\norder-06';
  after.value = 'order-01\norder-02\norder-04\norder-04\norder-05\norder-07';
  refresh();
  get('result').scrollIntoView({block:'nearest'});
});
get('reset').addEventListener('click', () => {
  before.value = after.value = '';
  refresh();
  before.focus();
});
get('download').addEventListener('click', () => {
  const report = compare(before.value, after.value);
  if (!report) return;
  const text = [
    'Founden | Test import', '', ...report.summary, '',
    'Check the same snapshot in both places. Resolve missing, unexpected or repeated IDs.',
    'Repeat the import in the test copy. Compare IDs again and open one record to check its fields.',
    'Sign in as a different test user and confirm that private records stay private.',
    'Confirm the original remains available before considering a switch.',
  ].join('\n');
  const link = document.createElement('a');
  link.href = URL.createObjectURL(new Blob([text], {type:'text/plain;charset=utf-8'}));
  link.download = 'test-import-counts.txt';
  link.click();
  setTimeout(() => URL.revokeObjectURL(link.href), 0);
});
const builder = get('builder');
function chooseBuilder() {
  for (const p of document.querySelectorAll('[data-builder]')) p.hidden = p.dataset.builder !== builder.value;
  for (const id of ['brief','desktop']) {
    const link = get(id);
    const url = new URL(link.href);
    url.searchParams.set('utm_medium','tool');
    url.searchParams.set('utm_campaign','q1-record-check');
    url.searchParams.set('utm_content',builder.value);
    if (id === 'brief') url.searchParams.set('builder',builder.value);
    link.href = url.href;
  }
}
const requested = new URLSearchParams(location.search).get('builder');
if ([...builder.options].some(option => option.value === requested)) builder.value = requested;
builder.addEventListener('change',chooseBuilder);
chooseBuilder();
refresh();
