import {Component,Input} from '@angular/core';
import {slots} from './field';
export const stones=[
 '第一章｜未查到固定低階石。兩孔就能打完本章，先留石給靈魂吸取。',
 '第二章｜低階石。原作者列掩埋神殿（Buried Shrines）的賽季獎勵，先看瓦雷克任務面板。一般戰役另有輪替點，順路找骨坑、凱斯城、失落之城其中一處，不是三張各一顆。',
 '第三章｜低階石。回高塔營地前的風沙沼澤，找兩隻相鄰的稀有怪，擊敗後開旁邊的寶箱。若已拿過，不必反覆重刷。再查第二章賽季獎勵。',
 '第四章｜高階石。原作者列尼加卡努（Ngakanu）賽季獎勵，先看任務面板。拿到後先開靈魂吸取第四孔。',
 '第五章｜未核實本章有固定工匠石。缺第四孔先回查第四章尼加卡努的賽季獎勵，缺第三孔先查風沙沼澤。',
 '第六章｜未核實本章有固定工匠石。低階查第三章風沙沼澤，高階查第四章尼加卡努。沒有完美石也能進輿圖。',
 '輿圖前期｜以地圖掉落或交易補缺，未確認保證掉落的地圖。完美石優先留給長期主力。',
 '輿圖後期｜缺完美石可比較交易價格或繼續刷圖，未確認固定取得點。有第五顆合適輔助再投入。'
];
const phases=[
 {min:1,title:'1–5 等',ids:[1],tip:'海灘用屍術矢，進城刻瘟疫。神秘營區拿火山打王，取得等級 2 寶石再刻纏繞清怪。這三招先裸用，第一顆輔助給瘟疫，第二孔等靈魂吸取有兩顆輔助再補。'},
 {min:6,title:'6–13 等',ids:[0,1],tip:'等級 3 寶石、14 智慧刻靈魂吸取。瘟疫和靈魂吸取打同一隻，打王仍可補火山（不串輔助）。'},
 {min:14,title:'14–30 等',ids:[0,1,2],tip:'28 智慧、等級 5 寶石換骸骨風暴打王。第一顆低階石通常給靈魂吸取。只卡王且還會用很久才先開骸骨風暴。'},
 {min:31,title:'31–40 等',ids:[0,1,2,3,4],tip:'57 智慧、兩顆等級 9 寶石，先雕像再絕望。只有一顆低階石就只開靈魂吸取，其他招用兩孔。若極盛 I 只有一顆，先給骸骨風暴，靈魂吸取第三孔暫放細思施法或留空。'},
 {min:41,title:'41 等起',ids:[0,1,3,4,5],tip:'74 智慧、等級 11 寶石刻靈魂抽取。能穩定引導才換掉骸骨風暴。下一顆低階石先給抽取。若改用撕裂長杖的靈體撕裂，跳過抽取這列，先不投石。'}
];
const choices=[[0,1,2],[2,3],[3,4],[4],[4],[4],[4],[4]];
@Component({selector:'chapter-links',template:`
<section class="ledger">
<small>滿血巫妖 · 本站配法</small><h2>本章技能串法</h2>
@if(options.length>1){<div class="picks">@for(i of options;track i){<button [attr.aria-pressed]="active===i" (click)="pick=i">{{phases[i].title}}</button>}</div>}
<p>{{phase.tip}}</p>
<p>左到右依序裝入。綠底是你記錄的孔位，金框是本階段建議補的孔，未開就跳過。羅馬數字代表輔助階級，有低階版本就先用。</p>
@for(i of phase.ids;track i){<div class="socket"><b>{{slots[i][0]}}</b><div>
@for(x of row(i);track $index;let j=$index){<span [class.ready]="j<owned(i)" [class.focused]="j>=owned(i)">{{j+1}}　{{x}}</span>}
</div></div>}
<div class="socket"><b>凋零光環</b><div><span>1　延長持續時間 I</span><span>2　{{act<2?'留空':'清晰 I（選配）'}}</span></div></div>
<p>{{spirit[act]}} 若尚未取得第一顆精魂寶石，先略過光環。留空不影響啟動。</p>
<h3>工匠石去哪拿？</h3><p>{{stones[act]}}</p>
<p>低階開第三孔，高階開第四孔，完美開第五孔。只算輔助孔。賽季獎勵以當前面板為準。</p>
<div class="picks"><a href="#skills/sockets">記錄孔數與開孔順序</a><a href="#skills/mechanics">凋零與衰敗</a><a href="#skills/spirit">精魂試算</a></div>
</section>`})
export class ChapterLinks{
 @Input() level=1;
 @Input() counts:Record<string,number>={};
 private chapter=0;
 @Input() set act(a:number){this.chapter=a;this.pick=-1}
 get act(){return this.chapter}
 slots=slots;stones=stones;phases=phases;pick=-1;
 spirit=['弗雷索恩擊敗迷霧之王，使用獎勵後有 30 精魂。','30 精魂先留給光環，清晰 I 會超額。','阿札克泥沼打尹娜杜克後由 30 升到 60，再考慮清晰 I。','60 精魂先維持光環，回魔夠就不必放清晰 I。',...Array(4).fill('第五章凋落陵墓擊敗凋落憎惡後達 100。預設維持光環與手動絕望。清圖改瀆神串時空鎖鏈時，注意保留和詛咒上限。')];
 get options(){return choices[this.act]}
 get active(){return this.pick>=0?this.pick:this.options.filter(i=>phases[i].min<=this.level).at(-1)??this.options[0]}
 get phase(){return phases[this.active]}
 owned(i:number){return this.counts[slots[i][0]]||2}
 row(i:number){
 const goal=[this.act>=6?5:this.act>=3?4:this.act>=1?3:2,this.act>=5?3:2,2,this.act>=4?3:2,2,this.act>=4?4:3][i];
 if(this.active===0)return [slots[i][1]];return slots[i].slice(1,1+Math.max(goal,this.owned(i))).filter(x=>!['停投','留石'].includes(x)).map(x=>this.act>=5&&['極速苦痛 I','極盛 I'].includes(x)?x+'I':x);
 }
}
@Component({selector:'aura-guide',template:`
<section class="ledger" id="mechanics">
<small>機制速讀 · 1.0</small><h2>凋零放大持續傷害，衰敗留給抽取</h2>
<p><strong>凋零光環是你開的技能，凋零是敵人身上的狀態。</strong> 光環定期對範圍內的敵人施加凋零。每層使敵人承受的持續傷害增加 5%，上限 10 層。它本身不扣血，開著也不代表已疊滿。離開範圍就不再靠光環補層。</p>
<p>假設沒有其他承受傷害修正，原本每秒 1,000 點的持續傷害，4 層時是 1,200，10 層時是 1,500。骸骨風暴的物理擊中不吃這項加成。</p>
<p><strong>衰敗不用開，也不占精魂。</strong> 瘟疫與靈魂吸取造成持續傷害時還會在敵人身上累積衰敗。它本身不扣血，凋零光環也不會幫你累積。觀察敵人身上的紫色裂紋，完全衰敗代表可供消耗至少 3 秒。</p>
<p>清怪先瘟疫，再對同一隻放靈魂吸取，死亡時把減益傳給附近敵人。41 等前不用管衰敗。之後打王先放雕像和絕望、掛上兩招，走位等裂紋出現。王收招才靠近引導靈魂抽取，衰敗耗盡就失去額外傷害，王要出招就先停。遠距替代是靈體撕裂。</p>
</section>
<section class="ledger" id="spirit"><h2>光環可以串輔助嗎？</h2>
<p>可以。在技能面板打開凋零光環的輔助孔，把相容的輔助寶石放進去，再確認光環已啟動。精魂是常駐技能占用的額度，關掉就歸還，不會每秒扣。剩餘 0 但光環亮著很正常。</p>
<p><strong>第一孔 · 延長持續時間 I</strong>　延長敵人身上的凋零，讓不同層有更多時間重疊。以 6 秒、30% 更多持續時間為例，每次變 7.8 秒。光環本身仍持續開啟。</p>
<p><strong>第二孔 · 清晰 I（選配）</strong>　幫助回魔，另保留 10 精魂。只有 30 時先留空。取得無魂型態後，先比較插入前後的每秒魔力回復，再決定要不要留。</p>
<div class="picks">@for(n of [30,60,100];track n){<button [attr.aria-pressed]="total===n" (click)="total=n">{{n}} 精魂</button>}</div>
<label><input type="checkbox" [checked]="on" (change)="on=!on"> 凋零光環 30</label>　
<label><input type="checkbox" [checked]="clarity" (change)="clarity=!clarity"> 串清晰 I +10</label>
<p aria-live="polite"><strong>需求 {{cost}}　·　{{cost>total?'差 '+(cost-total)+'，請先拆清晰 I':'剩餘 '+(total-cost)}}</strong></p>
<p>此處只試算這組光環，關閉時輔助也不占用。第一章迷霧之王 +30、第三章尹娜杜克 +30、第五章凋落憎惡 +40。換武器後若無法啟動，檢查該組裝備提供的精魂、其他常駐技能和輔助的保留值。</p>
<p>資料核對　<a class="gold" href="https://poe2db.tw/tw/Withered">凋零</a> · <a class="gold" href="https://poe2k.com/db/patch-notes/1.0/general">衰敗</a> · <a class="gold" href="https://poe2db.tw/tw/Spirit">精魂</a> · <a class="gold" href="https://poe2db.tw/tw/Withering_Presence">光環</a> · <a class="gold" href="https://hiddenstat.gg/poe2/zh-tw/items/clarity-i">清晰 I</a></p>
</section>`})
export class AuraGuide{total=30;on=true;clarity=false;get cost(){return this.on?(this.clarity?40:30):0}}
