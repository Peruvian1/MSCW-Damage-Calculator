// Evaluate accepted OCR values against independently labeled required fields.
export function evaluate(rows) {
 const groups = Object.create(null);
 for (const row of rows) {
  if (!['synthetic','real'].includes(row.source) || typeof row.job !== 'string' || !row.job || !row.expected || !row.predicted) throw Error('Invalid fixture');
  const fields=Object.keys(row.expected);
  if (!fields.length || fields.some(k=>!/^\d+$/.test(String(row.expected[k]))) || Object.keys(row.predicted).some(k=>!fields.includes(k))) throw Error('Invalid labels');
  for (const field of fields) {
   const key=JSON.stringify([row.source,row.job,field]);
   const g=groups[key]??={source:row.source,job:row.job,field,labels:0,correct:0,wrong:0,rejected:0};
   g.labels++;
   const v=row.predicted[field];
   if(v===undefined||v===null||v==='')g.rejected++;
   else if(String(v)===String(row.expected[field]))g.correct++;
   else g.wrong++;
  }
 }
 return Object.values(groups).map(g=>({...g,precision:g.correct+g.wrong?g.correct/(g.correct+g.wrong):null,recall:g.correct/g.labels,rejectionRate:g.rejected/g.labels}));
}
