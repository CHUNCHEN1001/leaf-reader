import {Component,Input,Output,EventEmitter} from '@angular/core';
import {profile,variant,mode,available,setup,visible,recommend,names,instructions,Row} from './loadouts';
import {build} from './data';
export const stones=[
 '第一章｜未查到固定低階石。兩孔就能打完本章，先留到第二章給骸骨風暴。',
 '第二章｜低階石。原作者列掩埋神殿（Buried Shrines）的賽季獎勵，先看瓦雷克任務面板。一般戰役另有輪替點，順路找骨坑、凱斯城、失落之城其中一處，不是三張各一顆。',
 '第三章｜低階石。回高塔營地前的風沙沼澤，找兩隻相鄰的稀有怪，擊敗後開旁邊的寶箱。若已拿過，不必反覆重刷。再查第二章賽季獎勵。',
 '第四章｜高階石。原作者列尼加卡努（Ngakanu）賽季獎勵，先看任務面板。拿到後先開靈魂吸取第四孔。',
 '第五章｜未核實本章有固定工匠石。缺第四孔先回查第四章尼加卡努的賽季獎勵，缺第三孔先查風沙沼澤。',
 '第六章｜未核實本章有固定工匠石。低階查第三章風沙沼澤，高階查第四章尼加卡努。沒有完美石也能進輿圖。',
 '輿圖前期｜以地圖掉落或交易補缺，未確認保證掉落的地圖。完美石優先留給長期主力。',
 '輿圖後期｜缺完美石可比較交易價格或繼續刷圖，未確認固定取得點。有第五顆合適輔助再投入。'
];
@Component({selector:'chapter-links',template:`
<section class="ledger">
<small>{{names[act]}}　／　DEADRABB1T · 2026.12.27</small>
<h2>{{planner?'技能與開孔規劃':'本章技能串法'}}</h2>
@if(act>=6){<div class="picks"><button [attr.aria-pressed]="!p.low" (click)="setLow(false)">滿血 · 9 組</button><button [attr.aria-pressed]="p.low" (click)="setLow(true)">低血 · 8 組</button></div>}
@if(!planner&&(chapter===4||chapter===5)){<p>{{chapter===4?'沿用第四章。先取得 40 精魂，再檢查常駐技能。':'沿用第四章。確認輔助階級、三抗與戰役獎勵。'}}</p>}
<details [open]="planner||chapter<4||chapter>=6"><summary>{{chapter===4||chapter===5?'沿用第四章 · ':''}}查看配置與操作</summary>
@if(!sockets){
<p>{{branch==='staff'?'雕像 → 靈魂吸取 → 瘟疫，疊衰敗後遠距施放靈體撕裂。升級靠更換長杖，先核對新杖孔數、護盾和抗性。':act<6?info[0]:act===6?'T1 到 T15 可沿用滿血。先把連鎖升 III，靈魂吸取的極盛 II 換毒辣，補審慎。':'高投資選配，沒有必轉等級。滿血仍可打巔峰。低血穩定後才把靈魂吸取的毒辣換極盛 II，並調整雕像和瘟疫。'}}</p>
@if(act<2){
<div class="picks"><button [attr.aria-pressed]="!alt" (click)="alt=false">貪婪蟲群 · 作者圖示</button><button [attr.aria-pressed]="alt" (click)="alt=true">凋零光環 · 替代</button></div>
<p>第一章取得精魂後二選一。若已經開凋零光環，不必為了對齊展示圖重新刻蟲群。</p>
}@else if(act>=6){
<div class="picks"><a [href]="'#passives/tree'+(act===6?4:5)">原作者天賦與差異</a><a [href]="source" target="_blank" rel="noopener">原作者此版本 ↗</a></div>
<h3>{{act===6?'EARLY ENDGAME｜滿血施速':'ENDGAME（LOW LIFE）｜如何壓血'}}</h3>
@if(act===6){
<p>先取得永生（Eternal Life），有能量護盾時生命才會鎖住。配合無魂型態、重裝緩衝與阿茲里的蔑視。作者文字提到兩個施速節點，匯出檔未列，詳見天賦對照。</p>
<p>清圖用瘟疫 → 靈魂吸取。瘟疫表中的「衰敗」是輔助寶石 Decay，與靈魂抽取消耗的同名狀態分開看。打王先放雕像、手放絕望，再掛兩招，{{branch==='staff'?'遠距施放靈體撕裂':'等安全空檔引導抽取'}}。</p>
}@else{
<p>處刑 III 可強化對低血敵人的擊中，角色自己低血也有額外傷害。<a class="gold" href="https://poe2db.tw/tw/Tecrods_Gaze">特克羅德的邪眼</a>裝在鞋上可在低血時增加 10% 移速。Quick Response 的舊版說明涉及提早回盾，本次 GGG 表及作者低血檔未找到同名點，請勿照舊版洗點。</p>
<details><summary>轉型檢查 · 已確認 {{done}} / {{tasks.length}}</summary>@for(t of tasks;track t;let i=$index){<p><label><input type="checkbox" [checked]="!!p.checks[i]" (change)="p.checks[i]=!p.checks[i];updated.emit()"> {{t}}</label></p>}</details>
<p>先備妥永生、阿茲里的蔑視、艾雅面紗（Visage of Ayah）、活栓（Lifetap）及退點費用。換回戰鬥裝後，護盾要能穩定回充，元素與混沌抗性都要達上限。常破盾就先留滿血。</p>
<ol><li>在安全且能施法的地方換上艾雅面紗，依作者步驟退掉強化屏障（Enhanced Barrier）。確認能量護盾已歸零，否則先停。</li>
<li>暫時把活栓串進黑暗雕像，逐次施放並看生命。<a class="gold" href="https://poe2db.tw/us/Low_Life">低血判定為最大生命的 35% 以下（含）</a>。作者操作段寫低於 35%，摘要目標低於 30%。例如最大生命 2,000，700 已符合，不必硬壓到 600 以下。</li>
<li>換回阿茲里的蔑視，拆掉活栓、還原下表雕像。等護盾回來，再按換裝後的最大生命重算比例。若要補回強化屏障，補點後也要重查。</li></ol>
<p><a class="gold" href="https://poe2db.tw/us/Final_Barrage">Final Barrage</a> 在低血時增加 20% 施速，滿血時降低 10%。若要回滿血，先在安全處解除護盾鎖血並回復生命，再換回滿血裝與天賦。Wondertrap 是低血稀有度選配。</p>
<p>項鍊塗油用 Reverberation 擴大瘟疫傳播，偏輸出選 Spaghettification，偏防禦選 Calibration。作者天賦紅線是第一組，綠線是第二組，後者主強化絕望。</p>
}
<p>兩版作者均註記 Eldritch Empowerment 可能異常消耗護盾，改用 Rupture the Soul。這是 12/27 攻略的選擇。本站 123 點圖僅示範滿血共用點法。<a class="gold" [href]="source+'#2fa1efc4-54e6-4bc6-9cda-959f5daf4cbb-passive-tree'" target="_blank" rel="noopener">對照原版天賦樹 ↗</a></p>
<a class="gold" href="#gear/endgear">共用裝備、珠寶與插槽 →</a><h3>武器與精魂</h3>
<p>第一組放靈魂吸取、瘟疫、黑暗雕像、{{branch==='staff'?'靈體撕裂':'靈魂抽取'}}。第二組手放絕望。{{act===7?'作者天賦文字另提第二組可用咒符之力，但低血技能表未列，故保留八組。':'咒符之力（Sigil of Power）可由鳴響長杖提供。'}}</p>
<p>作者兩套匯出範例的項鍊都提供 43 精魂，戰役 100 加上後有 143。面板列 60 精魂，只對應凋零光環與恢復期各 30。若瀆神串時空鎖鏈再算 60，基礎合計 {{act===7?'120，清晰 I 再加 10，共 130':'120'}}。請看遊戲實際保留。本站建議只有 100 時先開瀆神與恢復期，靠雕像的凋零之觸補凋零。只有一個詛咒名額時，打王先停瀆神再手放絕望。</p>
<div class="picks"><button [attr.aria-pressed]="branch==='extract'" (click)="branch='extract'">法器 · 靈魂抽取</button><button [attr.aria-pressed]="branch==='staff'" (click)="branch='staff'">長杖 · 靈體撕裂</button></div>
<p>作者原表輔助需求（力／敏／智）為 {{act===6?'35／40／90':'30／35／95'}}。這是原表數值，換長杖後以遊戲面板為準。</p>
}@else{
<p><strong>精魂 60｜瀆神串時空鎖鏈</strong>　時空鎖鏈是放進瀆神的主動詛咒，絕望獨立手放。只有 60 精魂先關凋零光環。未取得第三章女巫獎勵前先用第二章配置。只有一個詛咒名額時，打王可暫停瀆神，避免覆蓋絕望。</p>
<div class="picks">
@if(act===2){<button [attr.aria-pressed]="branch==='bone'" (click)="branch='bone'">骸骨風暴</button>}
<button [attr.aria-pressed]="branch==='staff'" (click)="branch='staff'">33 等起 · 撕裂長杖</button>
<button [attr.aria-pressed]="branch==='extract'" (click)="branch='extract'">41 等起 · 靈魂抽取</button>
</div>
<p>{{branch==='staff'?'長杖附帶靈體撕裂，換杖時重新填孔。':branch==='bone'?'保留骸骨風暴，換好單體技能再拔。':'41 等、74 智慧用等級 11 寶石刻靈魂抽取。'}}</p>
}
@if(act<6&&branch!=='staff'){<label><input type="checkbox" [checked]="p.bolt" (change)="p.bolt=!p.bolt;updated.emit()"> 已裝凋零法杖</label>
@if(p.bolt){<p><a class="gold" href="https://poe2db.tw/tw/Chaos_Bolt">混沌弩箭</a> → 凋零之觸 → 疾速施法 I。武器自帶，打王時每次擊中施加 1–3 層凋零，持續 4 秒。兩孔即可。</p>}}
}
<div class="picks"><button [attr.aria-pressed]="!limited" (click)="limited=false">{{branch==='staff'||alt||act===2&&branch==='extract'?'替代配置':'作者技能表'}}</button>
<button [attr.aria-pressed]="limited" (click)="limited=true">過渡 · 依我的孔數</button></div>
<p>{{limited?'只列裝得下的輔助，兩孔取捨為本站建議。':'綠底為已記錄孔位，金框為尚缺孔位。表格是目標組合，實際先後看下方開孔建議。'}} 沒拿到 II 階先用 I 階。每招預設兩孔，可直接更改。</p>
@for(row of rows;track row[0]){
 <div class="socket"><label><b>{{row[0]}}</b>
 @if(row.length>1){<br><select [attr.aria-label]="row[0]+'孔數'" (change)="counts[row[0]]=+$any($event.target).value;updated.emit()">@for(n of [2,3,4,5];track n){<option [value]="n" [selected]="n===owned(row)">{{n}} 孔</option>}</select>}</label>
 <div>@for(x of visible(row,act,owned(row),limited);track x;let j=$index){<span [class.ready]="j<owned(row)" [class.focused]="j>=owned(row)">{{j+1}}　{{x}}</span>}@empty{<small>無指定輔助</small>}</div></div>
}
@if(!planner||sockets){
<h3>下一顆工匠石給誰？</h3>
<div class="picks">@for(t of ['低階 · 3 孔','高階 · 4 孔','完美 · 5 孔'];track t;let i=$index){<button [attr.aria-pressed]="tier===i" (click)="tier=i">{{t}}</button>}</div>
<p aria-live="polite"><strong>{{recommend(act,rows,counts,tier+3)}}</strong></p>
<p><a class="gold" href="https://www.poe2wiki.net/wiki/Jeweller%27s_Orb">工匠石可直接設定孔數</a>，兩孔可直升四或五孔。武器技能要對裝備使用，換裝不轉移。標示「本站建議」的順序供缺孔時參考。</p>
@if(act===1){<p>作者指定低階石先給骸骨風暴，再給靈魂吸取。已換掉的技能可略過。</p>}
<p>{{stones[chapter]}}</p>}@else{<a class="gold" href="#skills/sockets">查看開孔順序 →</a>}
@if(!sockets&&act<6){<h3>寶石養成順序</h3>
<p><b>輔助調整</b>　{{info[1]}}</p><p><b>技能等級</b>　{{info[2]}}</p><p><b>品質</b>　{{info[3]}}</p>
@if(branch==='staff'){<p>長杖路線略過骸骨風暴與靈魂抽取的投資，優先比較武器自帶技能等級。</p>}
@if(act>0){<details><summary>武器組怎麼設定？</summary>
@if(branch==='bone'){<p>第二章累積 8 點武器組天賦後，第一組裝混沌法術等級與傷害武器，第二組裝物理法術等級武器。在技能面板展開各招設定，靈魂吸取、瘟疫只勾第一組，骸骨風暴、屍術矢只勾第二組。交替施放，檢查武器是否切換與精魂是否足夠。</p>}
@if(branch!=='bone'){<p>第四章作者以第一組放靈魂吸取、瘟疫、雕像，第二組手放絕望。只有一把好武器可先用全部法術等級，技能保持共用。本站天賦圖示範共用點法，沒有強制分組。</p>}</details>}}
</details><div class="picks"><a href="#skills/spirit">精魂試算</a><a href="#skills/mechanics">凋零與衰敗</a>
@if(act<6){<a [href]="source" target="_blank" rel="noopener">核對原作者 {{act>=3?'第四章至戰役結束':names[act]}} ↗</a>}</div>
</section>`})
export class ChapterLinks{
 @Input() planner=false;
 @Input() level=1;
 @Input() counts:Record<string,number>={};
 @Output() updated=new EventEmitter<void>();
 @Input() p=profile(); @Input() sockets=false;
 chapter=0;tier=0;
 tasks=['作者操作 · 已取得永生與阿茲里的蔑視','作者操作 · 備妥艾雅面紗及活栓','作者操作 · 確認強化屏障與退點費用','本站檢查 · 四抗達標且能穩定回盾','本站檢查 · 已準備低血收益並保留原裝'];
 get done(){return this.p.checks.filter(Boolean).length}
 setLow(v:boolean){this.p.low=v;this.updated.emit()}
 get branch(){return mode(this.chapter,this.p)}
 set branch(b:string){this.p.staff=b==='staff';if(this.chapter===2)this.p.third=b==='extract';this.updated.emit()}
 get limited(){return this.p.limited}
 set limited(v:boolean){this.p.limited=v;this.updated.emit()}
 get alt(){return this.p.alt}
 set alt(v:boolean){this.p.alt=v;this.updated.emit()}
 @Input() set act(a:number){this.chapter=a;this.tier=a>=6?2:a>=3?1:0}
 get act(){return variant(this.chapter,this.p)}
 names=names;stones=stones;visible=visible;recommend=recommend;
 get info(){if(this.act===2&&this.branch==='extract')return ['已換靈魂抽取，先疊衰敗，王收招再引導。','本站建議將抽取補到極速苦痛 II、毒辣與細思施法。','靈魂吸取 → 靈魂抽取 → 黑暗雕像 → 絕望 → 瀆神 → 時空鎖鏈 → 瘟疫','先保留給長期主力。'];if(this.branch==='staff')return ['','用武器自帶的靈體撕裂，遠距消耗衰敗。','靈魂吸取 → 黑暗雕像 → 絕望 → 瀆神 → 時空鎖鏈 → 瘟疫','本站建議先升靈魂吸取。'];return instructions[this.branch==='extract'?3:Math.min(3,this.act)]}
 get rows(){return setup(this.act,this.branch,this.alt)}
 owned(row:Row){return this.counts[row[0]]||2}
 get source(){return build+(this.act?'?ws-ngf5-f7d82102-7e77-4a44-ad24-33b67e8ae7bf=activeVariantId%2C'+(this.act===7?'1bde2724-6aae-4e79-8e8b-fab71ebdb04e':this.act===6?'default-variant':Math.min(this.act+1,4)):'')}
}
@Component({selector:'aura-guide',template:`
@if(!spirit){<section class="ledger" id="mechanics">
<small>機制速讀 · 1.0</small><h2>凋零放大持續傷害，衰敗留給抽取</h2>
<p><strong>凋零光環是你開的技能，凋零是敵人身上的狀態。</strong> 光環定期對範圍內的敵人施加凋零。每層使敵人承受的持續傷害增加 5%，上限 10 層。它本身不扣血，開著也不代表已疊滿。離開範圍就不再靠光環補層。</p>
<p>假設沒有其他承受傷害修正，原本每秒 1,000 點的持續傷害，4 層時是 1,200，10 層時是 1,500。骸骨風暴的物理擊中不吃這項加成。</p>
<p><strong>衰敗不用開，也不占精魂。</strong> 瘟疫與靈魂吸取造成持續傷害時還會在敵人身上累積衰敗。它本身不扣血，凋零光環也不會幫你累積。觀察敵人身上的紫色裂紋，完全衰敗代表可供消耗至少 3 秒。</p>
<p>清怪先瘟疫，再對同一隻放靈魂吸取，死亡時把減益傳給附近敵人。使用撕裂長杖或靈魂抽取後才需要消耗衰敗。打王先放雕像和絕望、掛上兩招，走位等裂紋出現。{{p.staff?"使用靈體撕裂在遠距消耗衰敗。":"王收招才靠近引導靈魂抽取，衰敗耗盡或王要出招就先停。"}}</p>
</section>
}@else{<section class="ledger" id="spirit"><h2>精魂保留與第三章換光環</h2>
<p>可以。在技能面板打開凋零光環的輔助孔，把相容的輔助寶石放進去，再確認光環已啟動。精魂是常駐技能占用的額度，關掉就歸還，不會每秒扣。剩餘 0 但光環亮著很正常。</p>
<p><strong>第三章優先換瀆神</strong>　等級 9 精魂寶石刻瀆神，另刻時空鎖鏈放進去，讓周圍敵人減速。每個插入的詛咒基礎保留 60。絕望另外手放，只有一個詛咒名額時打王先停掉瀆神。</p><h3>凋零光環的輔助</h3><p><strong>第一孔 · 延長持續時間 I</strong>　延長敵人身上的凋零，讓不同層有更多時間重疊。以 6 秒、30% 更多持續時間為例，每次變 7.8 秒。光環本身仍持續開啟。</p>
<p><strong>第二孔 · 清晰 I（選配）</strong>　幫助回魔，另保留 10 精魂。只有 30 時先留空。取得無魂型態後，先比較插入前後的每秒魔力回復，再決定要不要留。</p>
<div class="picks"><label>戰役精魂 <select [value]="p.base" (change)="p.base=+$any($event.target).value;updated.emit()">@for(v of [0,30,60,100];track v){<option [value]="v" [selected]="p.base===v">{{v}}</option>}</select></label>
@for(w of [0,1];track w){<button [attr.aria-pressed]="p.weapon===w" (click)="p.weapon=w;updated.emit()">武器 {{w+1}}</button>}
<label>此組裝備額外精魂 <input type="number" min="0" [value]="p.extra[p.weapon]" (change)="p.extra[p.weapon]=num($event);updated.emit()"></label></div>
<p>第一章 +30、第三章 +30、第五章 +40。下方預設為基礎保留，可依遊戲面板覆寫每列實際值。清晰若已算入光環請勿重複計入。</p>
<div class="picks"><button (click)="pick(1)">戰役瀆神</button><button (click)="pick(2)">滿血</button><button (click)="pick(3)">低血</button></div>
@for(label of labels;track label;let i=$index){<div class="picks"><label><input type="checkbox" [checked]="flags[i]" [disabled]="i===3&&!flags[1]" (change)="toggle(i)"> {{label}}</label><input type="number" min="0" [attr.aria-label]="label+'保留'" [value]="amount(i)" (change)="p.override[p.weapon*4+i]=num($event);updated.emit()"></div>}
<p aria-live="polite"><strong>總計 {{total}} · 需求 {{cost}} · {{cost>total?'差 '+(cost-total):'剩餘 '+(total-cost)}}</strong></p>
<p>{{hint}}</p><p>恢復期需主動使用以開始充能。只有 100 時可先試瀆神加恢復期，雕像靠凋零之觸疊層。試算勾選不會改動角色配置。</p>
<p>資料核對　<a class="gold" href="https://poe2db.tw/tw/Withered">凋零</a> · <a class="gold" href="https://poe2k.com/db/patch-notes/1.0/general">衰敗</a> · <a class="gold" href="https://poe2db.tw/tw/Spirit">精魂</a> · <a class="gold" href="https://poe2db.tw/tw/Withering_Presence">光環</a> · <a class="gold" href="https://hiddenstat.gg/poe2/zh-tw/items/clarity-i">清晰 I</a></p>
</section>}`})
export class AuraGuide{
 @Input() p=profile(); @Input() spirit=false; @Input() act=0; @Output() updated=new EventEmitter<void>();
 flags=[false,true,false,false];labels=['瀆神＋時空鎖鏈','凋零光環','恢復期','清晰 I'];
 ngOnChanges(){this.pick(this.act>=6?this.p.low?3:2:this.act>=2?1:0)}
 pick(i:number){this.flags=[i>0,i!==1,i>=2,i===3]}
 toggle(i:number){this.flags[i]=!this.flags[i];if(!this.flags[1])this.flags[3]=false}
 num(e:Event){return Math.max(0,Math.floor(Number((e.target as HTMLInputElement).value)||0))}
 amount(i:number){return this.p.override[this.p.weapon*4+i]??[60,30,30,10][i]}
 get total(){return available(this.p)}
 get cost(){return this.flags.reduce((s,on,i)=>s+(on?this.amount(i):0),0)}
 get hint(){let gap=this.cost-this.total;if(gap<=0)return '可開啟勾選項目，其他保留另計。';let off=[];for(let i of [3,1,2,0])if(this.flags[i]&&this.amount(i)){off.push(this.labels[i]);gap-=this.amount(i);if(gap<=0)break}return '可補足精魂，或先停用 '+off.join('、')}
}
