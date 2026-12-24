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
})();
