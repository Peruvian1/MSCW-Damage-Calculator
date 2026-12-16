import assert from 'node:assert/strict';
import {evaluate} from './ocr-evaluation.mjs';
const rows=[
 {source:'synthetic',job:'il',expected:{int:'450'},predicted:{int:'450'}},
 {source:'synthetic',job:'il',expected:{int:'450'},predicted:{int:'451'}},
 {source:'synthetic',job:'il',expected:{int:'450'},predicted:{}},
 {source:'synthetic',job:'assassin',expected:{throwingStarAttack:'25'},predicted:{}}
];
const [a,b]=evaluate(rows);
assert.equal(a.precision,.5);assert.equal(a.recall,1/3);assert.equal(a.rejectionRate,1/3);
assert.equal(b.precision,null);assert.equal(b.recall,0);
assert.throws(()=>evaluate([{...rows[0],predicted:{unknown:1}}]));
assert.deepEqual(evaluate([]),[]);
console.log('Synthetic OCR metric arithmetic passed; no real accuracy measured.');
