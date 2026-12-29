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
import {setup,visible,recommend} from './src/loadouts.ts';
const second=setup(1,'bone',false), third=setup(2,'bone',false);
assert.match(recommend(1,second,{},3),/骸骨風暴.*細思施法/);
assert.match(recommend(1,second,{'骸骨風暴':3},3),/靈魂吸取.*連鎖 II/);
assert.deepEqual(visible(second[0],1,2,true),['極速苦痛 II','極盛 I']);
assert.equal(third.find(r=>r[0]==='瀆神')[1],'時空鎖鏈');
assert.ok(!setup(2,'staff',false).some(r=>r[0]==='骸骨風暴'));
for(const i of [3,4,5])assert.match(recommend(i,setup(i,'extract',false),{},4),/靈魂吸取.*細思施法/);
const full=setup(6,'extract',false), low=setup(7,'extract',false);
assert.equal(full.length,9);
assert.equal(low.length,8);
assert.equal(full[0][5],'細思施法');
assert.equal(low[0][5],'審慎');
assert.equal(low[1][2],'處刑 III');
for(const i of [6,7]){
 assert.equal(setup(i,'extract',false).find(r=>r[0]==='靈魂抽取').length,6);
 assert.ok(setup(i,'staff',false).some(r=>r[0]==='靈體撕裂'));
}
