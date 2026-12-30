import {AuthorTree} from './tree-view';
import {slots,profile,mode,variant,need,available,recommend,setup} from './loadouts';
import {ChapterLinks,AuraGuide,stones} from './chapters';
import {GearLab,chapterTips,stagesByLevel,journal,leagueRoute} from './field';
import {routeNodes} from './route';
import {branches,stages,allocated,validate} from './paths';
import {Component, HostListener, Input, signal} from '@angular/core';
import {bootstrapApplication} from '@angular/platform-browser';
import {db, nav, chapters, refs, build, atlas, treeRepo} from './data';
import {gems, combos, passives, ascend, gear} from './guide';

const paths: Record<string,string> = {
 book:'M12 6C9 4 6 3 2 4V19Q7 18 12 21Q17 18 22 19V4Q17 3 12 6V21M5 8L9 9M15 9L19 8',
 gem:'M12 2 19 6 21 15 12 22 3 15 5 6ZM5 6 12 9 19 6M12 9V22M5 6 8 14 12 22 16 14 19 6M8 14 12 9 16 14',
 tree:'M10 4a2 2 0 1 0 4 0a2 2 0 1 0-4 0M2 18a2 2 0 1 0 4 0a2 2 0 1 0-4 0M18 18a2 2 0 1 0 4 0a2 2 0 1 0-4 0M12 6V10L5 16M12 10 19 16M12 10V21M3 8 6 8 9 12M21 8 18 8 15 12M6 18 12 21 18 18',
 shield:'M12 2Q17 5 21 5C21 14 19 18 12 22C5 18 3 14 3 5Q7 5 12 2ZM12 6V18L16 11 12 6 8 11 12 18',
 cup:'M6 3H18V8Q18 14 12 16Q6 14 6 8ZM6 5H2Q2 12 7 12M18 5H22Q22 12 17 12M12 16V20M8 21H16',
 link:'M9 15 15 9M10 8 14 4A4.3 4.3 0 0 1 20 10L16 14M8 10 4 14A4.3 4.3 0 0 0 10 20L14 16',
 map:'M2 5 8 3 16 6 22 3V19L16 21 8 18 2 21ZM8 3V18M16 6V21',
 search:'M18 10a7.5 7.5 0 1 0-15 0A7.5 7.5 0 1 0 18 10M16 16 22 22',
 menu:'M2 6H22M2 12H22M2 18H22', x:'M5 5 19 19M19 5 5 19',
 right:'M4 12H20M14 6 20 12 14 18', next:'M9 5 16 12 9 19',
 check:'M4 12 10 18 21 6',out:'M6 18 19 5M7 5H19V17',
 star:'M12 1 15 9 23 12 15 15 12 23 9 15 1 12 9 9ZM12 9V15M9 12H15',
 compass:'M22 12a10 10 0 1 0-20 0a10 10 0 1 0 20 0M17 7 14 14 7 17 10 10ZM10 10 14 14',
 reset:'M3 4V10H9M3 10A9 9 0 1 1 4 16'
};
@Component({selector:'ic',template:'<svg aria-hidden="true" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.6" fill="none" stroke-linejoin="round" stroke-linecap="round"><path [attr.d]="paths[name]"/></svg>'})
class Icon { @Input() name=''; paths=paths }
@Component({selector:'exile-guide',imports:[AuthorTree,Icon,ChapterLinks,AuraGuide,GearLab],templateUrl:'./guide.html'})
class App {
 nav=nav; chapters=chapters; gems=gems; gear=gear; combos=combos; refs=refs;
 passives=passives; ascend=ascend; treeRepo=treeRepo; build=build; db=db; atlas=atlas;
 branches=branches;stages=stages;allocated=allocated;stage=0; valid=signal(true);
 page='home'; index=-1; anchor=''; drawer=false; query=''; local=true;
 prefs=profile();
 get treeStage(){if(/^tree[0-5]$/.test(this.anchor))return Number(this.anchor.slice(-1));return this.act>=6?this.prefs.low?5:4:Math.min(3,this.act)}
 get changedProfile(){return JSON.stringify(this.prefs)!==JSON.stringify(profile())}
 goTab(i:number){location.hash='skills/'+['config','sockets','spirit','mechanics'][i]}
 get tab(){return this.anchor==='spirit'?2:this.anchor==='sockets'?1:/^(mechanics|season|g[0-9]|note)/.test(this.anchor)?3:0}
 get totalSpirit(){return available(this.prefs)}
 get demand(){
  const raw=need(this.act,this.prefs);
  if(this.act<2&&!this.prefs.alt)return raw;
  const cols=this.act<2?[1]:this.act<6?[0]:this.prefs.low?[0,1,2,3]:[0,1,2];
  return cols.reduce((n,i)=>n+(this.prefs.override[this.prefs.weapon*4+i]??[60,30,30,10][i]),0)
 }
 get weaponHint(){return this.prefs.staff?'靈體撕裂遠距消耗衰敗。換杖時確認技能等級、孔數與失去法器後的護盾。':'法杖搭配高護盾法器，41 等後可在安全空檔引導靈魂抽取。'}
 get priority(){
  const a=variant(this.act,this.prefs),rows=setup(a,mode(a,this.prefs),this.prefs.alt);
  for(const t of (a>=6?[5,4,3]:a>=3?[4,3]:[3])){
   const msg=recommend(a,rows,this.holes,t);
   if(msg.includes('開至'))return ['低階','高階','完美'][t-3]+'工匠石 · '+msg;
  }return '先保留工匠石。'
 }
 setSpirit(v:number){this.prefs.extra[this.prefs.weapon]=Math.max(0,Math.floor(v||0));this.save()}
 key='exile-codex.1.0'; done=new Set<string>(); last=0;
 status=signal(''); stats=signal<Record<string,string>>({}); busy=signal(false);
 gemIndex:Record<string,number>=Object.fromEntries(gems.map((g,i)=>[g[1],i]));
 holes:Record<string,number>={};
 get hasHoles(){return Object.keys(this.holes).length>0}
 level=1; act=0; earned=new Set<string>(); migrated=false;
 notes=journal; tips=chapterTips; plans=stagesByLevel; battles=leagueRoute; routeNodes=routeNodes;
 leagueSources=refs.filter(r=>/征服者|補兵|卡關|軍閥|陣營|城堡|出兵/.test(r[1]));
 rewards=chapters.slice(0,6).flatMap((c,i)=>c.steps.flatMap(([name,,b],j)=>(b?.split(' ・ ')||[]).map((label,k)=>({i,j,name,label,id:i+'-'+j+'-'+k}))));
 total(type:string){return this.rewards.reduce((sum,r)=>sum+(r.label.startsWith(type)&&this.earned.has(r.id)?Number(r.label.split('+')[1]):0),0)}
 get budget(){return this.level-1+this.total('天賦')}
 get plan(){return this.plans.filter(x=>x[0]<=this.level).at(-1)!}
 get nextPlan(){return this.plans.find(x=>x[0]>this.level)}
 get missing(){return this.rewards.find(r=>r.i<=this.act&&!this.earned.has(r.id))}
 get nextStep(){let j=chapters[this.act].steps.findIndex((_,j)=>!this.has(this.act,j));return j<0?'#act'+Math.min(7,this.act+1):'#act'+this.act+'/step'+j}
 claim(id:string){this.earned.has(id)?this.earned.delete(id):this.earned.add(id);this.save()}
 setLevel(n:number){this.level=Math.min(100,Math.max(1,Math.floor(n)||1));this.save()}
 ranges=[0,13,20,29,39,46,55,63,75,84,97,105,114,123];
 entries=[
  ['passives/author','天賦','原作者六階段天賦差異','武器組 低血 Final Barrage 退點'],
  ['skills/config','武器','凋零法杖與混沌弩箭','Chaos Bolt 凋零之觸 疾速施法'],
  ['gear/endgear','裝備','終局珠寶與符文','詞綴 插槽 項鍊'],

  ['act6/links','終局','滿血技能與配裝','EARLY ENDGAME Mental Alacrity Spiral into Mania 珠寶 咒符之力 恢復期'],
  ['act7/switch','終局','低血轉型與天賦','ENDGAME LOW LIFE Final Barrage 艾雅面紗 活栓 阿茲里的蔑視 強化屏障 壓血 塗油'],
  ['skills/mechanics','機制','凋零與衰敗','紫色裂紋 靈魂抽取 持續傷害 光環'],
  ...stones.map((s,i)=>['act'+i+'/links','串法',chapters[i].label+'技能與工匠石',s]),
  ['skills/sockets','開孔','工匠石優先順序',slots.flat().join(' ')+' 技能石 開孔 低階 高階 完美 孔位'],
  ['skills/spirit','精魂','30、60、100 精魂','凋零光環 瀆神 時空鎖鏈 9級精魂寶石 清晰 延長持續時間 保留'],
  ['passives/points','天賦','123 點分配',routeNodes.map(n=>n[2]).join(' ')],
  ['gear/shop','裝備','商店搜尋與比較','Regex 抗性 跑速'],
  ...Object.entries(journal).flatMap(([key,list])=>list.map((x,i)=>[key+'/note'+i,'實戰',x[0],x.join(' ')])),
  ...leagueRoute.map((x,i)=>['league/battle'+i,'征服者',x[0],x[1]]),

  ['league/forge','征服者','鑄於鮮血','腥紅樹脂 腥紅銅錠 重鑄台'],
  ['league/stuck','征服者','永恆僕從與重新挑戰','異端神廟 寄給神主的信 鑰匙 全滅'],
  ['league/base','征服者','最後堡壘','指揮官 軍閥 補給 招兵 城堡 陣營 戰力'],
  ['skills/season','技能','巫妖流派實戰筆記','輔助寶石順序 打王 靈魂抽取 長杖 法器 衰敗'],
  ...chapters.flatMap((c,i)=>[
   ['act'+i,c.label,c.title,c.focus+' '+c.lv],
   ...c.steps.map(([name,desc,b],j)=>['act'+i+'/step'+j,c.label,name,desc+' '+(b??'')]),
   ['act'+i+'/kit',c.label,'配裝與天賦',c.gear+c.talent]
  ]),
  ...gems.map((g,i)=>['skills/g'+i,'技能',g[0],g.join(' ')]),
  ...gear.map((g,i)=>['gear/e'+i,'裝備',g[0],g.join(' ')]),
  ...[...passives,...ascend].map((g,i)=>['passives/p'+i,'天賦',g[0],g.join(' ')]),
  ...nav.map(n=>[n[0],'導覽',n[1],''])
 ];
 get results(){
   const q=this.query.toLowerCase().trim();
   return q?this.entries.filter(e=>e.slice(1).join(' ').toLowerCase().includes(q)):this.entries.filter(e=>['act0/step4','skills/g0','passives/p6','rewards','gear','act6'].includes(e[0]));
 }
 get c(){return chapters[this.index]}
 get current(){return nav.find(n=>n[0]===this.page) || []}
 get complete(){return chapters.filter((c,i)=>this.count(i)===c.steps.length).length}
 get resume(){return this.count(this.last)<chapters[this.last].steps.length?this.last:Math.max(0,chapters.findIndex((c,i)=>this.count(i)<c.steps.length))}
 get resumeLink(){const i=this.resume;return '#act'+i+(this.count(i)&&this.complete<8?'/step'+chapters[i].steps.findIndex((_,j)=>!this.has(i,j)):'')}
 constructor(){
   try{
    const s=JSON.parse(localStorage.getItem(this.key)||'{}');
    if(s.prefs){
      const v=s.prefs;
      for(const k of ['staff','low','limited','third','alt','bolt'] as const)this.prefs[k]=v[k]===true;
      this.prefs.base=[0,30,60,100].includes(v.base)?v.base:0;
      this.prefs.weapon=v.weapon===1?1:0;
      this.prefs.extra=[0,1].map(i=>Math.max(0,Number(v.extra?.[i])||0));
      this.prefs.override=Array.isArray(v.override)?v.override.slice(0,8):[];
      this.prefs.checks=Array.isArray(v.checks)?v.checks.slice(0,5):[];
    }
    if(Array.isArray(s.done))this.done=new Set(s.done);
    if(Number.isInteger(s.level)&&s.level>0&&s.level<=100)this.level=s.level;
    for(const [name] of slots)if([2,3,4,5].includes(s.holes?.[name]))this.holes[name]=s.holes[name];
    if(Array.isArray(s.earned)){this.earned=new Set(s.earned);this.migrated=!!s.migrated}
    else if(this.done.size){this.migrated=true;this.earned=new Set(this.rewards.filter(r=>this.has(r.i,r.j)).map(r=>r.id))}
    this.act=Number.isInteger(s.act)&&chapters[s.act]?s.act:(chapters[s.last]?s.last:0);
    if(!s.prefs)this.prefs.base=this.total('精魂');
    if(Number.isInteger(s.last)&&chapters[s.last])this.last=s.last;
   }catch{this.local=false}
   this.route();
 }
 @HostListener('window:hashchange') route(){
   const [p,a]=location.hash.slice(1).split('/');
   this.index=/^act[0-7]$/.test(p)?Number(p[3]):-1;
   this.page=this.c?p:nav.some(n=>n[0]===p)?p:'home';
   this.drawer=false;this.anchor=a||'';
   if(this.page==='passives'&&/^p[0-9]$/.test(this.anchor))this.stage=+this.anchor.slice(1);
   if(this.c){this.last=this.index;this.save()}
   document.title=(this.c?.title||this.current[1])+' · 巫妖開荒指南';
   if(this.page==='passives'&&!this.status())this.sync();
   requestAnimationFrame(()=>requestAnimationFrame(()=>{
     const el=a?document.getElementById(/^tree[0-5]$/.test(a)?'author':a):null;
     if(el instanceof HTMLDetailsElement)el.open=true; if(el)el.scrollIntoView({block:el.offsetHeight>innerHeight*0.65?'start':'center'});else window.scrollTo(0,0);
   }));
 }
 @HostListener('document:click',['$event']) follow(ev:MouseEvent){
   const a=(ev.target as HTMLElement).closest('a');
   if(a?.hash&&a.origin===location.origin){this.drawer=false;if(a.hash===location.hash)this.route()}
 }
 @HostListener('document:keydown',['$event']) keys(e:KeyboardEvent){
   if(e.key==='Escape')this.drawer=false;
   if(((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='k')||(e.key==='/'&&!(e.target instanceof HTMLInputElement))){ e.preventDefault();this.search() }
 }
 chooseFirst(find:HTMLDialogElement,event:Event){
   if((event as KeyboardEvent).isComposing)return;
   const r=this.results[0]; if(!r)return;
   event.preventDefault();find.close();
   if(location.hash==="#"+r[0])this.route();else location.hash=r[0];
 }
 search(){
   this.drawer=false;this.query='';
   const dialog=document.querySelector('dialog')!;
   dialog.showModal();dialog.querySelector('input')!.focus();
 }
 save(){try{localStorage.setItem(this.key,JSON.stringify({prefs:this.prefs,done:[...this.done],last:this.last,level:this.level,act:this.act,earned:[...this.earned],migrated:this.migrated,holes:this.holes}))}catch{this.local=false}}
 has(i:number,j:number){return this.done.has(i+'-'+j)}
 count(i:number){return chapters[i].steps.filter((_,j)=>this.has(i,j)).length}
 toggle(i:number,j:number){const k=i+'-'+j;this.has(i,j)?this.done.delete(k):this.done.add(k);this.last=i;this.save()}
 reset(){this.prefs=profile();this.holes={};this.earned.clear();this.migrated=false;this.level=1;this.act=0;this.done.clear();this.last=0;this.save()}
 scene(i:number){return (i%2)*100+'% '+Math.floor(i/2)*100/3+'%'}
 sprite(i:number){return (i%3)*50+'% '+Math.floor(i/3)*50+'%'}
 url(name:string){return db+name.replaceAll(' ','_')}
 async sync(){
   if(this.busy())return;
   this.busy.set(true);this.status.set('正在比對 GGG 公開天賦資料…');
   try{
     const api='https://api.github.com/repos/grindinggear/poe2-skilltree-export';
     const controller=new AbortController(), signal=controller.signal;
     const timer=setTimeout(()=>controller.abort(),18000);
     try{
       const meta=await fetch(api+'/commits?path=data.json&per_page=1',{signal});
       if(!meta.ok)throw Error();
       const [rev]=await meta.json();
       if(!/^[0-9a-f]{40}$/.test(rev.sha))throw Error();
       const stamp=rev.commit.committer.date.slice(0,10);
       const file=await fetch(api+'/contents/data.json?ref='+rev.sha,{headers:{Accept:'application/vnd.github.raw+json'},signal});
       if(!file.ok)throw Error();
       const data=await file.json();
       const changed=routeNodes.filter(([id,parent,name,stats])=>{
         const n=data.nodes[id], prev=parent?routeNodes[parent-1][0]:54447;
         return !n||n.name!==name||![...n.in||[],...n.out||[]].includes(String(prev))||
          (n.stats||[]).join(' · ').replace(/\[([^\]|]+\|)?([^\]]+)\]/g,'$2')!==stats;
       });
       this.valid.set(validate(data.nodes)&&!changed.length);
       const nodes=Object.values(data.nodes) as {name:string,stats?:string[]}[];
       const resolved:Record<string,string>={};
       for(const [,name] of [...passives,...ascend]){
         const n=nodes.find(n=>n?.name===name&&Array.isArray(n.stats)&&n.stats.length);
         if(n?.stats)resolved[name]=n.stats.join(' · ').replace(/\[([^\]|]+)\|([^\]]+)\]/g,'$2').replace(/[\[\]]/g,'');
       }
       if(!Object.keys(resolved).length)throw Error();
       this.stats.set(resolved);
       this.status.set('GGG 天賦表更新於 '+stamp+'，已比對 '+Object.keys(resolved).length+' / 14 個核心。123 點中差異 '+changed.length+' 處。'+changed.slice(0,5).map(n=>n[2]).join('、'));
     }finally{clearTimeout(timer)}
   }catch{this.status.set(Object.keys(this.stats()).length?'更新失敗，保留上次比對。':'暫時無法讀取官方天賦表，以下為 1.0 攻略。')}
   finally{this.busy.set(false)}
 }
}
bootstrapApplication(App).catch(console.error);
