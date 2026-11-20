import React from 'react';
import {Check,Play,Radio,Star,Waves} from 'lucide-react';
import {subunitsFor} from './Subunits';
import {completedConcepts} from './learning-progress';
import './wave-tree.css';

const maps={
 'part-3-chapter-1':{
  route:'WAVE FOUNDATIONS',subtitle:'振動が伝わる仕組みから、波に共通する四つの現象へ',goal:'波の進み方を\n一つの原理で説明できる',height:980,
  nodes:[
   {key:'review',ref:[0,0],x:500,y:865,title:'波と媒質の運動',caption:'波長・振動数・速さを復習する'},
   {key:'formula',ref:[1,0],x:500,y:710,title:'波の表し方',caption:'正弦波と位相を式で表す',prereqs:['review']},
   {key:'front',ref:[2,0],x:500,y:555,title:'波面と射線',caption:'波の進む向きを図で捉える',prereqs:['formula']},
   {key:'huygens',ref:[2,4],x:500,y:400,title:'ホイヘンスの原理',caption:'次の波面が生まれる仕組み',prereqs:['front']},
   {key:'reflection',ref:[2,2],x:140,y:215,title:'反射',caption:'境界で波がはね返る',prereqs:['huygens']},
   {key:'refraction',ref:[2,3],x:380,y:215,title:'屈折',caption:'速さの変化で進路が曲がる',prereqs:['huygens']},
   {key:'diffraction',ref:[2,1],x:620,y:215,title:'回折',caption:'隙間や物体の背後へ回り込む',prereqs:['huygens']},
   {key:'interference',ref:[2,5],x:860,y:215,title:'干渉',caption:'重なった波が強め合い弱め合う',prereqs:['huygens']},
  ],
  edges:[['review','formula'],['formula','front'],['front','huygens'],['huygens','reflection'],['huygens','refraction'],['huygens','diffraction'],['huygens','interference'],['reflection','goal'],['refraction','goal'],['diffraction','goal'],['interference','goal']],
  goalPrereqs:['reflection','refraction','diffraction','interference'],levels:[['GOAL',5],['波の現象',22],['原理',42],['表し方',68],['START',88]]
 },
 'part-3-chapter-2':{
  route:'SOUND IN MOTION',subtitle:'音を波として捉え、音源と観測者の運動へ進む',goal:'音の聞こえ方を\n波の運動から予測できる',height:720,
  nodes:[
   {key:'sound',ref:[0,0],x:500,y:590,title:'音の性質',caption:'反射・屈折・回折・干渉'},
   {key:'doppler',ref:[1,0],x:500,y:415,title:'基本のドップラー効果',caption:'音源か観測者の一方が動く',prereqs:['sound']},
   {key:'both',ref:[1,1],x:320,y:230,title:'音源と観測者が動く',caption:'二つの運動を一つの式へ',prereqs:['doppler']},
   {key:'echo',ref:[1,2],x:680,y:230,title:'反射とドップラー効果',caption:'反射体・風・斜め方向へ応用',prereqs:['doppler']},
  ],edges:[['sound','doppler'],['doppler','both'],['doppler','echo'],['both','goal'],['echo','goal']],goalPrereqs:['both','echo'],levels:[['GOAL',7],['応用',31],['ドップラー効果',57],['START',84]]
 },
 'part-3-chapter-3':{
  route:'THE NATURE OF LIGHT',subtitle:'光線としての光と、波としての光を一つの地図でつなぐ',goal:'光を幾何光学と\n波動の両面から説明できる',height:1020,
  nodes:[
   {key:'seeing',ref:[0,0],x:500,y:900,title:'ものが見えるということ',caption:'光と色の出発点'},
   {key:'speed',ref:[0,1],x:500,y:760,title:'光の速さ',caption:'光が伝わる速さを知る',prereqs:['seeing']},
   {key:'boundary',ref:[0,2],x:500,y:620,title:'反射と屈折',caption:'境界での光の進み方',prereqs:['speed']},
   {key:'total',ref:[0,3],x:175,y:390,title:'全反射',caption:'光を閉じ込めて導く',prereqs:['boundary']},
   {key:'lens',ref:[1,0],x:500,y:470,title:'レンズを通る光',caption:'代表光線から像へ進む',prereqs:['boundary']},
   {key:'lens-eq',ref:[1,4],x:500,y:275,title:'レンズの式',caption:'物体・像・焦点を結ぶ',prereqs:['lens']},
   {key:'interference',ref:[2,0],x:825,y:470,title:'光の回折と干渉',caption:'光が波である証拠',prereqs:['boundary']},
   {key:'grating',ref:[2,1],x:825,y:275,title:'回折格子',caption:'多数の光で干渉を調べる',prereqs:['interference']},
  ],edges:[['seeing','speed'],['speed','boundary'],['boundary','total'],['boundary','lens'],['boundary','interference'],['total','goal'],['lens','lens-eq'],['lens-eq','goal'],['interference','grating'],['grating','goal']],goalPrereqs:['total','lens-eq','grating'],levels:[['GOAL',5],['三つのルート',27],['光の境界',61],['基礎',77],['START',91]],
  related:[
   {title:'光の性質を深掘り',caption:'色・振動方向・大気中での見え方',items:[
    {ref:[0,4],prereqs:['boundary'],caption:'白色光を波長ごとに分ける'},
    {ref:[0,5],prereqs:['seeing'],caption:'光が横波であることを確かめる'},
    {ref:[0,6],prereqs:['seeing'],caption:'空の青や夕焼けを説明する'},
   ]},
   {title:'レンズと鏡の像',caption:'作図から写像公式までをつなぐ',items:[
    {ref:[1,1],prereqs:['lens'],caption:'実像と虚像を作図する'},
    {ref:[1,2],prereqs:['lens'],caption:'凹レンズの虚像を捉える'},
    {ref:[1,3],prereqs:['lens-eq'],caption:'顕微鏡・望遠鏡へ応用する'},
    {ref:[1,5],prereqs:['boundary'],caption:'鏡での代表光線を追う'},
    {ref:[1,6],prereqs:['boundary'],caption:'凹面鏡・凸面鏡の像を作図する'},
    {ref:[1,7],prereqs:['boundary'],caption:'球面鏡の像を式で求める'},
   ]},
   {title:'干渉の応用',caption:'光路差と位相差を現実の模様へ',items:[
    {ref:[2,2],prereqs:['interference'],caption:'膜の表裏から来る光を重ねる'},
    {ref:[2,3],prereqs:['interference'],caption:'空気層の厚さを縞から読む'},
   ]},
  ]
 }
};

const unitAt=(sections,ref)=>sections[ref[0]]?.[ref[1]];

export default function WaveTree({chapter,notes=[]}){
 const map=maps[chapter.id];
 if(!map)return null;
 const sections=chapter.sections.map(section=>subunitsFor(section.id));
 const completed=completedConcepts();
 notes.forEach(note=>note.unitId&&completed.add(note.unitId));
 const nodeByKey=Object.fromEntries(map.nodes.map(node=>[node.key,node]));
 const acquired=new Set(map.nodes.filter(node=>completed.has(unitAt(sections,node.ref)?.id)).map(node=>node.key));
 const reached=key=>key==='goal'?map.goalPrereqs.every(item=>acquired.has(item)):acquired.has(key);
 const points={...nodeByKey,goal:{x:500,y:65}};
 const hrefFor=ref=>{const unit=unitAt(sections,ref);return unit?`#/learn/${chapter.sections[ref[0]].id}/${unit.id}`:null};
 const stateFor=(done,prereqs=[])=>done?'acquired':prereqs.every(reached)?'recommended':'future';
 const card=node=>{
  const unit=unitAt(sections,node.ref),href=hrefFor(node.ref);
  if(!unit||!href)return null;
  const done=completed.has(unit.id),state=stateFor(done,node.prereqs||[]),label=done?'習得済み':state==='recommended'?'次におすすめ':'この先で学ぶ';
  return <a key={node.key} href={href} className={`tree-concept wave-concept ${state}`} style={{left:`${node.x/10}%`,top:`${node.y/map.height*100}%`}} aria-label={`${node.title}、${label}`}><span className="tree-node-icon">{done?<Check size={18}/>:<Play size={16}/>}</span><span className="tree-node-copy"><small>{label}</small><strong>{node.title}</strong><em>{node.caption}</em></span></a>;
 };
 const path=(from,to)=>{const a=points[from],b=points[to],mid=(a.y+b.y)/2;return `M${a.x} ${a.y-38} C${a.x} ${mid},${b.x} ${mid},${b.x} ${b.y+38}`};
 const goalReached=reached('goal');
 return <section className="knowledge-tree-section wave-tree" aria-label={`${chapter.title}の波動マップ`}>
  <div className="tree-route-label wave-route-label"><Waves size={16}/><span>{map.route}</span><b>{map.subtitle}</b></div>
  <div className="wave-map-guide"><Radio size={17}/><p><b>下から上へ進もう。</b> 線が枝分かれする場所は、一つの考え方が複数の現象へつながるポイント。</p></div>
  <div className="knowledge-tree-scroll"><div className="knowledge-tree-canvas wave-tree-canvas" style={{'--wave-ratio':`1000 / ${map.height}`}}>
   {map.levels.map(([label,top])=><div className="tree-level wave-level" style={{top:`${top}%`}} key={label}>{label}</div>)}
   <svg className="tree-connections wave-connections" viewBox={`0 0 1000 ${map.height}`} aria-hidden="true"><defs><marker id={`wave-arrow-${chapter.number}`} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z"/></marker></defs>{map.edges.map(([from,to])=><path key={`${from}-${to}`} style={{markerEnd:`url(#wave-arrow-${chapter.number})`}} className={reached(from)?'active':''} d={path(from,to)}/>)}</svg>
   <div className={`tree-goal wave-goal ${goalReached?'reached':''}`} style={{left:'50%',top:`${points.goal.y/map.height*100}%`}}><Star size={24}/><span>CHAPTER GOAL</span><strong>{map.goal.split('\n').map((line,index)=><React.Fragment key={line}>{index>0&&<br/>}{line}</React.Fragment>)}</strong><small>{goalReached?'この章のルートを習得しました':'枝をたどってゴールへ進もう'}</small></div>
   {map.nodes.map(card)}
  </div></div>
  {map.related?.map(group=><section className="wave-branch-section" key={group.title}><header><span>EXPLORE</span><div><b>{group.title}</b><small>{group.caption}</small></div></header><div className="wave-related-grid">{group.items.map(item=>{const unit=unitAt(sections,item.ref),href=hrefFor(item.ref);if(!unit||!href)return null;const done=completed.has(unit.id),state=stateFor(done,item.prereqs||[]);return <a href={href} className={`tree-concept related wave-related ${state}`} key={unit.id}><span className="tree-node-icon">{done?<Check size={18}/>:<Play size={16}/>}</span><span className="tree-node-copy"><small>{done?'習得済み':state==='recommended'?'次におすすめ':'この先で学ぶ'}</small><strong>{unit.title}</strong><em>{item.caption}</em></span></a>})}</div></section>)}
 </section>;
}
