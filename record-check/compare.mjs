function tally(text) {
  const counts = new Map();
  let rows = 0;
  for (const line of text.split(/\r\n|\n|\r/)) {
    const id = line.trim();
    if (!id) continue;
    counts.set(id, (counts.get(id) ?? 0) + 1);
    rows++;
  }
  return { counts, rows };
}

export function compare(before, after) {
  const a = tally(before), b = tally(after);
  if (!a.rows || !b.rows) return null;
  const absent = (from, inList) => [...from.keys()].filter(id => !inList.has(id));
  const repeated = list => [...list].filter(([, n]) => n > 1).map(([id, n]) => id + ' (' + n + ' rows)');
  const groups = [
    ['Missing IDs', absent(a.counts, b.counts)],
    ['Unexpected IDs', absent(b.counts, a.counts)],
    ['Repeated IDs in original', repeated(a.counts)],
    ['Repeated IDs after import', repeated(b.counts)],
  ];
  const matched = groups.every(([, ids]) => !ids.length);
  const summary = [
    matched ? 'Every ID appears once on each side.' : 'Review the differences.',
    'Original rows: ' + a.rows,
    'Imported rows: ' + b.rows,
    ...groups.map(([label, ids]) => label + ': ' + ids.length),
  ];
  return { matched, summary, groups };
}
