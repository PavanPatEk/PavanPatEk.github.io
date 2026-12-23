// Shared leaderboard for Runaway Raccoon. Used by the game and by the homepage.
// Scores live in a free Firebase (Cloud Firestore) database, one entry per player name.
(() => {
  const id = (window.RUNAWAY_PROJECT_ID || '').trim();
  const path = `projects/${id}/databases/(default)/documents`;
  const api = `https://firestore.googleapis.com/v1/${path}`;
  const keyOf = name => name.toLowerCase().replace(/ /g, '-');
  const read = d => ({ name: d.fields?.name?.stringValue ?? '?', score: Number(d.fields?.score?.integerValue ?? 0) });
  const post = (url, body) => fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body), signal: AbortSignal.timeout?.(8000) });

  // Highest scores first
  async function top(count = 10) {
    const r = await post(`${api}:runQuery`, { structuredQuery: {
      from: [{ collectionId: 'scores' }],
      orderBy: [{ field: { fieldPath: 'score' }, direction: 'DESCENDING' }],
      limit: count } });
    if (!r.ok) throw new Error('Leaderboard read failed: ' + r.status);
    return (await r.json()).filter(x => x.document).map(x => read(x.document));
  }

  // Saves a run. The database only accepts it if it beats that name's old score.
  async function submit(name, score, metres, doughnuts) {
    const n = v => ({ integerValue: String(v) }), key = keyOf(name);
    const r = await post(`${api}:commit`, { writes: [{ update: { name: `${path}/scores/${key}`,
      fields: { name: { stringValue: name }, score: n(score), metres: n(metres), doughnuts: n(doughnuts) } } }] });
    if (r.ok) return 'saved';
    if (r.status === 403) {
      const old = await fetch(`${api}/scores/${encodeURIComponent(key)}`);
      if (old.ok && read(await old.json()).score >= score) return 'kept';
    }
    throw new Error('Leaderboard save failed: ' + r.status);
  }

  if (id) window.RunawayScores = { top, submit };

  // Homepage: fills <div id="runaway-leaderboard"></div>
  const box = document.getElementById('runaway-leaderboard');
  if (!box) return;
  const say = t => { const p = document.createElement('p'); p.textContent = t; box.replaceChildren(p); };
  if (!id) return say('Leaderboard coming soon.');
  say('Loading scores…');
  top(10).then(rows => {
    if (!rows.length) return say('No scores yet. Be the first!');
    const list = document.createElement('ol');
    list.style.cssText = 'list-style:none;margin:0;padding:0;max-width:460px';
    rows.forEach((row, i) => {
      const li = document.createElement('li');
      li.style.cssText = 'display:flex;gap:14px;padding:8px 0;border-bottom:1px solid #add8e633;font-size:1.1rem';
      [`${i + 1}`, row.name, row.score.toLocaleString('en-US')].forEach((t, k) => {
        const s = document.createElement('span'); s.textContent = t;
        s.style.cssText = ['width:1.6em;font-weight:700', 'flex:1;overflow-wrap:anywhere', 'font-weight:700'][k];
        li.append(s);
      });
      list.append(li);
    });
    box.replaceChildren(list);
  }).catch(() => say('The leaderboard is not loading right now. Try again later.'));
})();
