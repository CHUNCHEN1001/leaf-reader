import assert from 'node:assert/strict';
import {chapters,refs} from './src/data.ts';
import {gems,passives,ascend} from './src/guide.ts';
import {branches,allocated,stages} from './src/paths.ts';
let lv=1;
for (const c of chapters){
  const [from,to]=c.lv.split('–').map(Number);
  assert.equal(lv,from);
  lv=to+1;
  assert.ok(c.gems.every(i=>gems[i]) && c.nodes.every(i=>passives[i]));
  assert.ok(c.steps.length && c.steps.every(([t,d])=>t&&d));
}
assert.equal(lv,101);
assert.equal(chapters.length,8);
assert.equal(ascend.length,4);
assert.equal(passives.length,branches.length);
assert.equal(stages.length,branches.length);
for(const [, ,url] of refs)assert.equal(new URL(url).protocol,'https:');
for (const [i,path] of branches.entries()){
  const ids=allocated(i);
  assert.equal(ids.length,new Set(ids).size);
  assert.ok(i?allocated(i-1).includes(path[0][0]):path[0][0]===54447);
}
console.log('Level ranges, references, chapter data and tree continuity passed.');
