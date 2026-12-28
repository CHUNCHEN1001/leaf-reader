import {routeNodes} from './src/route.ts';
import assert from 'node:assert/strict';
import {chapters,refs} from './src/data.ts';
import {gems,passives,ascend} from './src/guide.ts';
import {branches,allocated,stages} from './src/paths.ts';
let lv=1;
for (const c of chapters){
  const [from,to]=c.lv.split('–').map(Number);
  assert.equal(lv,from);
  lv=to+1;
  assert.ok(c.gems.every(id=>gems.some(g=>g[1]===id)) && c.nodes.every(i=>passives[i]));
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

assert.equal(routeNodes.length,123);
assert.equal(new Set(routeNodes.map(n=>n[0])).size,123);
assert.deepEqual(routeNodes.slice(0,63).map(n=>n[0]),allocated(9));
routeNodes.forEach(([,p],i)=>assert.ok(p>=0&&p<=i));
const rewards=chapters.slice(0,6).flatMap(c=>c.steps.flatMap(s=>s[2]?.split(' ・ ')||[]));
for(const [label,total] of [['精魂',100],['天賦',24]])assert.equal(rewards.filter(x=>x.startsWith(label)).reduce((n,x)=>n+Number(x.split('+')[1]),0),total);
