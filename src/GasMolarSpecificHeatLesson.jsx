import React from 'react';
import MathFormula from './MathFormula';
import SotaCharacter from './SotaCharacter';
import './thermodynamics-first-law.css';
import './gas-molar-specific-heat.css';

function RichText({children}){
 const parts=String(children).split(/(\[\[[^\]]+\]\])/g);
 return parts.map((part,index)=>part.startsWith('[[')&&part.endsWith(']]')?<MathFormula key={index} expression={part.slice(2,-2)}/>:part);
}

function Dialogue({turns}){
 return <div className="concept-dialogue-list first-law-dialogue">{turns.map(([speaker,text],index)=><div className={'concept-dialogue-turn '+speaker+(speaker==='owl'?' strong':'')} key={index}>{speaker==='owl'?<img src="/assets/vector-owl.png" alt="案内役のフクロウ"/>:<SotaCharacter/>}<div><p><RichText>{text}</RichText></p></div></div>)}</div>;
}

function StepHeader({number,kicker,title,children}){
 return <header className="first-law-step-header"><b>{number}</b><div><span>{kicker}</span><h3>{title}</h3>{children&&<p>{children}</p>}</div></header>;
}

function HeatReviewVisual(){
 return <figure className="specific-heat-review" aria-label="熱容量と比熱の関係">
  <div><small>物体全体</small><strong>熱容量</strong><MathFormula expression="C=\frac{Q}{\Delta T}" display/><p>この物体全体を1 K上げるのに必要な熱量</p></div>
  <span aria-hidden="true">→</span>
  <div className="focus"><small>質量1 gあたり</small><strong>比熱</strong><MathFormula expression="c=\frac{Q}{m\Delta T}" display/><p>物質そのものの温まりにくさを比べる</p></div>
  <div className="review-result"><span>したがって</span><MathFormula expression="Q=mc\Delta T" display/></div>
 </figure>;
}

function MoleVisual(){
 const dots=Array.from({length:12});
 return <figure className="mole-standard-visual" aria-label="気体を体積ではなく物質量で数える理由">
  <div className="mole-vessel compact"><div className="mole-piston"/>{dots.map((_,i)=><i key={i} style={{'--x':`${12+(i*29)%76}%`,'--y':`${26+(i*37)%58}%`}}/>)}<b>同じ気体</b><small>低い温度</small></div>
  <div className="mole-heat-arrow"><span>加熱</span><b>→</b></div>
  <div className="mole-vessel expanded"><div className="mole-piston"/>{dots.map((_,i)=><i key={i} style={{'--x':`${12+(i*29)%76}%`,'--y':`${28+(i*43)%62}%`}}/>)}<b>体積は増える</b><small>粒子数は同じ</small></div>
  <figcaption><MathFormula expression="V\ \mathrm{は変化する}"/><span>でも</span><MathFormula expression="n\ \mathrm{は変わらない}"/></figcaption>
 </figure>;
}

function HeatingComparison(){
 const dots=Array.from({length:8});
 const apparatus=(kind,stage)=>{
  const fixed=kind==='isochoric';
  const after=stage==='after';
  return <div className={'heat-piston-state '+kind+' '+stage}>
   <div className="heat-cylinder">
    <div className="heat-gas"/>
    {dots.map((_,i)=><i className={'heat-particle p'+i} key={i}/>) }
    <div className="heat-piston-plate"/>
    <div className="heat-piston-rod"/>
    {fixed?<><div className="heat-stopper left"/><div className="heat-stopper right"/></>:<div className="heat-load"><span/></div>}
   </div>
   <small>{after?'加熱後':'加熱前'}</small>
  </div>;
 };
 const scene=(kind,title,condition,heat,work)=><article className={'gas-heating-scene '+kind}>
  <header><span>{kind==='isochoric'?'A':'B'}</span><div><strong>{title}</strong><small>{condition}</small></div></header>
  <div className="heating-process-visual">
   <div className="apparatus-rule">{kind==='isochoric'?<><b>ストッパーで固定</b><span>体積は変わらない</span></>:<><b>同じ重りを載せる</b><span>外からの圧力は一定</span></>}</div>
   <div className="apparatus-row">{apparatus(kind,'before')}<div className="heating-arrow"><span>加熱</span><b>→</b></div>{apparatus(kind,'after')}</div>
   <div className="apparatus-result">{kind==='isochoric'?<><b>ピストンは動かない</b><span>分子運動だけが激しくなる</span></>:<><b>ピストンが上がる</b><span>分子運動＋重りを持ち上げる仕事</span></>}</div>
  </div>
  <div className="scene-energy"><MathFormula expression={heat} display/><p>{work}</p></div>
 </article>;
 return <figure className="heating-comparison" aria-label="定積加熱と定圧加熱の比較">
  {scene('isochoric','定積変化','ピストンを固定','Q_V=\\Delta U','膨張しないので、仕事は0')}
  <div className="same-rise"><small>同じ気体を</small><MathFormula expression="\Delta T"/><small>だけ温める</small></div>
  {scene('isobaric','定圧変化','ピストンが動く','Q_p=\\Delta U+W_{\\mathrm{out}}','膨張の仕事にも熱が必要')}
 </figure>;
}

function DerivationVisual(){
 return <div className="molar-derivation">
  <article><span>定積モル比熱</span><MathFormula expression="Q_V=nC_V\Delta T" display/><MathFormula expression="Q_V=\Delta U=\frac{3}{2}nR\Delta T" display/><b>ゆえに</b><MathFormula expression="\boxed{C_V=\frac{3}{2}R}" display/></article>
  <article><span>定圧モル比熱</span><MathFormula expression="Q_p=nC_p\Delta T" display/><MathFormula expression="Q_p=\frac{3}{2}nR\Delta T+nR\Delta T" display/><b>ゆえに</b><MathFormula expression="\boxed{C_p=\frac{5}{2}R}" display/></article>
  <div className="mayer-strip"><span>定圧では、1 molあたり</span><MathFormula expression="R"/><span>だけ余分に熱が必要</span><MathFormula expression="\boxed{C_p-C_V=R}" display/></div>
 </div>;
}

export default function GasMolarSpecificHeatLesson(){
 const reviewTurns=[
  ['owl','気体の比熱へ進む前に、物理基礎で学んだ熱容量と比熱を短く復習するぞ。'],
  ['ryota','熱容量は、物体全体の温まりにくさだったよね。大きな鍋いっぱいの水は、コップ一杯の水より温めるのが大変。'],
  ['owl','そうだ。熱容量は [[C=Q/\\Delta T]]。一方、高校物理で扱う比熱 [[c]] は質量1 gあたりに直した値だ。[[Q=mc\\Delta T]] と書けば、必要な熱量を求められる。'],
  ['ryota','熱容量は物体の量まで含むけど、比熱なら物質どうしを比べられるんだね。']
 ];
 const moleTurns=[
  ['owl','では気体も、固体と同じように質量で比べればよいと思うか？'],
  ['ryota','気体なら「この容器に何L入っているか」で考える方が分かりやすそう。'],
  ['owl','だが気体の体積は温度や圧力で簡単に変わる。同じ粒子の集まりでも、温めれば広がって体積が増えるだろ。体積を基準にすると、基準そのものが動いてしまう。'],
  ['ryota','じゃあ、温めても変わらない粒子の個数を数えればいいのか。'],
  ['owl','その通り。ただし分子を一個ずつ数えるのは大変だから、物質量 [[n]]、つまりモルで数える。そこで「1 molの気体の温度を1 K上げるのに必要な熱量」をモル比熱と呼ぶ。'],
  ['owl','モル比熱を [[C]] とすれば、必要な熱量は [[Q=nC\\Delta T]]。単位は [[\\mathrm{J/(mol\\cdot K)}]] だ。ここでは物体全体の値は扱わず、1 molあたりのモル比熱だけを使うぞ。']
 ];
 const conditionTurns=[
  ['ryota','これで気体のモル比熱も一つに決まりそうだね。'],
  ['owl','そこが気体の面白いところだ。気体を温めると、温度だけでなく体積まで変わりうる。だから、どんな状態変化で温めるかを決めなければならない。'],
  ['owl','では問題だ。同じ量の気体を同じ温度だけ上げる、つまり同じ内部エネルギーだけ増やすとする。ピストンを固定した定積変化と、自由に動かす定圧変化では、どちらの方が多くの熱量を必要とする？'],
  ['ryota','同じ温度まで上げて、内部エネルギーの増え方も同じなら、必要な熱量も同じじゃないの？'],
  ['owl','違う。定積変化では体積が変わらないから、気体は外へ仕事をしない。受け取った熱はそのまま内部エネルギーの増加に使われ、[[Q_V=\\Delta U]] となる。'],
  ['owl','一方、定圧変化では温められた気体が膨張して、ピストンを押し上げる。体積が増えたということは、気体がエネルギーの一部を外への仕事として渡したということだ。'],
  ['ryota','内部エネルギーを同じだけ増やしたうえで、さらに外へ仕事もした。だから、仕事に使った分まで余計に熱を受け取らないといけないのか。'],
  ['owl','その通り。定圧変化では [[Q_p=\\Delta U+W_{\\mathrm{out}}]]。したがって、同じ気体を同じ [[\\Delta T]] だけ温めるなら、定圧変化の方が定積変化より多くの熱量を必要とする。'],
  ['ryota','なるほど。同じ気体でも温め方によって必要な熱量が違うから、「定積モル比熱」と「定圧モル比熱」の二つに分けて考えるんだね。'],
  ['owl','その理解でよい。気体の比熱は物質だけでは決まらず、「体積を固定するか、圧力を固定するか」という温め方まで名前に入れるんだ。']
 ];
 const derivationTurns=[
  ['owl','単原子分子理想気体で値まで求めよう。内部エネルギーの変化は [[\\Delta U=\\frac{3}{2}nR\\Delta T]] だったな。'],
  ['ryota','定積なら仕事は0だから、そのまま [[Q_V=\\frac{3}{2}nR\\Delta T]]。[[Q_V=nC_V\\Delta T]] と比べれば、[[C_V=\\frac{3}{2}R]] だ。'],
  ['owl','定圧では、状態方程式から膨張の仕事が [[W_{\\mathrm{out}}=p\\Delta V=nR\\Delta T]] になる。内部エネルギーの増加と足して、[[Q_p=\\frac{5}{2}nR\\Delta T]] だ。'],
  ['ryota','だから [[C_p=\\frac{5}{2}R]]。二つの差はちょうど [[R]] になるんだね。'],
  ['owl','これをマイヤーの関係 [[C_p-C_V=R]] という。ただの暗記ではない。定圧加熱で余分に必要になった「膨張の仕事1 mol分」が [[R]] なんだ。'],
  ['owl','なお、[[3/2]] と [[5/2]] は単原子分子理想気体の値だ。気体の種類が変わっても、理想気体なら差 [[C_p-C_V=R]] は成り立つが、それぞれの値まで同じとは限らないぞ。']
 ];

 return <section className="thermodynamics-first-law-lesson gas-molar-specific-heat-lesson">
  <header className="first-law-intro"><span>MOLAR SPECIFIC HEAT</span><h2>同じ気体でも、温め方で必要な熱が変わる。</h2><p>固体で学んだ比熱を復習し、定積と定圧の二つのモル比熱へ進む。</p></header>
  <section className="first-law-step alternate"><StepHeader number="1" kicker="QUICK REVIEW" title="熱容量と比熱を思い出す">まずは「物体全体」と「質量1 gあたり」を区別する。</StepHeader><HeatReviewVisual/><Dialogue turns={reviewTurns}/></section>
  <section className="first-law-step"><StepHeader number="2" kicker="WHY MOLES?" title="気体は、変わらない物質量で数える">体積は温度と圧力で変わるため、1 molあたりで比べる。</StepHeader><MoleVisual/><Dialogue turns={moleTurns}/></section>
  <section className="first-law-step alternate"><StepHeader number="3" kicker="TWO WAYS TO HEAT" title="定積と定圧では、熱の行き先が違う">気体のモル比熱には、加熱中の状態変化まで必要になる。</StepHeader><HeatingComparison/><Dialogue turns={conditionTurns}/></section>
  <section className="first-law-step"><StepHeader number="4" kicker="DERIVATION" title="二つのモル比熱を第一法則から求める">単原子分子理想気体で、必要な熱量の違いを数式にする。</StepHeader><DerivationVisual/><Dialogue turns={derivationTurns}/></section>
  <div className="first-law-takeaway molar-specific-heat-takeaway"><small>単原子分子理想気体の結論</small><div><MathFormula expression="C_V=\frac{3}{2}R" display/><MathFormula expression="C_p=\frac{5}{2}R" display/></div><MathFormula expression="\boxed{C_p-C_V=R}" display/><p>定圧では、温度を上げる熱に加えて、膨張して外へする仕事の分も必要になる。</p></div>
 </section>;
}
