const fs = require('node:fs');
const {releaseEntries, compileRelease, readPublishedDocuments} = require('./content.cjs');

function planBackfill(release, docs, proposals) {
  if (!Array.isArray(proposals)) throw new Error('The proposed answer file must contain a changes array.');
  const selected = new Map(releaseEntries(release).map(row => [row.id, row]));
  const before = new Map(docs.map(doc => [doc._id, doc]));
  const changed = new Set();
  return proposals.map(proposal => {
    const row = selected.get(proposal?.id);
    const doc = before.get(proposal?.id);
    if (!row || !doc || changed.has(row.id)) throw new Error('Unknown, unavailable, or duplicate backfill document.');
    changed.add(row.id);
    const fields = {answerQuestion: proposal.answerQuestion, directAnswer: proposal.directAnswer};
    if (Object.values(fields).some(value => typeof value !== 'string' || !value.trim())) {
      throw new Error('Each answer proposal must include a question and answer.');
    }
    const nextDoc = {...doc, ...fields};
    const projection = compileRelease({routes: [row]}, [nextDoc]).pages[0];
    return {
      documentId: row.id, locale: row.locale, route: row.path,
      passesPublicAnswerGate: projection?.answerKind === 'reviewed',
      fields: Object.fromEntries(Object.entries(fields).flatMap(([field, proposed]) =>
        doc[field] === proposed ? [] : [[field, {before: doc[field] ?? null, proposed}]])),
      rollback: Object.fromEntries(Object.keys(fields).map(field => [field,
        doc[field] == null ? {action: 'unset'} : {action: 'set', value: doc[field]}])),
    };
  });
}

async function main() {
  if (!process.env.HVA_AEO_RELEASE_FILE || !process.argv[2]) {
    throw new Error('Pass a proposed answer JSON file and configure HVA_AEO_RELEASE_FILE for read-only planning.');
  }
  const release = JSON.parse(fs.readFileSync(process.env.HVA_AEO_RELEASE_FILE, 'utf8'));
  const proposal = JSON.parse(fs.readFileSync(process.argv[2], 'utf8'));
  const ids = releaseEntries(release).map(row => row.id);
  const docs = await readPublishedDocuments(ids, {
    project: process.env.HVA_AEO_SANITY_PROJECT_ID,
    dataset: process.env.HVA_AEO_SANITY_DATASET,
  });
  console.log(JSON.stringify({mode: 'dry-run', changes: planBackfill(release, docs, proposal.changes)}, null, 2));
}
if (require.main === module) main().catch(error => {
  console.error(error.message);
  process.exitCode = 1;
});

module.exports = {planBackfill};
