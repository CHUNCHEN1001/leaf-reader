import {Component,Input} from '@angular/core';
import {trees,nodes,compare} from './author';
import {build} from './data';
@Component({selector:'author-tree',template:`
<section class="ledger" id="author">
<small>DEADRABB1T · 12/27 匯出檔 × GGG 節點</small>
<h2>原作者天賦對照</h2>
<div class="picks">@for(name of names;track name;let i=$index){<button [attr.aria-pressed]="i===at" (click)="choose(i)">{{name}}</button>}</div>
<p>共用 {{tree[0].length}} · 第一組 {{tree[1].length}} · 第二組 {{tree[2].length}} · 昇華 {{tree[3].length}}。重複屬性已合併。圖線表示相鄰，白色方塊為起點，清單沿用檔案順序，未指定升級先後。</p>
@if(at===1){<p>文章建議混沌用第一組、物理骸骨風暴用第二組，匯出檔未分組。珠寶洞 #61419 在本階段缺少相鄰點 #26905，請略過孤立點。檔內已有重裝緩衝，本站建議等永生穩定後再取。</p>}
@if(at>=2){<p>Whispers of Doom 讓詛咒上限多一個，代價是啟動延遲加倍。確認點出後再同時用時空鎖鏈和絕望。</p>}
@if(at>=3){<p>第一組強化混沌主攻，第二組強化絕望。點選圓點看名稱，昇華另列於下方。</p>}
@if(at===4){<p>滿血文字提到 Mental Alacrity 和 Spiral into Mania，但匯出檔未列這兩點。此圖採用檔案，保留兩者差異。</p>}
@if(at===5){<p>低血檔包含 Final Barrage、Overzealous 與強化屏障。共用加單一組共 126 筆，超過本站 123 點預算，請依遊戲可用點數取捨。Quick Response 未在此檔確認。</p>}
<div class="picks">@for(n of groups;track n;let i=$index){<button [style.color]="colors[i]" [attr.aria-pressed]="focus===i" (click)="focus=focus===i?-1:i">{{n}}</button>}</div>
<svg style="width:100%;max-height:440px;background:#0c1219" [attr.viewBox]="box" aria-label="原作者天賦連線">
<rect x="-88" y="-1579" width="176" height="176" fill="white"/>
@for(to of nodes[54447][3];track to){@if(ids.includes(to)){<line x1="0" y1="-1491" [attr.x2]="nodes[to][1]" [attr.y2]="nodes[to][2]" stroke="#fff" stroke-width="24"/>}}
@for(id of ids;track id){@for(to of nodes[id][3];track to){@if(ids.includes(to)){<line [attr.x1]="nodes[id][1]" [attr.y1]="nodes[id][2]" [attr.x2]="nodes[to][1]" [attr.y2]="nodes[to][2]" stroke="#82765e" stroke-width="24"/>}}}
@for(id of ids;track id){<circle [attr.cx]="nodes[id][1]" [attr.cy]="nodes[id][2]" [attr.r]="id===selected?115:nodes[id][4]?80:52" [attr.fill]="id===selected?'white':colors[group(id)]" [attr.opacity]="focus<0||group(id)===focus?1:0.24" (click)="selected=id"><title>{{nodes[id][0]}}</title></circle>}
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
 get tree(){return trees[this.at]}
 ids:number[]=[];box='';
 choose(i:number){
  this.at=i;this.from=i?i-1:0;this.focus=-1;this.selected=0;this.ids=this.tree.slice(0,3).flat();
  const x=[0,...this.ids.map(id=>nodes[id][1])],y=[-1491,...this.ids.map(id=>nodes[id][2])];
  this.box=[Math.min(...x)-160,Math.min(...y)-160,Math.max(...x)-Math.min(...x)+320,Math.max(...y)-Math.min(...y)+320].join(' ');
 }
 group(id:number){return this.tree.findIndex(a=>a.includes(id))}
 label(id:number){return nodes[id][0]+' · '+id}
 labels(ids:number[]){return ids.map(id=>this.label(id)).join('、')||'無'}
 get changes(){return compare(this.from,this.at)}
 get source(){return build+(this.at?'?ws-ngf5-f7d82102-7e77-4a44-ad24-33b67e8ae7bf=activeVariantId%2C'+['',2,3,4,'default-variant','1bde2724-6aae-4e79-8e8b-fab71ebdb04e'][this.at]:'')}
}
