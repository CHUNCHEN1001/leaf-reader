import assert from 'node:assert/strict';
import {chapters,refs} from './src/data.ts';
import {gems,passives,ascend} from './src/guide.ts';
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
for(const [, ,url] of refs)assert.equal(new URL(url).protocol,'https:');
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
import {trees,nodes,compare,rawTrees,cost,extraAttributes,isolated,allocatedGroups} from './src/author.ts';
import {profile,mode,variant,available,need} from './src/loadouts.ts';
assert.deepEqual(rawTrees.map(t=>t.map(g=>g.length)),[[20,0,0,0],[43,0,0,0],[54,0,0,4],[61,21,24,4],[88,24,24,8],[102,24,24,8]]);
for(const [stage,t] of trees.entries()){
 const all=t.flat();
 assert.equal(new Set(all).size,all.length);
 for(const id of all)assert.ok(nodes[id]);
 for(const group of [1,2]){
  const ids=[54447,...t[0],...t[group]],seen=new Set([54447]);
  for(const _ of ids)for(const id of ids)for(const to of nodes[id][3])if(ids.includes(to)&&(seen.has(id)||seen.has(to))){seen.add(id);seen.add(to)}
  assert.deepEqual(ids.filter(id=>!seen.has(id)),[]);
 }
}
assert.ok(compare(4,5)[0].add.includes(2999));
const pref=profile();
assert.equal(variant(7,pref),6);
pref.low=true;pref.staff=true;pref.base=100;pref.extra=[15,43];
assert.equal(variant(6,pref),7);
assert.equal(need(6,pref)-available(pref),15);
pref.weapon=1;assert.equal(available(pref),143);
assert.equal(mode(2,pref),'staff');
assert.match(recommend(6,full,{},5),/可直接/);
assert.match(recommend(6,setup(6,'staff',false),{'靈魂吸取':5},5),/靈體撕裂/);

assert.deepEqual(trees.map(cost),[20,40,54,83,109,120]);
assert.deepEqual(allocatedGroups.map(cost),[20,41,54,83,109,120]);
assert.deepEqual(isolated,[[],[61419],[],[],[],[]]);
assert.deepEqual(extraAttributes[5],[56935,34058,47976,59538,31765,59093]);
assert.equal(cost(rawTrees[5]),126);
assert.equal(cost(rawTrees[1]),43);
assert.ok(!compare(0,1)[0].add.includes(61419));
assert.ok(compare(0,1,true)[0].add.includes(61419));
import {readFileSync} from 'node:fs';
const map=JSON.parse(readFileSync('tree.json','utf8'));
assert.ok(Object.keys(map).length>4900);
for(const [stage,t] of allocatedGroups.entries()){
 assert.equal(123-cost(t),[103,82,69,40,14,3][stage]);
 for(const id of [54447,...t.flat()]){
  assert.ok(map[id][6]);
  assert.deepEqual(map[id].slice(0,2),nodes[id].slice(1,3));
 }
 for(const group of [1,2,3]){
  const ids=group===3?[23710,...t[3]]:[54447,...t[0],...t[group]], seen=new Set([ids[0]]);
  for(let n=-1;n!==seen.size;){
   n=seen.size;
   for(const id of ids)for(const j of map[id][2])if(ids.includes(j)&&(seen.has(id)||seen.has(j))){seen.add(id);seen.add(j)}
  }
  assert.deepEqual(ids.filter(id=>!seen.has(id)),group===3?[]:isolated[stage]);
 }
}
console.log('Six stages, coordinates, weapon paths and ascendancies passed');
