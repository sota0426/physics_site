import React from 'react';
import MathFormula from './MathFormula';
import SotaCharacter from './SotaCharacter';
import './thermodynamics-first-law.css';
import './carnot-cycle.css';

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

function PistonState({volume,weights}){
 const volumeLabel={low:'小',high:'中',higher:'大'};
 return <div className={'mini-cylinder piston-'+volume}>
  <span className="gas-volume"/><span className="piston-head"/><span className="piston-rod"/>
  <span className="weight-stack">{Array.from({length:weights},(_,index)=><i key={index}/>)}</span>
  <em>V {volumeLabel[volume]}</em>
 </div>;
}

function MiniPiston({from,to,tone,insulated=false,fromWeights,toWeights}){
 const expanding=(from==='low'&&to==='high')||(from==='high'&&to==='higher');
 return <div className={'mini-piston-change '+tone+(insulated?' insulated':'')} aria-hidden="true">
  <PistonState volume={from} weights={fromWeights}/>
  <strong><small>{expanding?'膨張':'圧縮'}</small><span>→</span></strong>
  <PistonState volume={to} weights={toWeights}/>
 </div>;
}

const linkedProcesses=[
 {number:'1',states:'A → B',title:'高温で等温膨張',condition:'T=T_H',heat:'Q_{\\mathrm{in}}>0',copy:'高温熱源から熱を受け取り、温度を保ったまま膨張。',operation:'（高温熱源に触れさせ、重りを少しずつ取り除く）',tone:'hot',from:'low',to:'high',fromWeights:4,toWeights:3},
 {number:'2',states:'B → C',title:'断熱膨張',condition:'Q=0',heat:'T_H\\to T_L',copy:'熱源から切り離してさらに膨張。仕事をした分だけ温度が下がる。',operation:'（断熱材で囲み、重りをさらに少しずつ取り除く）',tone:'adiabatic',from:'high',to:'higher',fromWeights:3,toWeights:1,insulated:true},
 {number:'3',states:'C → D',title:'低温で等温圧縮',condition:'T=T_L',heat:'Q_{\\mathrm{out}}>0',copy:'低温熱源へ熱を捨て、温度を保ったまま圧縮。',operation:'（低温熱源に触れさせ、重りを少しずつ載せる）',tone:'cold',from:'higher',to:'high',fromWeights:1,toWeights:2,reverse:true},
 {number:'4',states:'D → A',title:'断熱圧縮',condition:'Q=0',heat:'T_L\\to T_H',copy:'熱源から切り離して圧縮。温度が高温側まで戻る。',operation:'（断熱材で囲み、重りをさらに少しずつ載せる）',tone:'adiabatic',from:'high',to:'low',fromWeights:2,toWeights:4,insulated:true,reverse:true}
];

function overviewGraphPoint(V,p){
 const x=62+(V-1)/(4.4-1)*350;
 const y=340-(p-.5)/(4.5-.5)*300;
 return [x,y];
}

function overviewCurvePoints(start,end,fn,count=48){
 return Array.from({length:count+1},(_,index)=>{
  const V=start+(end-start)*index/count;
  return overviewGraphPoint(V,fn(V));
 });
}

function overviewPath(points,close=false){
 return points.map(([x,y],index)=>(index?'L':'M')+x.toFixed(1)+' '+y.toFixed(1)).join(' ')+(close?' Z':'');
}

function CarnotCycleOverview(){
 const {V1,p1,V2,p2,V3,p3,V4,p4,hotConstant,coldConstant}=graphState;
 const hot=overviewCurvePoints(V1,V2,V=>hotConstant/V);
 const expand=overviewCurvePoints(V2,V3,V=>p2*Math.pow(V2/V,gamma));
 const cold=overviewCurvePoints(V3,V4,V=>coldConstant/V);
 const compress=overviewCurvePoints(V4,V1,V=>p4*Math.pow(V4/V,gamma));
 const fill=[...hot,...expand.slice(1),...cold.slice(1),...compress.slice(1)];
 const states=[[V1,p1,'A'],[V2,p2,'B'],[V3,p3,'C'],[V4,p4,'D']];
 const midpoint=points=>points[Math.floor(points.length/2)];
 const numberPoints=[midpoint(hot),midpoint(expand),midpoint(cold),midpoint(compress)];
 return <figure className="carnot-linked-visual" aria-label="P-Vグラフの四つの区間とピストンの変化を一対一に対応させたカルノーサイクル">
  <div className="linked-graph-panel">
   <h4>P–Vグラフ</h4>
   <svg viewBox="0 0 460 390" role="img" aria-label="AからB、C、Dを通りAへ戻る時計回りのカルノーサイクル">
    <defs>
     <marker id="linked-hot-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="11" markerHeight="11" markerUnits="userSpaceOnUse" orient="auto"><path d="M0 0L10 5L0 10z"/></marker>
     <marker id="linked-green-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="11" markerHeight="11" markerUnits="userSpaceOnUse" orient="auto"><path d="M0 0L10 5L0 10z"/></marker>
     <marker id="linked-cold-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="11" markerHeight="11" markerUnits="userSpaceOnUse" orient="auto"><path d="M0 0L10 5L0 10z"/></marker>
    </defs>
    <path className="linked-axis" d="M62 35V340H425"/>
    <path className="linked-cycle-fill" d={overviewPath(fill,true)}/>
    <path className="linked-path linked-hot" d={overviewPath(hot)} markerEnd="url(#linked-hot-arrow)"/>
    <path className="linked-path linked-adiabatic" d={overviewPath(expand)} markerEnd="url(#linked-green-arrow)"/>
    <path className="linked-path linked-cold" d={overviewPath(cold)} markerEnd="url(#linked-cold-arrow)"/>
    <path className="linked-path linked-adiabatic" d={overviewPath(compress)} markerEnd="url(#linked-green-arrow)"/>
    {states.map(([V,p,label])=>{const [x,y]=overviewGraphPoint(V,p);return <g className="linked-point" key={label}><circle cx={x} cy={y} r="12"/><text x={x+(label==='A'||label==='D'?-27:19)} y={y+6}>{label}</text></g>;})}
    {numberPoints.map(([x,y],index)=>{const offsets=[[0,-18],[18,0],[0,18],[-18,0]][index];const nx=x+offsets[0],ny=y+offsets[1];return <g className={'linked-number number-'+(index+1)} key={index}><circle cx={nx} cy={ny} r="17"/><text x={nx} y={ny+6}>{index+1}</text></g>;})}
    <text className="linked-axis-label" x="36" y="38">P</text><text className="linked-axis-label" x="417" y="372">V</text>
    <text className="linked-work-label" x="240" y="177" textAnchor="middle">一周で取り出す仕事</text>
   </svg>
   <div className="linked-graph-rules"><span><b>①・③ 等温</b><MathFormula expression="pV=\mathrm{一定}"/></span><span><b>②・④ 断熱</b><MathFormula expression="pV^{\gamma}=\mathrm{一定}"/></span></div>
   <p><b>A → B → C → D → A</b><span>グラフ上の番号と、右の状態変化が対応する。</span></p>
  </div>
  <div className="linked-process-list">{linkedProcesses.map(process=><article className={process.tone} key={process.number}>
   <div className="linked-process-title"><b>{process.number}</b><div><small>{process.states}</small><h4>{process.title}</h4></div></div>
   <MiniPiston from={process.from} to={process.to} tone={process.tone} insulated={process.insulated} fromWeights={process.fromWeights} toWeights={process.toWeights}/>
   <div className="linked-process-formulas"><MathFormula expression={process.condition}/><MathFormula expression={process.heat}/></div>
   <p>{process.copy}</p>
   <p className="process-operation">{process.operation}</p>
  </article>)}</div>
  <figcaption><strong>熱を出し入れするのは①と③だけ。</strong><span>②と④では断熱し、仕事によって温度を変えて次の等温変化へつなぐ。</span></figcaption>
 </figure>;
}

function WhyMaximumVisual(){
 return <figure className="carnot-maximum-visual" aria-label="カルノーサイクルで余計な損失が生まれない理由">
  <h4>なぜ、この4過程が最高効率になるのか</h4>
  <div className="maximum-reason-grid">
   <article className="heat-reason"><b>等温変化は、①と③の2回</b><div className="isothermal-pair"><span><em>① 高温側で熱を受け取る</em><MathFormula expression="T=T_H"/></span><span><em>③ 低温側へ熱を捨てる</em><MathFormula expression="T=T_L"/></span></div><p>①と③は別々の等温変化。①では高温、③では低温に保ちながら気体を変化させる。</p></article>
   <article className="adiabatic-reason"><b>断熱変化</b><div><MathFormula expression="Q=0"/></div><p>高温と低温の間を移るときは断熱し、途中で熱を漏らさない。</p></article>
   <article><b>非常にゆっくり</b><div className="slow-icon">◷</div><p>気体を常につり合いに近い状態に保ち、いつでも逆向きへたどれる。</p></article>
   <article><b>摩擦なし</b><div className="friction-icon">摩擦 0</div><p>ピストンの摩擦や乱流で、仕事を熱へ戻してしまう損失がない。</p></article>
  </div>
  <div className="reversible-result"><span>すべてを満たす</span><b>可逆変化</b><p>逆向きにたどれば、周囲も含めて完全に元へ戻せる。つまり、取り除ける損失がもう残っていない。</p></div>
  <div className="carnot-proof"><b>もしカルノー機関より高効率な機関があったら？</b><span>その仕事でカルノー機関を逆運転すると、外から仕事を与えずに熱を低温側から高温側へ移せてしまう。</span><strong>熱力学第二法則に反するため、そのような機関は作れない。</strong></div>
 </figure>;
}

const gamma=5/3;
const graphState=(()=>{
 const V1=1.4,p1=4.0,V2=2.5,V3=4.0;
 const hotConstant=p1*V1;
 const p2=hotConstant/V2;
 const p3=p2*Math.pow(V2/V3,gamma);
 const coldConstant=p3*V3;
 const V4=V1*(V3/V2);
 const p4=coldConstant/V4;
 return {V1,p1,V2,p2,V3,p3,V4,p4,hotConstant,coldConstant};
})();

function graphPoint(V,p){
 const x=70+(V-1)/(4.4-1)*480;
 const y=365-(p-.5)/(4.5-.5)*320;
 return [x,y];
}

function curvePoints(start,end,fn,count=36){
 return Array.from({length:count+1},(_,index)=>{
  const V=start+(end-start)*index/count;
  return graphPoint(V,fn(V));
 });
}

function pathFrom(points,close=false){
 return points.map(([x,y],index)=>(index?'L':'M')+x.toFixed(1)+' '+y.toFixed(1)).join(' ')+(close?' Z':'');
}

function PVGraph(){
 const {V1,p1,V2,p2,V3,p3,V4,p4,hotConstant,coldConstant}=graphState;
 const hot=curvePoints(V1,V2,V=>hotConstant/V);
 const expand=curvePoints(V2,V3,V=>p2*Math.pow(V2/V,gamma));
 const cold=curvePoints(V3,V4,V=>coldConstant/V);
 const compress=curvePoints(V4,V1,V=>p4*Math.pow(V4/V,gamma));
 const fill=[...hot,...expand.slice(1),...cold.slice(1),...compress.slice(1)];
 const hotGuide=curvePoints(1.2,4.15,V=>hotConstant/V);
 const coldGuide=curvePoints(1.2,4.15,V=>coldConstant/V);
 const states=[[V1,p1,'1'],[V2,p2,'2'],[V3,p3,'3'],[V4,p4,'4']];
 return <figure className="carnot-pv-figure" aria-label="カルノーサイクルのP-Vグラフ">
  <svg viewBox="0 0 600 430" role="img" aria-label="二つの等温変化と二つの断熱変化で囲まれた時計回りのサイクル">
   <defs><marker id="carnot-arrow" viewBox="0 0 12 12" refX="10" refY="6" markerWidth="12" markerHeight="12" markerUnits="userSpaceOnUse" orient="auto"><path d="M1 1L11 6L1 11z" fill="#2f6650"/></marker><linearGradient id="carnot-work" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#efab3b" stopOpacity=".48"/><stop offset="1" stopColor="#5ba7b3" stopOpacity=".38"/></linearGradient></defs>
   <path className="axis" d="M70 42V365H560"/>
   <path className="isotherm guide hot-guide" d={pathFrom(hotGuide)}/>
   <path className="isotherm guide cold-guide" d={pathFrom(coldGuide)}/>
   <path className="cycle-fill" d={pathFrom(fill,true)}/>
   <path className="cycle hot-path" d={pathFrom(hot)} markerEnd="url(#carnot-arrow)"/>
   <path className="cycle adiabatic-path" d={pathFrom(expand)} markerEnd="url(#carnot-arrow)"/>
   <path className="cycle cold-path" d={pathFrom(cold)} markerEnd="url(#carnot-arrow)"/>
   <path className="cycle adiabatic-path" d={pathFrom(compress)} markerEnd="url(#carnot-arrow)"/>
   {states.map(([V,p,label])=>{const [x,y]=graphPoint(V,p);return <g key={label}><circle cx={x} cy={y} r="14"/><text x={x} y={y+5} textAnchor="middle">{label}</text></g>;})}
   <text className="axis-label" x="45" y="45">P</text><text className="axis-label" x="550" y="395">V</text>
   <text className="temp-label hot-label" x="388" y="82">高温の等温線：pV＝一定</text>
   <text className="temp-label cold-label" x="100" y="332">低温の等温線：pV＝一定</text>
   <text className="adiabatic-label" x="382" y="190">断熱変化</text>
   <text className="work-label" x="240" y="215">正味の仕事 Wₙₑₜ</text>
  </svg>
  <figcaption><strong>等温線は、正確に反比例の曲線</strong><span>断熱膨張では温度も下がるため、等温線より急に圧力が下がる。</span></figcaption>
 </figure>;
}

function EfficiencyVisual(){
 return <div className="carnot-efficiency-visual">
  <div className="carnot-formula-flow"><MathFormula expression="e=1-\frac{Q_{\mathrm{out}}}{Q_{\mathrm{in}}}" display/><b>カルノーサイクルでは</b><MathFormula expression="\boxed{e_{\mathrm C}=1-\frac{T_L}{T_H}}" display/></div>
  <p><MathFormula expression="T_H"/> と <MathFormula expression="T_L"/> は、必ず絶対温度 <strong>［K］</strong> を使う。</p>
 </div>;
}

function EfficiencyTarget(){
 return <div className="efficiency-target" aria-label="熱効率を高める最初の考え方">
  <MathFormula expression="e=1-\frac{Q_{\mathrm{out}}}{Q_{\mathrm{in}}}" display/>
  <div><span>同じ <MathFormula expression="Q_{\mathrm{in}}"/> なら</span><b><MathFormula expression="Q_{\mathrm{out}}"/> を必要以上に増やさないほど、熱効率は高い</b></div>
  <small>排熱を0にするのではなく、不可逆な変化による余計な損失をなくす。</small>
 </div>;
}

export default function CarnotCycleLesson(){
 const introTurns=[
  ['ryota','等温変化や断熱変化とか、いろんな状態変化を学んだけど、結局どんな変化をさせれば熱効率のよい熱機関を作れるの？　それを考えるのが、この熱力学のゴールなんでしょ？'],
  ['owl','いいところまで来たな。その通りだ。熱をどう受け取り、どの状態変化で仕事を取り出し、どうやって元の状態へ戻すか。その一周をどう組み立てれば最も無駄が少ないのかを考える。'],
  ['ryota','じゃあ、今まで学んだ状態変化を組み合わせて、いちばん効率のよいサイクルを作るんだ。'],
  ['owl','まず熱効率の式を見ろ。[[e=1-\\frac{Q_{\\mathrm{out}}}{Q_{\\mathrm{in}}}]] だ。同じ熱量 [[Q_{\\mathrm{in}}]] を受け取るなら、低温側へ捨てる [[Q_{\\mathrm{out}}]] が必要以上に増えないほど、仕事へ回せる割合は大きくなる。'],
  ['ryota','じゃあ最大効率を考えるなら、まず「どうすれば捨てる熱を減らせるか」を考えればいいんだ。'],
  ['owl','そうだ。ただし排熱を完全に0にすることはできない。狙うのは、摩擦や急激な熱移動によって生じる「余計な損失」をなくすことだ。'],
  ['ryota','余計な損失が一つもない、理想的な熱機関を先に考えるわけか。'],
  ['owl','その理想的な一周がカルノーサイクルだ。熱をやり取りする等温変化と、熱を漏らさず温度を変える断熱変化を組み合わせる。なぜそれで損失がなくなるのか、順番に見ていくぞ。']
 ];
 const reversibilityTurns=[
  ['owl','先に結論を言うぞ。同じ高温熱源と低温熱源の間で動くなら、摩擦や急激な熱移動のない「可逆変化」だけでつくった熱機関が最大効率になる。カルノーサイクルは、その可逆な熱機関を具体的な四つの状態変化で組み立てたものだ。'],
  ['ryota','でも、なんで可逆変化だと効率が最大になるの？　元に戻せることと、効率がよいことに何の関係があるの？'],
  ['owl','例えば、熱い物体から冷たい物体へ熱が一気に流れるとしよう。熱は消えないが、その途中で仕事を取り出せた可能性を使わずに捨ててしまう。'],
  ['ryota','エネルギーの量は保存されても、仕事として利用できる可能性は減るってこと？'],
  ['owl','そうだ。摩擦で運動エネルギーが熱へ変わる場合も同じだ。これが不可逆変化による損失だ。'],
  ['ryota','じゃあ可逆変化なら、その損失がないの？'],
  ['owl','その通り。熱を移すときの温度差を限りなく小さくし、摩擦もなくす。すると仕事へ変えられた可能性を途中で無駄にしない。無駄がないから、逆向きにも同じ道をたどれるんだ。'],
  ['ryota','元に戻せるから効率がよいのではなく、無駄な損失がないから元にも戻せるんだね。']
 ];
 const processTurns=[
  ['owl','上の図のカルノーサイクルの一周を追ってみよう。熱を受け取る①と捨てる③では、気体を熱源とほぼ同じ温度に保ってゆっくり熱を移す。これが二つの等温変化だ。'],
  ['ryota','高温と低温の間を移動するときは？'],
  ['owl','そこでは熱を出入りさせず、仕事だけで温度を変える。これが②と④の断熱変化だ。等温と断熱へ役割を分けることで、余計な熱の流出を増やさず一周できる。'],
  ['ryota','それでも [[Q_{\\mathrm{out}}]] は0にならないんだね。'],
  ['owl','一周して同じ状態へ戻る熱機関には、低温側へ熱を捨てる過程が必要だ。だから排熱そのものを0にはできない。ただしカルノーサイクルには、摩擦や急激な熱移動による余計な損失が一切ない。理論上、仕事へ変えられたはずのエネルギーを無駄に捨てていないので、同じ高温熱源と低温熱源の間では、これより熱効率の高い熱機関は存在しないんだ。']
 ];
 const graphTurns=[
  ['ryota','P-Vグラフでは、四つの変化が輪になっているね。上側が膨張で、下側が圧縮か。'],
  ['ryota','でも、等温変化が本当に反比例になっているか、見た目だけだとまだ疑わしい。'],
  ['owl','疑うなら式を見ろ。等温変化では [[T]] が一定だから、状態方程式 [[pV=nRT]] は [[p=\\frac{nRT}{V}]] になる。[[nRT]] は一定なので、[[V]] が2倍なら [[p]] は半分だ。これが反比例そのものだ。'],
  ['owl','上側では高い圧力で大きな仕事を外へ渡し、下側では低い圧力で小さな仕事を受け取って元へ戻る。だから差し引きした正味の仕事が残る。'],
  ['ryota','その差が、グラフで囲まれた面積になるんだね。'],
  ['owl','そうだ。前に学んだ通り、P-Vグラフの曲線の下の面積が仕事だ。一周では、膨張の面積から圧縮の面積を引いた、内側の面積が [[W_{\\mathrm{net}}]] になる。']
 ];
 const efficiencyTurns=[
  ['owl','一周すると気体は元の状態へ戻るので、[[\\Delta U_{\\mathrm{cycle}}=0]]。したがって [[W_{\\mathrm{net}}=Q_{\\mathrm{in}}-Q_{\\mathrm{out}}]] だ。'],
  ['ryota','熱効率は受け取った熱のうち、仕事にできた割合だから、[[e=1-Q_{\\mathrm{out}}/Q_{\\mathrm{in}}]] だね。'],
  ['ryota','式の意味は分かったけど、実際のカルノーサイクルがどれくらいの熱効率になりうるのか、具体的に計算できるの？'],
  ['owl','できる。ただし、四つの状態変化を一つずつ厳密に計算すると、積分や対数を使う少し難しい計算になる。高校物理ではその導出は省略するが、計算するとカルノーサイクルでは [[\\frac{Q_{\\mathrm{out}}}{Q_{\\mathrm{in}}}=\\frac{T_L}{T_H}]] となる。'],
  ['ryota','へえ。（「導出しないとオレは納得しないぜ？」とカッコよく言いたいけど、難しそうだから、まあいいや）'],
  ['owl','この関係を熱効率の式へ入れると、最高の熱効率は [[e_{\\mathrm C}=1-T_L/T_H]] と表せる。'],
  ['ryota','機械の材質や気体の種類が式に入っていない。高温側と低温側の温度だけで決まるんだ。'],
  ['owl','そこが重要だ。[[T_H]] を高くするか、[[T_L]] を低くすれば効率は上がる。ただし温度はセルシウス温度ではなく、必ず絶対温度［K］を使う。'],
  ['ryota','例えば [[T_H=600\\,\\mathrm K]]、[[T_L=300\\,\\mathrm K]] なら、[[e_{\\mathrm C}=1-300/600=0.50]]。理想的でも最高50％なんだ。'],
  ['owl','その通り。そして現実の熱機関には摩擦や有限の温度差による損失があるため、実際の熱効率はこの値より必ず低くなる。カルノー効率は目標ではなく、超えられない上限なんだ。'],
  ['ryota','なるほど。理論上の理想的な世界でも、熱効率は100％にならないって証明できるのは面白いね。じゃあ、現実の熱機関もカルノーサイクルの効率でうまく動いているんだ。'],
  ['owl','いや、そこは違う。カルノー効率は現実の熱機関が出せる効率ではなく、どれだけ理想化しても超えられない上限だ。現実には摩擦や、温度差があるまま熱が流れることによる損失があるから、実際の効率は必ずそれより低くなる。'],
  ['ryota','ああ、現実では理想よりさらに効率が下がるのか。'],
  ['owl','そうだ。そして、ここからが面白いところだ。「なぜ自然な変化には向きがあり、不可逆な変化では取り出せる仕事が減るのか」を整理するために、物理学者は新しい物差しを定義した。それを「エントロピー」という。'],
  ['owl','高校物理ではほとんど踏み込まない内容だが、せっかくだ。入り口だけ少し教えてやろうか。'],
  ['ryota','別にいいんだけど。本当に。'],
  ['owl','その割には、ちょっと気になっている顔だな。では、ほんの少しだけのぞいてみるぞ。'],
  ['ryota','いや、別にいいんだけど。本当に。'],
];
 return <section className="thermodynamics-first-law-lesson carnot-cycle-lesson">
  <header className="first-law-intro"><span>CARNOT CYCLE</span><h2>理想的な熱機関の「最高効率」を考える。</h2><p>等温変化と断熱変化を組み合わせ、二つの温度だけで決まる限界へ進む。</p></header>
  <section className="first-law-step alternate"><StepHeader number="1" kicker="THE UPPER LIMIT" title="どんな状態変化なら、最も効率がよいのか">今まで学んだ状態変化を組み合わせ、理想的な熱機関を考える。</StepHeader><Dialogue turns={introTurns}/><EfficiencyTarget/></section>
  <section className="first-law-step"><StepHeader number="2" kicker="FOUR PROCESSES" title="なぜ、等温変化と断熱変化なのか">可逆変化と効率の関係を理解してから、具体的な四つの操作へ進む。</StepHeader><Dialogue turns={reversibilityTurns}/><CarnotCycleOverview/><Dialogue turns={processTurns}/><WhyMaximumVisual/></section>
  <section className="first-law-step alternate"><StepHeader number="3" kicker="MAXIMUM EFFICIENCY" title="最高効率は、二つの絶対温度だけで決まる">機械や気体の種類ではなく、高温側と低温側の温度が限界を決める。</StepHeader><EfficiencyVisual/><Dialogue turns={efficiencyTurns}/></section>
  <div className="first-law-takeaway carnot-takeaway"><small>カルノーサイクルの結論</small><MathFormula expression="\boxed{e_{\mathrm C}=1-\frac{T_L}{T_H}}" display/><p>同じ高温熱源と低温熱源の間では、どんな熱機関もカルノー機関より高い熱効率にはできない。</p></div>
 </section>;
}
