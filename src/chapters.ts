import {Component,Input,Output,EventEmitter} from '@angular/core';
import {setup,visible,recommend,names,instructions,Row} from './loadouts';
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
@if(planner){<label>查看章節 <select (change)="act=+$any($event.target).value">@for(n of names;track n;let i=$index){<option [value]="i" [selected]="act===i">{{n}}</option>}</select></label>}
<p>{{act<6?info[0]:act===6?'T1 到 T15 可沿用滿血。先把連鎖升 III，靈魂吸取的極盛 II 換毒辣，補審慎。':'高投資選配，沒有必轉等級。滿血仍可打巔峰。低血穩定後才把靈魂吸取的毒辣換極盛 II，並調整雕像和瘟疫。'}}</p>
@if(act<2){
<div class="picks"><button [attr.aria-pressed]="!alt" (click)="alt=false">貪婪蟲群 · 作者圖示</button><button [attr.aria-pressed]="alt" (click)="alt=true">凋零光環 · 替代</button></div>
<p>第一章取得精魂後二選一。若已經開凋零光環，不必為了對齊展示圖重新刻蟲群。</p>
}@else if(act>=6){
<div class="picks"><a href="#act6/links">滿血 · 9 組</a><a href="#act7/links">低血 · 8 組</a><a [href]="source" target="_blank" rel="noopener">原作者此版本 ↗</a></div>
<h3>{{act===6?'EARLY ENDGAME｜滿血施速':'ENDGAME（LOW LIFE）｜如何壓血'}}</h3>
@if(act===6){
<p>先取得永生（Eternal Life），有能量護盾時生命才會鎖住。配合無魂型態、重裝緩衝與阿茲里的蔑視。施速走 Mental Alacrity 和 Spiral into Mania，跳過 Final Barrage 與 Quick Response。</p>
<p>清圖用瘟疫 → 靈魂吸取。瘟疫表中的「衰敗」是輔助寶石 Decay，與靈魂抽取消耗的同名狀態分開看。打王先放雕像、手放絕望，再掛兩招，等安全空檔引導抽取。</p>
}@else{
<p>先備妥永生、阿茲里的蔑視、艾雅面紗（Visage of Ayah）、活栓（Lifetap）及退點費用。換回戰鬥裝後，護盾要能穩定回充，元素與混沌抗性都要達上限。常破盾就先留滿血。</p>
<ol><li>在安全且能施法的地方換上艾雅面紗，依作者步驟退掉強化屏障（Enhanced Barrier）。確認能量護盾已歸零，否則先停。</li>
<li>暫時把活栓串進黑暗雕像，逐次施放並看生命。<a class="gold" href="https://poe2db.tw/us/Low_Life">低血判定為最大生命的 35% 以下（含）</a>。作者操作段寫低於 35%，摘要目標低於 30%。例如最大生命 2,000，700 已符合，不必硬壓到 600 以下。</li>
<li>換回阿茲里的蔑視，拆掉活栓、還原下表雕像。等護盾回來，再按換裝後的最大生命重算比例。若要補回強化屏障，補點後也要重查。</li></ol>
<p><a class="gold" href="https://poe2db.tw/us/Final_Barrage">Final Barrage</a> 在低血時增加 20% 施速，滿血時降低 10%。若要回滿血，先在安全處解除護盾鎖血並回復生命，再換回滿血裝與天賦。Wondertrap 是低血稀有度選配。</p>
<p>項鍊塗油用 Reverberation 擴大瘟疫傳播，偏輸出選 Spaghettification，偏防禦選 Calibration。作者天賦紅線是第一組，綠線是第二組，後者主強化絕望。</p>
}
<p>兩版作者均註記 Eldritch Empowerment 可能異常消耗護盾，改用 Rupture the Soul。這是 12/27 攻略的選擇。本站 123 點圖僅示範滿血共用點法。<a class="gold" [href]="source+'#2fa1efc4-54e6-4bc6-9cda-959f5daf4cbb-passive-tree'" target="_blank" rel="noopener">對照原版天賦樹 ↗</a></p>
<details><summary>裝備升級順序、珠寶與插槽</summary>
<p>先換高護盾胸甲，Flowing Raiment 可補回魔。頭盔選阿茲里的蔑視，優先高生命轉護盾數值，汙染雙孔留到後期。手、鞋、腰帶先護盾，再抗性、生命。</p>
<p>攻擊先升武器和項鍊。撕裂長杖依序看混沌技能等級、更多法術傷害、施速、凋零效果。項鍊找混沌等級、固定護盾、百分比護盾，再看法傷或施速。戒指找混沌傷害、施速、抗性與生命。</p>
<p>珠寶前綴選最大護盾與法術或混沌傷害，常破盾可改充能速度或提早充能。後綴選施速，搭配回魔或護盾暈眩門檻。打王可補凋零效果。</p>
<p>作者插槽範例：單手法杖用全法術 +1 與 Greater Iron Rune，法器用 Atmohua’s Soul Core of Retreat，胸甲用 Greater Iron Rune，頭用 Talisman of Egrin，手用 Fenumus’ Rune of Draining，鞋用 Iron Rune。缺混抗先看 Soul Core of Tacati。</p></details>
<h3>武器與精魂</h3>
<p>第一組放靈魂吸取、瘟疫、黑暗雕像、靈魂抽取。第二組手放絕望。{{act===7?'作者天賦文字另提第二組可用咒符之力，但低血技能表未列，故保留八組。':'咒符之力（Sigil of Power）可由鳴響長杖提供。'}}</p>
<p>作者面板列 60 精魂，只對應凋零光環與恢復期各 30。若瀆神串時空鎖鏈再算 60，基礎合計 {{act===7?'120，清晰 I 再加 10，共 130':'120'}}。請看遊戲實際保留。本站建議只有 100 時先開瀆神與恢復期，靠雕像的凋零之觸補凋零。只有一個詛咒名額時，打王先停瀆神再手放絕望。</p>
<div class="picks"><button [attr.aria-pressed]="branch==='extract'" (click)="branch='extract'">原表 · 靈魂抽取</button><button [attr.aria-pressed]="branch==='staff'" (click)="branch='staff'">長杖 · 靈體撕裂</button></div>
<p>作者輔助需求（力／敏／智）為 {{act===6?'35／40／90':'30／35／95'}}。長杖替代採作者裝備段的串法，武器自帶技能不用工匠石。</p>
}@else{
<p><strong>精魂 60｜瀆神串時空鎖鏈</strong>　時空鎖鏈是放進瀆神的主動詛咒，絕望獨立手放。只有 60 精魂先關凋零光環。未打女巫先沿用上一章。只有一個詛咒名額時，打王可暫停瀆神，避免覆蓋絕望。</p>
<div class="picks">
@if(act===2){<button [attr.aria-pressed]="branch==='bone'" (click)="branch='bone'">骸骨風暴</button>}
<button [attr.aria-pressed]="branch==='staff'" (click)="branch='staff'">33 等起 · 撕裂長杖</button>
<button [attr.aria-pressed]="branch==='extract'" (click)="branch='extract'">41 等起 · 靈魂抽取</button>
</div>
<p>33 等可找撕裂長杖，武器自帶的靈體撕裂依可用孔數放輔助，不用工匠石。沒有合適長杖就等 41 等、74 智慧用等級 11 寶石刻靈魂抽取。換好再拔骸骨風暴。</p>
}
<div class="picks"><button [attr.aria-pressed]="!limited" (click)="limited=false">{{branch==='staff'||alt||act===2&&branch==='extract'?'替代配置':'原作者完整配置'}}</button>
<button [attr.aria-pressed]="limited" (click)="limited=true">過渡 · 依我的孔數</button></div>
<p>{{limited?'只列裝得下的輔助，兩孔取捨為本站建議。':'綠底為已記錄孔位，金框為尚缺孔位。表格是目標組合，實際先後看下方開孔建議。'}} 沒拿到 II 階先用 I 階。每招預設兩孔，可直接更改。</p>
@for(row of rows;track row[0]){
 <div class="socket"><label><b>{{row[0]}}</b>
 @if(row.length>1){<br><select [attr.aria-label]="row[0]+'孔數'" (change)="counts[row[0]]=+$any($event.target).value;updated.emit()">@for(n of [2,3,4,5];track n){<option [value]="n" [selected]="n===owned(row)">{{n}} 孔</option>}</select>}</label>
 <div>@for(x of visible(row,act,owned(row),limited);track x;let j=$index){<span [class.ready]="j<owned(row)" [class.focused]="j>=owned(row)">{{j+1}}　{{x}}</span>}@empty{<small>無指定輔助</small>}</div></div>
}
<h3>下一顆工匠石給誰？</h3>
<div class="picks">@for(t of ['低階 · 3 孔','高階 · 4 孔','完美 · 5 孔'];track t;let i=$index){<button [attr.aria-pressed]="tier===i" (click)="tier=i">{{t}}</button>}</div>
<p aria-live="polite"><strong>{{recommend(act,rows,counts,tier+3)}}</strong></p>
@if(act>=6){<p>終局原表列的是成品。缺孔取捨與工匠石順序為本站建議，請先確認有對應的輔助再開孔。</p>}@else{<p>作者指定第二章第一顆低階給骸骨風暴，第二顆給靈魂吸取。第四章第一顆高階給靈魂吸取。若已換招，跳過不再使用的技能。工匠石只算輔助插槽。</p>}
<p>{{stones[act]}}</p>
@if(act<6){<h3>寶石養成順序</h3>
<p><b>輔助調整</b>　{{info[1]}}</p><p><b>技能等級</b>　{{info[2]}}</p><p><b>品質</b>　{{info[3]}}</p>
@if(branch==='staff'){<p>長杖路線略過骸骨風暴與靈魂抽取的投資，優先比較武器自帶技能等級。</p>}
@if(act>0){<details><summary>武器組怎麼設定？</summary>
<p>第二章累積 8 點武器組天賦後，第一組裝混沌法術等級與傷害武器，第二組裝物理法術等級武器。在技能面板展開各招設定，靈魂吸取、瘟疫只勾第一組，骸骨風暴、屍術矢只勾第二組。交替施放，檢查武器是否切換與精魂是否足夠。</p>
<p>第四章作者以第一組放靈魂吸取、瘟疫、雕像，第二組手放絕望。只有一把好武器可先用全部法術等級，技能保持共用。本站天賦圖示範共用點法，沒有強制分組。</p></details>}}
<div class="picks"><a href="#skills/spirit">精魂試算</a><a href="#skills/mechanics">凋零與衰敗</a>
@if(act<6){<a [href]="source" target="_blank" rel="noopener">核對原作者 {{act>=3?'第四章至戰役結束':names[act]}} ↗</a>}</div>
</section>`})
export class ChapterLinks{
 @Input() planner=false;
 @Input() level=1;
 @Input() counts:Record<string,number>={};
 @Output() updated=new EventEmitter<void>();
 chapter=0;branch='bone';alt=false;limited=false;tier=0;
 @Input() set act(a:number){this.chapter=a;this.alt=false;this.branch=a<3?'bone':'extract';this.tier=a>=6?2:a>=3?1:0}
 get act(){return this.chapter}
 names=names;stones=stones;visible=visible;recommend=recommend;
 get info(){return instructions[Math.min(3,this.act)]}
 get rows(){return setup(this.act,this.branch,this.alt)}
 owned(row:Row){return this.counts[row[0]]||2}
 get source(){return build+(this.act?'?ws-ngf5-f7d82102-7e77-4a44-ad24-33b67e8ae7bf=activeVariantId%2C'+(this.act===7?'1bde2724-6aae-4e79-8e8b-fab71ebdb04e':this.act===6?'default-variant':Math.min(this.act+1,4)):'')}
}
@Component({selector:'aura-guide',template:`
<section class="ledger" id="mechanics">
<small>機制速讀 · 1.0</small><h2>凋零放大持續傷害，衰敗留給抽取</h2>
<p><strong>凋零光環是你開的技能，凋零是敵人身上的狀態。</strong> 光環定期對範圍內的敵人施加凋零。每層使敵人承受的持續傷害增加 5%，上限 10 層。它本身不扣血，開著也不代表已疊滿。離開範圍就不再靠光環補層。</p>
<p>假設沒有其他承受傷害修正，原本每秒 1,000 點的持續傷害，4 層時是 1,200，10 層時是 1,500。骸骨風暴的物理擊中不吃這項加成。</p>
<p><strong>衰敗不用開，也不占精魂。</strong> 瘟疫與靈魂吸取造成持續傷害時還會在敵人身上累積衰敗。它本身不扣血，凋零光環也不會幫你累積。觀察敵人身上的紫色裂紋，完全衰敗代表可供消耗至少 3 秒。</p>
<p>清怪先瘟疫，再對同一隻放靈魂吸取，死亡時把減益傳給附近敵人。41 等前不用管衰敗。之後打王先放雕像和絕望、掛上兩招，走位等裂紋出現。王收招才靠近引導靈魂抽取，衰敗耗盡就失去額外傷害，王要出招就先停。遠距替代是靈體撕裂。</p>
</section>
<section class="ledger" id="spirit"><h2>精魂保留與第三章換光環</h2>
<p>可以。在技能面板打開凋零光環的輔助孔，把相容的輔助寶石放進去，再確認光環已啟動。精魂是常駐技能占用的額度，關掉就歸還，不會每秒扣。剩餘 0 但光環亮著很正常。</p>
<p><strong>第三章優先換瀆神</strong>　等級 9 精魂寶石刻瀆神，另刻時空鎖鏈放進去，讓周圍敵人減速。每個插入的詛咒基礎保留 60。絕望另外手放，只有一個詛咒名額時打王先停掉瀆神。</p><h3>凋零光環的輔助</h3><p><strong>第一孔 · 延長持續時間 I</strong>　延長敵人身上的凋零，讓不同層有更多時間重疊。以 6 秒、30% 更多持續時間為例，每次變 7.8 秒。光環本身仍持續開啟。</p>
<p><strong>第二孔 · 清晰 I（選配）</strong>　幫助回魔，另保留 10 精魂。只有 30 時先留空。取得無魂型態後，先比較插入前後的每秒魔力回復，再決定要不要留。</p>
<div class="picks">@for(n of [30,60,100,120,130];track n){<button [attr.aria-pressed]="total===n" (click)="total=n">{{n}} 精魂</button>}</div>
<div class="picks"><label><input type="checkbox" [checked]="curse" (change)="curse=!curse"> 瀆神＋時空鎖鏈 60</label>
<label><input type="checkbox" [checked]="on"  (change)="on=!on"> 凋零光環 30</label>　
<label><input type="checkbox" [checked]="recover" (change)="recover=!recover"> 恢復期 30</label><label><input type="checkbox" [disabled]="!on" [checked]="clarity" (change)="clarity=!clarity"> 串清晰 I +10</label></div>
<p aria-live="polite"><strong>需求 {{cost}}　·　{{cost>total?'差 '+(cost-total)+(curse&&on?'，先關閉凋零光環':curse&&total<60?'，先取得 60 精魂':recover?'，先關閉恢復期再試算':this.clarity&&this.on?'，先拆清晰 I':'，先減少常駐技能'):'剩餘 '+(total-cost)}}</strong></p>
<p>此處只算勾選的基礎保留，未計裝備、效率及其他輔助，關閉時輔助也不占用。第一章迷霧之王 +30、第三章尹娜杜克 +30、第五章凋落憎惡 +40。換武器後若無法啟動，檢查該組裝備提供的精魂、其他常駐技能和輔助的保留值。</p>
<p>資料核對　<a class="gold" href="https://poe2db.tw/tw/Withered">凋零</a> · <a class="gold" href="https://poe2k.com/db/patch-notes/1.0/general">衰敗</a> · <a class="gold" href="https://poe2db.tw/tw/Spirit">精魂</a> · <a class="gold" href="https://poe2db.tw/tw/Withering_Presence">光環</a> · <a class="gold" href="https://hiddenstat.gg/poe2/zh-tw/items/clarity-i">清晰 I</a></p>
</section>`})
export class AuraGuide{total=60;recover=false;on=false;curse=true;clarity=false;get cost(){return (this.recover?30:0)+(this.curse?60:0)+(this.on?(this.clarity?40:30):0)}}
