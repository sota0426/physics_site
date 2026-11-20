import React from 'react';
import MathFormula from './MathFormula';
import SotaCharacter from './SotaCharacter';
import entropySpreadingHero from './assets/entropy-spreading-hero-ai.png';
import './thermodynamics-first-law.css';
import './entropy-lesson.css';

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

function EntropyPurpose(){
 return <aside className="entropy-purpose" aria-label="エントロピーを学ぶ目的">
  <header><small>WHY LEARN ENTROPY?</small><strong>第一法則だけでは答えられない三つの疑問を解く。</strong></header>
  <div><article><b>1</b><span><strong>熱の向き</strong><small>なぜ熱は高温から低温へ流れる？</small></span></article><article><b>2</b><span><strong>元へ戻らない理由</strong><small>なぜ摩擦や熱の拡散は自然に逆再生されない？</small></span></article><article><b>3</b><span><strong>熱効率の限界</strong><small>なぜ熱をすべて仕事に変えられない？</small></span></article></div>
  <p><strong>エネルギーの量</strong>だけでなく、自然に進む向きと、仕事へ変えられる限界を数えることがこのページのゴール。</p>
 </aside>;
}

function HeatDirectionVisual(){
 return <figure className="entropy-direction-visual" aria-label="高温の物体から低温の物体へ熱が広がる様子">
  <div className="entropy-state separated"><div className="temperature-block hot"><strong>高温</strong><span>エネルギーが集中</span></div><b>＋</b><div className="temperature-block cold"><strong>低温</strong><span>エネルギーが少ない</span></div></div>
  <div className="entropy-flow"><strong>自然に進む</strong><span>→</span></div>
  <div className="entropy-state balanced"><div className="temperature-block warm"><strong>同じ温度へ</strong><span>エネルギーが広がった</span></div></div>
  <figcaption><span>第一法則</span><b>エネルギー量は同じ</b><em>それでも、自然に進む向きには偏りがある。</em></figcaption>
 </figure>;
}

function ReversibilityVisual(){
 return <figure className="entropy-reversibility-visual" aria-label="可逆な熱移動と不可逆な熱移動の比較">
  <article className="reversible"><header><b>可逆な熱移動</b><span>温度差を限りなく小さく</span></header><div><strong>熱源</strong><i>ほぼ同じ温度</i><b>⇄</b><strong>気体</strong><i>ほぼ同じ温度</i></div><p>わずかな操作で逆向きへ戻せる。周囲にも変化を残さない理想的な変化。</p></article>
  <article className="irreversible"><header><b>不可逆な熱移動</b><span>はっきりした温度差がある</span></header><div><strong>高温</strong><i>熱源</i><b>→</b><strong>低温</strong><i>気体</i></div><p>熱は高温側から低温側へ一方向に流れ、自然には元へ戻らない。</p></article>
 </figure>;
}

function EntropyDefinitionVisual(){
 return <div className="entropy-definition-v2">
  <article className="entropy-definition-card"><small>温度一定の可逆な熱移動で定義</small><MathFormula expression="\Delta S=\frac{Q_{\mathrm{rev}}}{T}" display/><p><MathFormula expression="\Delta S"/> は、変化の前後でエントロピーがどれだけ増減したかを表す。<MathFormula expression="Q_{\mathrm{rev}}"/> は可逆な手順で受け取った熱、<MathFormula expression="T"/> は絶対温度。</p></article>
 </div>;
}

function EntropyExperimentVisual(){
 return <figure className="entropy-experiment-visual" aria-label="100ジュールの可逆・不可逆熱移動におけるエントロピー収支">
  <article className="reversible"><header><b>可逆</b><span>ほぼ同じ温度で100 Jを渡す</span></header><div className="entropy-transfer-row"><span><small>300 Kの熱源</small><MathFormula expression="-\frac{100\ \mathrm J}{300\ \mathrm K}=-0.33\ \mathrm{J/K}" display/></span><div className="entropy-heat-arrow"><MathFormula expression="Q=100\ \mathrm{J}"/><b>→</b></div><span><small>300 Kの気体</small><MathFormula expression="+\frac{100\ \mathrm J}{300\ \mathrm K}=+0.33\ \mathrm{J/K}" display/></span></div><footer><MathFormula expression="\boxed{\Delta S_{\mathrm{total}}=0}" display/><p>エントロピーは移動するが、新しく生まれない。</p></footer></article>
  <article className="irreversible"><header><b>不可逆</b><span>温度差があるまま100 Jを渡す</span></header><div className="entropy-transfer-row"><span><small>500 Kの熱源</small><MathFormula expression="-\frac{100\ \mathrm J}{500\ \mathrm K}=-0.20\ \mathrm{J/K}" display/></span><div className="entropy-heat-arrow"><MathFormula expression="Q=100\ \mathrm{J}"/><b>→</b></div><span><small>300 Kの気体</small><MathFormula expression="+\frac{100\ \mathrm J}{300\ \mathrm K}=+0.33\ \mathrm{J/K}" display/></span></div><footer><MathFormula expression="\boxed{\Delta S_{\mathrm{total}}=+0.133\ \mathrm{J/K}}" display/><p>差の0.133 J/Kが、不可逆性によって生成された。</p></footer></article>
  <figcaption>気体だけではなく、<strong>熱源と気体を合わせた全体</strong>で比べる。</figcaption>
 </figure>;
}

function EngineEntropyVisual(){
 return <figure className="entropy-engine-comparison" aria-label="可逆熱機関と不可逆熱機関のエントロピー生成と仕事の比較">
  <header className="entropy-engine-conditions">
   <div className="engine-condition hot"><small>高温熱源</small><MathFormula expression="T_H=500\ \mathrm K"/></div>
   <div className="engine-condition heat"><small>受け取る熱</small><MathFormula expression="Q_{\mathrm{in}}=1000\ \mathrm J"/></div>
   <div className="engine-condition cold"><small>低温熱源</small><MathFormula expression="T_L=300\ \mathrm K"/></div>
  </header>
  <div><article className="reversible"><b>可逆な熱機関</b><MathFormula expression="\Delta S_{\mathrm{total}}=0" display/><p>必要最小限の排熱</p><MathFormula expression="Q_{\mathrm{out}}=600\ \mathrm J" display/><MathFormula expression="W=400\ \mathrm J\quad e=40\%" display/></article><article className="irreversible"><b>不可逆な熱機関</b><MathFormula expression="\Delta S_{\mathrm{total}}=+0.5\ \mathrm{J/K}" display/><p>余計な排熱が必要</p><MathFormula expression="Q_{\mathrm{out}}=750\ \mathrm J" display/><MathFormula expression="W=250\ \mathrm J\quad e=25\%" display/></article></div>
  <figcaption><strong>エントロピー生成が大きいほど、排熱が増えて仕事が減る。</strong> 同じ二つの熱源なら、エントロピーを生成しない可逆機関が最大効率。</figcaption>
 </figure>;
}

function CarnotEntropyVisual(){
 return <figure className="entropy-carnot-visual" aria-label="エントロピー収支から見たカルノーサイクルと最大熱効率">
  <div className="entropy-reservoir hot"><small>高温熱源</small><MathFormula expression="T_H" display/><span>エントロピーを渡す</span><MathFormula expression="\frac{Q_{\mathrm{in}}}{T_H}"/></div>
  <div className="entropy-engine"><small>可逆な</small><strong>カルノーサイクル</strong><b>↻</b><MathFormula expression="\Delta S_{\mathrm{gen}}=0"/><small>エントロピーを生成しない</small></div>
  <div className="entropy-reservoir cold"><small>低温熱源</small><MathFormula expression="T_L" display/><span>エントロピーを受け取る</span><MathFormula expression="\frac{Q_{\mathrm{out}}}{T_L}"/></div>
  <ol className="entropy-carnot-steps">
   <li><b>1</b><span>高温で等温膨張<small>熱を受け取る</small></span></li>
   <li><b>2</b><span>断熱膨張<small>熱の出入りなし</small></span></li>
   <li><b>3</b><span>低温で等温圧縮<small>熱を捨てる</small></span></li>
   <li><b>4</b><span>断熱圧縮<small>元の温度へ戻る</small></span></li>
  </ol>
  <div className="entropy-carnot-equations"><MathFormula expression="\frac{Q_{\mathrm{in}}}{T_H}=\frac{Q_{\mathrm{out}}}{T_L}"/><b>したがって</b><MathFormula expression="\boxed{e_{\max}=1-\frac{Q_{\mathrm{out}}}{Q_{\mathrm{in}}}=1-\frac{T_L}{T_H}}"/></div>
  <figcaption><strong>同じ高温熱源と低温熱源の間では、これが熱効率の上限。</strong> 不可逆性を含む現実の熱機関は、必ずこの値より低くなる。</figcaption>
 </figure>;
}

export default function EntropyLesson(){
 const introTurns=[
  ['owl','熱力学第一法則では、熱も仕事もエネルギーとして数えられると学んだな。だが、エネルギーが保存するだけでは説明できないことがある。'],
  ['owl','例えば、熱いコーヒーは放っておけば冷める。だが、冷めたコーヒーが部屋中の熱を勝手に集めて熱々になることはない。どちら向きでもエネルギー量は保存できるのに、自然に起こるのは片方だけだ。'],
  ['ryota','エネルギーが保存されるかどうかだけでは、なぜ片方しか起こらないのか説明できないってこと？'],
  ['owl','そうだ。さらに熱機関では、受け取った熱をすべて仕事へ変えられない。そこで「自然はどちらへ進むのか」「どこまで仕事へ変えられるのか」を数える新しい物差しが必要になる。それがエントロピーだ。']
 ];
 const intuitionTurns=[
  ['ryota','そのエントロピーって、そもそも何？　初めて聞いたんだけど。'],
  ['owl','まずは「偏っていた物質やエネルギーが、どれだけ広がったか」を考えるための量だと思えばいい。よく「乱雑さの度合い」とも説明される。水に落としたインクは全体へ混ざるが、混ざったインクが自然に一滴へ戻ることはない。'],
  ['ryota','インクが広がって、どこにあるのか分からなくなる。それを乱雑になったと考えるの？'],
  ['owl','大まかなイメージはそれでよい。ただし、単に見た目が散らかっているという意味ではないぞ。「乱雑さ」は、物質やエネルギーの偏りがなくなり、全体へ広がって区別しにくくなる様子を思い浮かべるためのイメージだ。'],
  ['ryota','熱も、高温部分に偏っていたエネルギーが周囲へ広がり、温度差がなくなる方向へ進むわけか。'],
  ['owl','その通り。熱いものから冷たいものへ熱が移り、温度差がなくなっていく。こうした自然な変化では、全体のエントロピーが増えていくんだ。エントロピーは、自然に起こる変化の向きを判断するための物差しになる。']
 ];
 const reversibleTurns=[
  ['owl','定義へ進む前に、可逆変化を確認するぞ。可逆とは、気体だけでなく熱源などの周囲も含めて、何の変化も残さず元へ戻せる理想的な変化だ。'],
  ['ryota','どうすれば、熱の移動を元へ戻せるの？'],
  ['owl','熱源と気体の温度差を限りなく小さくする。すると、ほんの少し温度の高低を入れ替えるだけで、熱の流れる向きも反対にできる。摩擦などもないと考えれば、行きと帰りのどちらにも進める理想的な変化になる。'],
  ['ryota','一方通行の変化にせず、わずかな操作で向きを逆にできるようにするんだね。']
 ];
 const definitionTurns=[
  ['ryota','では、その広がり方をどうやって数えるの？'],
  ['owl','温度 [[T]] を一定に保った気体が、可逆的に熱 [[Q_{\\mathrm{rev}}]] を受け取る場合、エントロピーの変化量を [[\\Delta S=\\frac{Q_{\\mathrm{rev}}}{T}]] と定義する。'],
  ['ryota','「可逆的に熱を受け取る」って何？　初めて聞いたよ。'],
  ['owl','「rev」は reversible、つまり可逆という意味だ。気体と限りなく近い温度の熱源に触れさせながら、ゆっくり等温膨張させる。温度差や摩擦による余分なエントロピーの生成をなくした、理想的な変化なんだ。'],
  ['ryota','なるほど。現実の変化を理想化して考えているんだね。でも、なぜわざわざ可逆変化を使うの？'],
  ['owl','エントロピーの変化量 [[\\Delta S]] は、最初と最後の状態だけで決まるからだ。現実には不可逆な変化が起きても、同じ最初と最後の状態を結ぶ可逆経路を考えれば、エントロピー変化を計算できる。'],
  ['ryota','つまり、実際の変化を、計算しやすい理想的な変化に置き換えるわけだね。'],
  ['owl','そうだ。ただし、実際の変化そのものが可逆になるわけではないぞ。あくまで、同じ状態間の [[\\Delta S]] を求めるために、計算用の可逆経路を利用するんだ。']
 ];
 const historyTurns=[
  ['ryota','でも、なぜわざわざ熱を温度で割る形にしたの？'],
  ['owl','同じ100 Jの熱でも、どの温度で受け取るかによって、エントロピーの変化量が違うからだ。低い温度で受け取るほど、エントロピーの増加は大きくなる。'],
  ['ryota','だから、熱の量だけでなく、受け取るときの温度も考えないといけないんだね。'],
  ['owl','そうだ。熱機関を研究したクラウジウスは、熱を絶対温度で割った量に注目し、エントロピーという量を定義した。この量を使えば、自然な変化の向きや、熱機関の効率の限界を考えられるんだ。厳密な導出は、ここでは省略するぞ。']
 ];
 const experimentTurns=[
  ['ryota','可逆と不可逆の違いを、実際に数字で比べられる？'],
  ['owl','300 Kの気体が等温膨張しながら100 Jを受け取る例で比べよう。計算は図にまとめたから、ここでは結果の意味に注目するぞ。'],
  ['ryota','違うのは、熱を渡した熱源の方なんだね。'],
  ['owl','そうだ。ほぼ同じ温度の熱源から可逆に渡せば、熱源の減少と気体の増加が打ち消し合う。大きな温度差があるまま一気に渡すと打ち消し切れず、全体のエントロピーが増える。'],
  ['ryota','不可逆性を、「なんとなく元に戻らない」ではなく数値で測れた。'],
  ['owl','大事なのは気体だけで判断しないことだ。熱源や周囲まで含めた全体で、可逆なら0、不可逆なら正になる。']
 ];
 const engineTurns=[
  ['ryota','この増えた量が、熱機関の効率とどうつながるの？'],
  ['owl','一周後、気体の [[\\Delta S]] は0だ。だが現実の機関では全体にエントロピーが生成され、その分だけ低温側へ余計な熱を捨てなければならない。'],
  ['ryota','同じ1000 Jを受け取っても、可逆なら400 Jの仕事、不可逆な例では250 Jしか取り出せない。失ったエネルギーではなく、仕事にできる可能性を失ったんだ。'],
  ['owl','その通り。エネルギーそのものは失われていない。しかし、不可逆な変化によってエントロピーが生成されると、同じ熱源から同じ熱を受け取っても、取り出せる仕事は少なくなる。だから、エントロピーを生成しない可逆な熱機関が最大効率を実現できるんだ。'],
  ['ryota','エントロピーは、自然な変化の向きだけでなく、実現できる熱効率の上限まで教えるんだね。'],
  ['owl','そうだ。カルノーサイクルは、その上限を実現する代表的な可逆サイクルだ。同じ二つの熱源の間なら、完全に可逆な熱機関はどれも同じ最大効率になる。']
 ];
 const carnotTurns=[
  ['owl','では最後に、前回学んだカルノーサイクルがなぜ最大効率になるのかを、今度はエントロピーを使って改めて説明しようか。'],
  ['ryota','カルノーサイクルは前回学んだけど、いまいちよく分からなかったんだよな。途中で急に「可逆変化なら最大効率だ」と言われても、なぜそれが効率につながるのかピンとこなかった。'],
  ['owl','今回は、その理由が見えるぞ。カルノーサイクルは、二つの等温変化と二つの断熱変化を、すべて可逆に行う理想的なサイクルだ。温度差を限りなく小さくして熱を受け渡し、摩擦などもないので、余分なエントロピーを生成しない。'],
  ['ryota','一周すると気体は元の状態へ戻るから、気体自身のエントロピー変化は0だったね。'],
  ['owl','そうだ。さらにエントロピーを生成しないので、高温熱源が失う [[Q_{\\mathrm{in}}/T_H]] と、低温熱源が受け取る [[Q_{\\mathrm{out}}/T_L]] が等しくなる。そこから最大熱効率は [[e_{\\max}=1-T_L/T_H]] と求められる。'],
  ['ryota','では、同じ [[T_H]] と [[T_L]] の間で動くなら、もっと複雑で賢そうなサイクルを作っても、カルノーサイクルを超えられない？'],
  ['owl','超えられない。不可逆な変化が一つでもあればエントロピーが生成され、低温側へ捨てる熱が増え、その分だけ仕事が減るからだ。完全に可逆な熱機関はすべて同じ最大効率になり、カルノーサイクルはその上限を示す代表なんだ。'],
  ['ryota','カルノーサイクルは、実際に作る完成品というより「これ以上は絶対に無理」という基準なんだね。'],
  ['owl','その理解でよい。しかも [[e_{\\max}=1-T_L/T_H]] だから、効率を100％にするには [[T_L=0\\,\\mathrm{K}]] が必要になる。絶対零度には到達できないので、熱をすべて仕事へ変える熱機関は作れないんだ。']
 ];

 return <section className="thermodynamics-first-law-lesson entropy-lesson">
  <header className="first-law-intro entropy-intro"><span>RELATED TOPIC / ENTROPY</span><h2>エントロピーは、変化の向きを測る物差し。</h2><p>定義を覚えるだけでなく、なぜ必要なのか、何を判定できるのかまで理解する。</p></header>
  <figure className="entropy-hero-visual">
   <img src={entropySpreadingHero} alt="高温側に偏っていた熱エネルギーが低温側へ広がり、やがて温度が均一になる様子"/>
   <figcaption><b>温度差がある状態</b><span>熱が高温側から低温側へ自然に移る</span><b>温度が均一な状態</b></figcaption>
  </figure>
  <section className="first-law-step alternate"><StepHeader number="1" kicker="WHY ENTROPY?" title="第一法則だけでは、向きが分からない">保存される量の先に、自然に進む方向を考える。</StepHeader><Dialogue turns={introTurns}/><EntropyPurpose/><HeatDirectionVisual/><Dialogue turns={intuitionTurns}/></section>
  <section className="first-law-step"><StepHeader number="2" kicker="REVERSIBLE / IRREVERSIBLE" title="定義の前に、可逆性を理解する">わずかな操作で、逆向きにも進める理想的な変化。</StepHeader><Dialogue turns={reversibleTurns}/><ReversibilityVisual/></section>
  <section className="first-law-step alternate"><StepHeader number="3" kicker="DEFINITION" title="エントロピー変化を定義する">熱を温度で重み付けし、変化の前後を比べる。</StepHeader><EntropyDefinitionVisual/><Dialogue turns={definitionTurns}/><Dialogue turns={historyTurns}/></section>
  <section className="first-law-step"><StepHeader number="4" kicker="ENTROPY GENERATION" title="不可逆性を、数値で見つける">同じ100 Jでも、どの温度から移ったかで全体の変化が違う。</StepHeader><EntropyExperimentVisual/><Dialogue turns={experimentTurns}/></section>
  <section className="first-law-step alternate"><StepHeader number="5" kicker="WHY IT MATTERS" title="増えたエントロピーは、仕事を減らす">熱機関の損失と最大効率を同じ物差しで説明する。</StepHeader><EngineEntropyVisual/><Dialogue turns={engineTurns}/></section>
  <section className="first-law-step"><StepHeader number="6" kicker="CARNOT REVISITED" title="カルノーサイクルを、エントロピーから見直す">エントロピーを生成しないからこそ、これ以上の熱効率は存在しない。</StepHeader><Dialogue turns={carnotTurns}/><CarnotEntropyVisual/></section>
  <div className="first-law-takeaway entropy-takeaway"><small>熱力学第二法則をエントロピーで表す</small><MathFormula expression="\boxed{\Delta S_{\mathrm{total}}\ge 0}" display/><p><strong>可逆変化では0、自然に起こる不可逆変化では正。</strong> エントロピーは、エネルギーの量では分からなかった「自然に進む向き」と「仕事へ変えられる限界」を示す。</p></div>
 </section>;
}
