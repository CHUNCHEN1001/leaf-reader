import {Component,Input} from '@angular/core';
import {trees,nodes,compare,rawTrees,cost,extraAttributes,isolated,attributeTails} from './author';
import {build} from './data';
@Component({selector:'author-tree',template:`
<section class="ledger" id="author">
<small>DEADRABB1T · 12/27 匯出檔 × GGG 節點</small>
<h2>原作者天賦對照</h2>
<div class="picks">@for(name of names;track name;let i=$index){<button [attr.aria-pressed]="i===at" (click)="choose(i)">{{name}}</button>}</div>
<div class="picks"><button [attr.aria-pressed]="!raw" (click)="view(false)">可連通路線</button><button [attr.aria-pressed]="raw" (click)="view(true)">匯出檔去重紀錄</button></div>
<p aria-live="polite"><strong>{{raw?'去重後列入':'可連通'}} {{cost(tree)}} / 123 點</strong>　{{raw?'原始紀錄僅供查核，可能含孤立點及附加屬性。':'共用加較多點的武器組，昇華另計。'}}</p>
<p>共用 {{tree[0].length}} · 第一組 {{tree[1].length}} · 第二組 {{tree[2].length}} · 昇華 {{tree[3].length}}。重複屬性已合併。圖線表示相鄰，橘色為待核對項目，白色方塊為起點，清單沿用檔案順序，未指定升級先後。</p>
@if(at===1){<p>文章建議混沌用第一組、物理骸骨風暴用第二組，匯出檔未分組。原站剩 82 / 123，代表配置 41 點。其中 40 點可從女巫起點連通。第 19 筆珠寶洞 #61419（jewel_slot1972）只有一個鄰點 #26905（閃電傷害），原檔沒配這個鄰點。請先留 1 點，不要為此繞路。檔內已有重裝緩衝，本站建議等永生穩定後再取。</p>}
@if(at>=2){<p>Whispers of Doom 讓詛咒上限多一個，代價是啟動延遲加倍。確認點出後再同時用時空鎖鏈和絕望。</p>}
@if(at>=3){<p>第一組強化混沌主攻，第二組強化絕望。點選圓點看名稱，昇華另列於下方。</p>}
@if(at===4){<p>滿血文字提到 Mental Alacrity 和 Spiral into Mania，但匯出檔未列這兩點。此圖採用檔案，保留兩者差異。</p>}
@if(at===5){<p>低血檔包含 Final Barrage、Overzealous 與強化屏障。原站剩 3 / 123。共用 96 加任一組 24，共 120 點。舊版把末段額外 6 筆屬性也算入，才會顯示 126。Quick Response 未在此檔確認。</p>}
<details><summary>計點依據與原始資料</summary>
<p>這份匯出檔末段另列 {{tails[at].length}} 筆屬性，當中 {{tails[at].length-extras[at].length}} 筆重複。本站依分段與原站點數推定其餘 {{extras[at].length}} 筆不屬於本階段配置。未確認匯出工具產生這段的原因。</p>
<p>僅出現在末段　{{labels(extras[at])}}</p><p>起點無法連通　{{labels(isolated[at])}}</p>
<p>兩種檢視會同步更新圖、清單和下方轉型比較。<a class="gold" href="https://github.com/grindinggear/poe2-skilltree-export">GGG 天賦資料 ↗</a></p></details>
<div class="picks">@for(n of groups;track n;let i=$index){<button [style.color]="colors[i]" [attr.aria-pressed]="focus===i" (click)="focus=focus===i?-1:i">{{n}}</button>}</div>
<svg style="width:100%;max-height:440px;background:#0c1219" [attr.viewBox]="box" aria-label="原作者天賦連線">
<rect x="-88" y="-1579" width="176" height="176" fill="white"/>
@for(to of nodes[54447][3];track to){@if(ids.includes(to)){<line x1="0" y1="-1491" [attr.x2]="nodes[to][1]" [attr.y2]="nodes[to][2]" stroke="#fff" stroke-width="24"/>}}
@for(id of ids;track id){@for(to of nodes[id][3];track to){@if(ids.includes(to)){<line [attr.x1]="nodes[id][1]" [attr.y1]="nodes[id][2]" [attr.x2]="nodes[to][1]" [attr.y2]="nodes[to][2]" stroke="#82765e" stroke-width="24"/>}}}
@for(id of ids;track id){<circle [attr.cx]="nodes[id][1]" [attr.cy]="nodes[id][2]" [attr.r]="id===selected?115:nodes[id][4]?80:52" [attr.fill]="id===selected?'white':flag(id)?'#ff913e':colors[group(id)]" [attr.opacity]="focus<0||group(id)===focus?1:0.24" (click)="selected=id"><title>{{nodes[id][0]}}</title></circle>}
</svg>
<p aria-live="polite">{{selected?groups[group(selected)]+' · '+label(selected):'金色為共用，紅色為第一組，綠色為第二組。'}}</p>
@for(list of tree;track $index;let i=$index){@if(list.length){<details><summary>{{groups[i]}} · {{list.length}} 筆</summary>@for(id of list;track id){<button style="display:block;text-align:left;padding:8px;color:inherit" (click)="selected=id" [class.gold]="id===selected">{{label(id)}}</button>}</details>}}
<h3>換配置要改哪些點？</h3>
<label>從 <select [value]="from" (change)="from=+$any($event.target).value">@for(n of names;track n;let i=$index){<option [value]="i" [selected]="i===from">{{n}}</option>}</select> → {{names[at]}}</label>
@for(d of changes;track $index;let i=$index){<details><summary>{{groups[i]}} · 新增 {{d.add.length}} ／ 移出 {{d.remove.length}}</summary><p>新增　{{labels(d.add)}}</p><p>移出　{{labels(d.remove)}}</p></details>}
<p>從共用移到武器組也會列為移出及新增。先確認連線與裝備需求，再決定洗點順序。</p>
<a class="gold" [href]="source" target="_blank" rel="noopener">核對原作者此頁籤 ↗</a>
</section>`})
export class AuthorTree {
 @Input() set stage(i:number){this.choose(i)}
 names=['第一章','第二章','第三章','第四至六章','滿血','低血']; groups=['共用','武器一','武器二','昇華']; colors=['#e4bb70','#fa8376','#84d6a2','#b99fe8'];
 at=0;from=0;focus=-1;selected=0;nodes=nodes;
 raw=false;cost=cost;extras=extraAttributes;isolated=isolated;tails=attributeTails;
 flag(id:number){return this.extras[this.at].includes(id)||this.isolated[this.at].includes(id)}
 view(raw:boolean){this.raw=raw;const from=this.from;this.choose(this.at);this.from=from}
 get tree(){return (this.raw?rawTrees:trees)[this.at]}
 ids:number[]=[];box='';
 choose(i:number){
  this.at=i;this.from=i?i-1:0;this.focus=-1;this.selected=0;this.ids=this.tree.slice(0,3).flat();
  const x=[0,...this.ids.map(id=>nodes[id][1])],y=[-1491,...this.ids.map(id=>nodes[id][2])];
  this.box=[Math.min(...x)-160,Math.min(...y)-160,Math.max(...x)-Math.min(...x)+320,Math.max(...y)-Math.min(...y)+320].join(' ');
 }
 group(id:number){return this.tree.findIndex(a=>a.includes(id))}
 label(id:number){return (this.raw&&this.flag(id)?'待核對 · ':'')+nodes[id][0]+' · '+id}
 labels(ids:number[]){return ids.map(id=>this.label(id)).join('、')||'無'}
 get changes(){return compare(this.from,this.at,this.raw)}
 get source(){return build+(this.at?'?ws-ngf5-f7d82102-7e77-4a44-ad24-33b67e8ae7bf=activeVariantId%2C'+['',2,3,4,'default-variant','1bde2724-6aae-4e79-8e8b-fab71ebdb04e'][this.at]:'')}
}
