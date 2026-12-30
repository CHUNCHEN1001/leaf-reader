import {Component,Input,ViewChild,ElementRef,signal} from '@angular/core';
import {allocatedGroups,trees,nodes,cost,extraAttributes,isolated,attributeTails} from './author';
import {build} from './data';
@Component({selector:'author-tree',template:`
<section class="ledger" id="author">
<small>DEADRABB1T · 12/27 匯出檔 × GGG 節點</small>
<h2>原作者天賦路線</h2>
<div class="picks">@for(name of names;track name;let i=$index){<button [attr.aria-pressed]="i===at" (click)="choose(i)">{{name}}</button>}</div>
<div class="picks"><button [attr.aria-pressed]="!raw" (click)="view(false)">可照點路線</button><button [attr.aria-pressed]="raw" (click)="view(true)">查核原檔</button></div>
<p aria-live="polite"><strong>{{raw?'原站配置':'可連通'}} {{cost(tree)}} / 123 點</strong>　原站剩 {{remaining[at]}} 點</p>
@if(at===1){<p class="gold">原站列入 41 點，珠寶洞未連通，先保留 1 點。<button class="gold" (click)="view(true);locate(61419)">定位珠寶洞</button></p>}
<small>{{raw?'不含末段附加屬性，橘色孤立點請勿照點。':'共用加較多點的武器組，昇華另計。'}}</small>
<div class="picks">@for(n of groups;track n;let i=$index){<button [style.color]="colors[i]" [attr.aria-pressed]="focus===i" (click)="focus=focus===i?-1: i;selected=0;fit()">{{n}} {{tree[i].length}}</button>}</div>
<div class="picks"><button (click)="fit()">定位路線</button><button (click)="focus=-1;fit(true)">全圖</button><button (click)="zoom(1.5)" aria-label="放大">＋</button><button (click)="zoom(1/1.5)" aria-label="縮小">－</button>
<button (click)="diff=!diff;fit()" [attr.aria-pressed]="diff">比較階段</button></div>
@if(diff){<label>比較起點 <select [value]="from" (change)="from=+$any($event.target).value;fit()">@for(n of names;track n;let i=$index){<option [value]="i" [selected]="i===from">{{n}}</option>}</select></label>　綠色新增 · 紅色移出 · 金色保留}
@else{<small>金色共用 · 粉色武器一 · 綠色武器二 · 紫色昇華 · 橘色待核對</small>}
<div style="position:relative;margin:10px 0">
<canvas #map style="display:block;width:100%;height:clamp(340px,58dvh,680px);touch-action:none;background:radial-gradient(ellipse,#18222e,#070a10);cursor:grab;border:1px solid #67543a;border-radius:10px" aria-label="女巫天賦地圖，可用下方清單定位" (wheel)="wheel($event)" (pointerdown)="down($event)" (pointermove)="move($event)" (pointerup)="up($event)" (pointercancel)="points.clear()"></canvas>
@if(message()){<p style="position:absolute;top:40%;left:10%">{{message()}}</p>}
</div>
<div aria-live="polite">
@if(selected && data[selected];as n){<strong class="gold">{{label(selected)}}</strong> · {{flag(selected)?'待核對':groups[group(selected)]||'未配置'}}<p>{{n[5]||'起點或插槽'}}</p>}
@else{<p>拖曳移動，雙指或滾輪縮放。點節點看英文效果，點昇華看巫妖分支。繁中為參考譯名，圖示依類型簡化。</p>}
</div>
<p>共用 {{tree[0].length}} · 第一組 {{tree[1].length}} · 第二組 {{tree[2].length}} · 昇華 {{tree[3].length}}。重複屬性已合併。亮線表示已配置的相鄰節點，橘色為待核對項目，白色節點為起點，清單沿用檔案順序，未指定升級先後。</p>
@if(at===1){<p>文章建議混沌用第一組、物理骸骨風暴用第二組，匯出檔未分組。原站剩 82 / 123，代表配置 41 點。其中 40 點可從女巫起點連通。第 19 筆珠寶洞 #61419（jewel_slot1972）只有一個鄰點 #26905（閃電傷害），原檔沒配這個鄰點。請先留 1 點，不要為此繞路。檔內已有重裝緩衝，本站建議等永生穩定後再取。</p>}
@if(at>=2){<p>Whispers of Doom 讓詛咒上限多一個，代價是啟動延遲加倍。確認點出後再同時用時空鎖鏈和絕望。</p>}
@if(at>=3){<p>第一組強化混沌主攻，第二組強化絕望。切換武器組可單看該組與共用路線。</p>}
@if(at===4){<p>滿血文字提到 Mental Alacrity 和 Spiral into Mania，但匯出檔未列這兩點。此圖採用檔案，保留兩者差異。</p>}
@if(at===5){<p>低血檔包含 Final Barrage、Overzealous 與強化屏障。原站剩 3 / 123。共用 96 加任一組 24，共 120 點。舊版把末段額外 6 筆屬性也算入，才會顯示 126。Quick Response 未在此檔確認。</p>}
<details><summary>計點依據與原始資料</summary>
<p>這份匯出檔末段另列 {{tails[at].length}} 筆屬性，當中 {{tails[at].length-extras[at].length}} 筆重複。本站依分段與原站點數推定其餘 {{extras[at].length}} 筆不屬於本階段配置。未確認匯出工具產生這段的原因。</p>
<p>僅出現在末段　{{labels(extras[at])}}</p><p>起點無法連通　{{labels(isolated[at])}}</p>
<p>原站畫面與匯出檔總點數相符，路線依 GGG 相鄰資料重繪。兩種檢視會同步更新圖、清單和下方轉型比較。<a class="gold" href="https://github.com/grindinggear/poe2-skilltree-export">GGG 天賦資料 ↗</a></p></details>
@for(list of tree;track $index;let i=$index){@if(list.length){<details><summary>{{groups[i]}} · {{list.length}} 筆</summary>@for(id of list;track id){<button style="display:block;text-align:left;padding:8px;color:inherit" (click)="locate(id)" [class.gold]="id===selected">{{label(id)}}</button>}</details>}}
<h3>換配置要改哪些點？</h3>
<label>從 <select [value]="from" (change)="from=+$any($event.target).value;fit()">@for(n of names;track n;let i=$index){<option [value]="i" [selected]="i===from">{{n}}</option>}</select> → {{names[at]}}</label>
@for(d of changes;track $index;let i=$index){<details><summary>{{groups[i]}} · 新增 {{d.add.length}} ／ 移出 {{d.remove.length}}</summary><p>新增　{{labels(d.add)}}</p><p>移出　{{labels(d.remove)}}</p></details>}
<p>從共用移到武器組也會列為移出及新增。先確認連線與裝備需求，再決定洗點順序。</p>
<a class="gold" [href]="source" target="_blank" rel="noopener">核對原作者此頁籤 ↗</a>
</section>`})
export class AuthorTree {
 @Input() set stage(i:number){this.choose(i)}
 names=['第一章','第二章','第三章','第四至六章','滿血','低血']; groups=['共用','武器一','武器二','昇華']; colors=['#e4bb70','#fa8376','#84d6a2','#b99fe8'];
 at=0;from=0;focus=-1;selected=0;nodes=nodes;
 raw=false;cost=cost;extras=extraAttributes;isolated=isolated;tails=attributeTails;
 flag(id:number){return this.isolated[this.at].includes(id)}
 view(raw:boolean){this.raw=raw;const from=this.from;this.choose(this.at);this.from=from;this.fit()}
 get tree(){return (this.raw?allocatedGroups:trees)[this.at]}
 remaining=[103,82,69,40,14,3];
 choose(i:number){this.at=i;this.from=i?i-1:0;this.focus=-1;this.selected=0;this.fit()}
 @ViewChild('map') ref!:ElementRef<HTMLCanvasElement>;
 data:Record<number,[number,number,number[],number,string,string,string,number]>={};
 message=signal('載入天賦圖…');diff=false;
 points=new Map<number,number[]>(); tap=false;
 w=0;h=0;x=0;y=0;s=1;
 observer=new ResizeObserver(()=>this.fit());
 async ngAfterViewInit(){
  this.observer.observe(this.ref.nativeElement);
  try{this.data=await (await fetch('./tree.json')).json();this.message.set('');this.fit()}
  catch{this.message.set('天賦圖載入失敗，請重新整理。')}
 }
 ngOnDestroy(){this.observer.disconnect()}
 get sets(){return (this.raw?allocatedGroups:trees)[this.from]}
 get root(){return this.focus===3?23710:54447}
 entries(t:number[][]){
  const m=new Map<number,number>([[this.root,this.focus===3?3:0]]);
  t.forEach((arr,g)=>{if(this.focus===3?g===3:g!==3&&(g===0||this.focus<0||this.focus===g))for(const id of arr)m.set(id,g)});
  return m
 }
 fit(all=false){
  if(!this.ref||!this.data[54447])return;
  const el=this.ref.nativeElement;this.w=el.clientWidth;this.h=el.clientHeight;
  const ratio=Math.min(2,devicePixelRatio);
  el.width=this.w*ratio;el.height=this.h*ratio;
  const ids=all?Object.keys(this.data).map(Number).filter(i=>!this.data[i][7]):[...this.entries(this.tree).keys(),...(this.diff?this.entries(this.sets).keys():[])];
  const xs=ids.map(i=>this.data[i][0]),ys=ids.map(i=>this.data[i][1]);
  this.s=Math.min((this.w-48)/(Math.max(...xs)-Math.min(...xs)||1),(this.h-60)/(Math.max(...ys)-Math.min(...ys)||1),.36);
  this.x=(Math.max(...xs)+Math.min(...xs))/2;this.y=(Math.max(...ys)+Math.min(...ys))/2;
  this.draw()
 }
 zoom(mult:number,x=this.w/2,y=this.h/2){
  const prev=this.s;this.s=Math.min(.85,Math.max(.005,this.s*mult));
  this.x+=(x-this.w/2)*(1/prev-1/this.s);this.y+=(y-this.h/2)*(1/prev-1/this.s);this.draw()
 }
 wheel(e:WheelEvent){e.preventDefault();this.zoom(e.deltaY<0?1.18:1/1.18,e.offsetX,e.offsetY)}
 down(e:PointerEvent){this.ref.nativeElement.setPointerCapture(e.pointerId);this.points.set(e.pointerId,[e.offsetX,e.offsetY]);this.tap=this.points.size===1}
 move(e:PointerEvent){
  const a=this.points.get(e.pointerId);if(!a)return;
  const dx=e.offsetX-a[0],dy=e.offsetY-a[1];if(this.tap&&Math.hypot(dx,dy)<5)return;
  this.tap=false;const b=[...this.points.values()].find(v=>v!==a);
  if(b)this.zoom(Math.hypot(e.offsetX-b[0],e.offsetY-b[1])/Math.max(1,Math.hypot(a[0]-b[0],a[1]-b[1])),b[0],b[1]);
  else{this.x-=dx/this.s;this.y-=dy/this.s;this.draw()}
  this.points.set(e.pointerId,[e.offsetX,e.offsetY])
 }
 up(e:PointerEvent){
  if(!this.points.delete(e.pointerId)||!this.tap)return;
  let dist=18;this.selected=0;
  for(const [id,[x,y,,,,,,asc]] of Object.entries(this.data)){
   if(asc!==Number(this.focus===3))continue;
   const r=Math.hypot((x-this.x)*this.s+this.w/2-e.offsetX,(y-this.y)*this.s+this.h/2-e.offsetY);
   if(r<dist){dist=r;this.selected=+id}
  }
  this.draw()
 }
 locate(id:number){
  this.focus=this.group(id)===3?3:-1;this.selected=id;
  if(!this.data[id])return;
  [this.x,this.y]=this.data[id];this.s=.22;this.draw();this.ref.nativeElement.scrollIntoView({block:'center'})
 }
 draw(){
  if(!this.w)return;
  const c=this.ref.nativeElement.getContext('2d')!,s=this.s;
  c.setTransform(c.canvas.width/this.w,0,0,c.canvas.height/this.h,0,0);c.clearRect(0,0,this.w,this.h);
  const now=this.entries(this.tree),old=this.diff?this.entries(this.sets):new Map<number,number>();
  const pos=new Map<number,number[]>(),lit=new Set([...old.keys(),...now.keys()]);
  for(const id in this.data){
   const [x,y,,,,,,asc]=this.data[id];if(asc===Number(this.focus===3))pos.set(+id,[(x-this.x)*s+this.w/2,(y-this.y)*s+this.h/2])
  }
  const hue=(id:number)=>this.flag(id)?'#ff953d':!this.diff?this.colors[now.get(id)!]:!now.has(id)?'#ff7777':old.get(id)===now.get(id)?'#edc57e':'#63f5ad';
  const edge=(m:Map<number,number>,i:number,j:number)=>m.has(i)&&m.has(j)&&(!m.get(i)||!m.get(j)||m.get(i)===m.get(j));
  for(const active of [false,true]){
   for(const [i,[x,y]] of pos)for(const j of this.data[i][2]){
    const p=pos.get(j);if(!p)continue;
    const on=edge(now,i,j),past=edge(old,i,j);if(active!==(on||past))continue;
    c.strokeStyle=!active?'#34404c':this.diff?on?past?'#edc57e':'#63f5ad':'#ff7777':this.colors[now.get(i)||now.get(j)||0];
    c.lineWidth=active?Math.max(1.6,Math.min(5,s*23)):.8;
    c.beginPath();c.moveTo(x,y);c.lineTo(p[0],p[1]);c.stroke()
   }
  }
  for(const active of [false,true])for(const [i,[x,y]] of pos){
   if(active!==lit.has(i)||x< -40||y< -40||x>this.w+40||y>this.h+40)continue;
   const n=this.data[i],root=i===this.root,r=Math.min(30,Math.max(active?2.6:1.2,s*(root?102:n[3]?70:43)));
   c.beginPath();c.arc(x,y,r,0,Math.PI*2);c.fillStyle=root?'white':active?hue(i):'#16212d';c.fill();
   c.strokeStyle=active?'#fff0c8':n[3]?'#7d7969':'#485867';c.lineWidth=active?1.3:.8;c.stroke();
   if(r>=7){c.fillStyle=active?'#132031':'#8496a6';c.textAlign='center';c.textBaseline='middle';c.font='bold '+r+'px sans-serif';c.fillText(root?'✦':n[3]===2?'◇':n[3]===3?'★':n[6]?.[0]||n[4][0],x,y)}
   if(i===this.selected){c.beginPath();c.arc(x,y,r+5,0,Math.PI*2);c.strokeStyle='white';c.lineWidth=2;c.stroke()}
  }
 }
 group(id:number){return this.tree.findIndex(a=>a.includes(id))}
 label(id:number){return (this.raw&&this.flag(id)?'待核對 · ':'')+(this.data[id]?.[6]||'')+' '+(this.data[id]?.[4]||nodes[id]?.[0]||'')+' · '+id}
 labels(ids:number[]){return ids.map(id=>this.label(id)).join('、')||'無'}
 get changes(){
  const old=this.sets;
  return this.tree.map((list,i)=>({add:list.filter(id=>!old[i].includes(id)),remove:old[i].filter(id=>!list.includes(id))}))
 }
 get source(){return build+(this.at?'?ws-ngf5-f7d82102-7e77-4a44-ad24-33b67e8ae7bf=activeVariantId%2C'+['',2,3,4,'default-variant','1bde2724-6aae-4e79-8e8b-fab71ebdb04e'][this.at]:'')}
}
