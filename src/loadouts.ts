export type Row=[string,...string[]];
const early:Row[]=[['貪婪蟲群','腐蝕'],['屍術矢']];
const late:Row[]=[
 ['瘟疫','釋放','增幅光環 II','混沌冰凍'],
 ['黑暗雕像','過剩 I','應急圖騰 I','精準破壞'],
 ['瀆神','時空鎖鏈','增幅光環 II','儀式詛咒'],
 ['絕望','增強詛咒','腐朽咒術']
];
const drain:Row=['靈魂吸取','極速苦痛 II','極盛 II','連鎖 II'];
const extract:Row=['靈魂抽取','極速苦痛 II','毒辣','細思施法','萌發 II'];
const rend:Row=['靈體撕裂','審慎','極速苦痛 II','毒辣','混沌專精','精神錯亂'];
const aura:Row=['凋零光環','延長持續時間 I'];
const campaign:Row[]=[[...drain,'細思施法'],...late,extract];
const curse:Row=['瀆神','時空鎖鏈','緩速強度','儀式詛咒','增幅光環 II'];
const maps:Row[]=[
 ['靈魂吸取','連鎖 III','極速苦痛 II','毒辣','審慎','細思施法'],
 ['瘟疫','釋放','效率 II','衰敗','秘能波動','疾速施法 II'],
 ['黑暗雕像','應急圖騰 II','效率 II','過剩 II','凋零之觸','集中範圍'],
 ['靈魂抽取','極速苦痛 II','細思施法','毒辣','精神錯亂','審慎'],curse,
 ['絕望','增強詛咒','腐朽咒術','德瑞的毀滅','末日厄運','效率 II'],
 ['凋零光環','延長持續時間 II'],
 ['咒符之力','增幅光環 II','延長持續時間 II'],
 ['恢復期','冷卻時間恢復 II','延長持續時間 II']
];
const low:Row[]=[
 ['靈魂吸取','連鎖 III','細思施法','極盛 II','極速苦痛 II','審慎'],
 ['黑暗雕像','沃拉娜的圍攻','處刑 III','凋零之觸','應急圖騰 II','效率 II'],
 ['瘟疫','釋放','疾速施法 II','混沌冰凍','增幅光環 II','秘能波動'],
 ['靈魂抽取','極速苦痛 II','毒辣','細思施法','審慎','精神錯亂'],
 ['絕望','德瑞的毀滅','增強詛咒','效率 II','腐朽咒術','末日厄運'],curse,
 ['凋零光環','延長持續時間 II','清晰 I'],
 ['恢復期','延長持續時間 II','冷卻時間恢復 II','烏特雷的星座','疾速施法 II']
];
export const sets:Row[][]=[
 [['瘟疫','釋放','增幅光環 I'],['纏繞'],['火山','萌發 I'],['靈魂吸取','極速苦痛 I','連鎖 I'],...early,['骸骨風暴','萌發 I','極盛 I']],
 [['靈魂吸取','極速苦痛 II','連鎖 II','極盛 I'],['瘟疫','釋放','增幅光環 I'],['骸骨風暴','極盛 I','萌發 I','細思施法'],...early],
 [drain,...late,['骸骨風暴','極盛 II','細思施法','萌發 I'],['屍術矢']],
 campaign,campaign,campaign,maps,low
];
export const slots=[...sets.flat(),aura,rend];
export const names=['第一章','第二章','第三章','第四章','第五章','第六章','終局 · 滿血','終局 · 低血選配'];
export function setup(act:number,branch:string,alternative:boolean):Row[]{
 return sets[act].map(row=>{
  if(act<2 && alternative && row[0]==='貪婪蟲群')return aura;
  if(act>=2 && ['骸骨風暴','靈魂抽取'].includes(row[0])){
   if(branch==='staff')return rend;
   if(act<6&&branch==='extract')return extract;
  }
  return row;
 });
}
export function visible(row:Row,act:number,count:number,limited:boolean){
 const [name,...links]=row;
 if(!limited)return links;
 if(count===2&&name==='靈魂吸取'&&act===1)return [links[0],links[2]];
 if(count===2&&name==='骸骨風暴'&&act===2)return [links[0],links[2]];
 return links.slice(0,count);
}
export function recommend(act:number,rows:Row[],counts:Record<string,number>,target:number){
 if(act===0)return '第一章先留石，第二章再投資。';
 if(target===5&&act<6)return '戰役頁沒有指定完美石順序，建議留到終局。';
 const priority=act>=6?['靈魂吸取','靈魂抽取','黑暗雕像','瘟疫','絕望','瀆神','恢復期']:target===3?['骸骨風暴','靈魂吸取','靈魂抽取','黑暗雕像','瀆神','瘟疫']:['靈魂吸取','靈魂抽取'];
 if(rows.some(r=>r[0]==='靈體撕裂'))priority.splice(1,0,'靈體撕裂');
 for(const skill of priority){
  const row=rows.find(x=>x[0]===skill);
  if(!row||row.length<=target||(counts[skill]||2)>=target)continue;
  const prev=visible(row,act,counts[skill]||2,true);
  const add=visible(row,act,target,true).filter(x=>!prev.includes(x)).join('、');
  const source=(act===1&&target===3&&['骸骨風暴','靈魂吸取'].includes(skill)||act===3&&target===4&&skill==='靈魂吸取')?'作者指定':'本站建議';
  return source+' · '+(skill==='靈體撕裂'?'確定保留這把長杖才投資，對武器使用。':'')+skill+' 開至 '+target+' 孔，補「'+add+'」。'+((counts[skill]||2)<target-1?'可直接開到目標孔數，不必先用低階石。':'');
 }
 return '這套配置已無優先目標，先留石。';
}
export const instructions=[
 ['屍術矢起手 → 瘟疫 → 火山 → 纏繞 → 靈魂吸取 → 精魂技能 → 骸骨風暴。6 等前先用火山打王，14 等後轉骸骨風暴。','釋放 → 極速苦痛 I → 連鎖 I → 增幅光環 I → 蟲群配 腐蝕 或光環配延長持續時間 I → 萌發 I → 極盛 I。火山可先用萌發，換招時拆給骸骨風暴。','靈魂吸取 → 瘟疫 → 骸骨風暴','未列固定順序，建議先存。'],
 ['瓦斯提里郊區找營地的等級 2 輔助寶石。31 等拿到等級 9 技能寶石，可提前參考第三章。','先補骸骨風暴的極盛 I、細思施法。靈魂吸取圖示把連鎖 II 放第二格，但文字說第二顆石才補連鎖 II。兩孔方案依文字保留極盛，三孔時三顆都裝。','靈魂吸取 → 骸骨風暴 → 瘟疫','骸骨風暴 → 靈魂吸取。即將換招時可省下過渡技能的品質。'],
 ['31 等、57 智慧先黑暗雕像再絕望。打完阿札克泥沼女巫，等級 9 精魂寶石刻瀆神，另刻時空鎖鏈放進去。','先把靈魂吸取的極盛和瘟疫的增幅光環升 II。雕像與瀆神缺孔先用前兩格。僅有一顆低階石已給靈魂吸取就保留，快換招時不用回補骸骨風暴。','靈魂吸取 → 黑暗雕像 → 骸骨風暴 → 絕望 → 瀆神 → 時空鎖鏈 → 瘟疫','作者未列本章獨立順序，本站建議留給長期主力。'],
 ['以靈魂抽取或撕裂長杖的靈體撕裂取代骸骨風暴。放雕像 → 靈魂吸取 → 瘟疫 → 消耗衰敗。','先補靈魂吸取第四孔。瀆神與時空鎖鏈都要持續升級。已有同名 I 階就用 II 階替換。','靈魂吸取 → 靈魂抽取 → 黑暗雕像 → 絕望 → 瀆神 → 時空鎖鏈 → 瘟疫','靈魂吸取優先。']
];

export function profile(){return {low:false,staff:false,bolt:false,limited:false,alt:false,third:false,base:0,extra:[0,0],weapon:0,checks:[] as boolean[],override:[] as number[]}}
export type Profile=ReturnType<typeof profile>;
export function variant(a:number,p:Profile){return a<6?a:p.low?7:6}
export function mode(a:number,p:Profile){return a>=2&&p.staff?'staff':a<2||a===2&&!p.third?'bone':'extract'}
export function need(a:number,p:Profile){return a<2?30:a<6?60:p.low?130:120}
export function available(p:Profile){return p.base+p.extra[p.weapon]}
