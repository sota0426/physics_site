import React,{useEffect,useRef,useState} from 'react';
import {ArrowRight,Clock3,Pause,Play,RotateCcw,Volume2} from 'lucide-react';
import MathFormula from './MathFormula';
import SotaCharacter from './SotaCharacter';
import './sine-wave-equation.css';

function RichText({children}){
 const parts=String(children).split(/(\[\[[^\]]+\]\])/g);
 return parts.map((part,index)=>part.startsWith('[[')&&part.endsWith(']]')?<MathFormula key={index} expression={part.slice(2,-2)}/>:part);
}

function Dialogue({turns}){
 return <div className="concept-dialogue-list sine-dialogue">{turns.map(([speaker,text],index)=><div className={`concept-dialogue-turn ${speaker} ${speaker==='owl'?'strong':''}`} key={index}>{speaker==='owl'?<img src="/assets/vector-owl.png" alt="案内役のフクロウ"/>:<SotaCharacter/>}<div><p><RichText>{text}</RichText></p></div></div>)}</div>;
}

function StepHeader({number,kicker,title,children}){
 return <header className="sine-step-header"><b>{number}</b><div><span>{kicker}</span><h3>{title}</h3><p>{children}</p></div></header>;
}

function WaveFunctionNotation(){
 return <section className="wave-function-notation"><div><small>波の変位を表す一つの式</small><MathFormula expression="y(x,t)" display/></div><dl><div><dt><MathFormula expression="y"/></dt><dd>媒質の変位</dd></div><div><dt><MathFormula expression="x"/></dt><dd>どの位置の媒質か</dd></div><div><dt><MathFormula expression="t"/></dt><dd>どの時刻か</dd></div></dl><footer><span>原点なら <MathFormula expression="x=0"/></span><ArrowRight size={16}/><MathFormula expression="y(0,t)"/></footer></section>;
}

function HarmonicMotionCanvas({running,speed,resetKey,viewAngle}){
 const canvasRef=useRef(null),timeRef=useRef(0);
 useEffect(()=>{timeRef.current=0},[resetKey]);
 useEffect(()=>{
  const canvas=canvasRef.current;if(!canvas)return undefined;
  const context=canvas.getContext('2d');let frame,last=performance.now(),width=0,height=0;
  const draw=()=>{
   const phase=timeRef.current%(Math.PI*2),mobile=width<650;
   context.clearRect(0,0,width,height);context.fillStyle='#f9fcfd';context.fillRect(0,0,width,height);
   const circleX=mobile?width*.38:130,circleY=mobile?125:145,radius=68,trackX=mobile?width*.76:245,depth=Math.max(0,Math.cos(viewAngle*Math.PI/180));
   const pointX=circleX+radius*Math.cos(phase)*depth,pointY=circleY-radius*Math.sin(phase);
   context.fillStyle='#315f72';context.font='800 12px "Noto Sans JP"';context.fillText(viewAngle===90?'円運動を真横から見る':'円運動を斜めから見る',circleX-64,31);context.fillText('取り出した単振動',trackX-46,31);
   context.strokeStyle='#aac5d0';context.lineWidth=2;context.beginPath();context.ellipse(circleX,circleY,Math.max(1,radius*depth),radius,0,0,Math.PI*2);context.stroke();context.strokeStyle='#d2e0e6';context.setLineDash([4,5]);context.beginPath();context.moveTo(circleX-radius-12,circleY);context.lineTo(trackX+18,circleY);context.moveTo(trackX,circleY-radius-12);context.lineTo(trackX,circleY+radius+12);context.stroke();context.setLineDash([]);
   context.strokeStyle='#4a91aa';context.lineWidth=3;context.beginPath();context.moveTo(circleX,circleY);context.lineTo(pointX,pointY);context.stroke();context.strokeStyle='#df8a3688';context.setLineDash([4,4]);context.beginPath();context.moveTo(pointX,pointY);context.lineTo(trackX,pointY);context.stroke();context.setLineDash([]);
   [[pointX,pointY,6,'#4a91aa'],[trackX,pointY,8,'#df8a36']].forEach(([x,y,r,c])=>{context.beginPath();context.arc(x,y,r,0,Math.PI*2);context.fillStyle=c;context.fill();context.strokeStyle='#fff';context.lineWidth=2;context.stroke()});
   context.fillStyle='#b76c29';context.font='800 11px "Noto Sans JP"';context.fillText('y',trackX+13,pointY+4);context.fillStyle='#66818d';context.font='700 9px "Noto Sans JP"';context.fillText(viewAngle===90?'円が一本の線に重なり、上下運動だけが見える':'見る角度を変えると円が細い楕円に見える',circleX-82,circleY+radius+29);
   const graphLeft=mobile?38:315,graphRight=width-26,graphMid=mobile?390:145,graphAmplitude=68,graphTop=graphMid-88,graphBottom=graphMid+88,graphWidth=graphRight-graphLeft;
   context.fillStyle='#315f72';context.font='800 12px "Noto Sans JP"';context.fillText('位相と変位の対応',graphLeft,mobile?280:31);context.strokeStyle='#9bb6c1';context.lineWidth=1.3;context.beginPath();context.moveTo(graphLeft,graphTop);context.lineTo(graphLeft,graphBottom);context.moveTo(graphLeft,graphMid);context.lineTo(graphRight,graphMid);context.stroke();context.fillStyle='#6b8590';context.font='italic 700 12px serif';context.fillText('y',graphLeft-17,graphTop+5);context.fillText('θ',graphRight-2,graphMid+20);
   context.beginPath();for(let index=0;index<=180;index++){const ratio=index/180,x=graphLeft+graphWidth*ratio,y=graphMid-graphAmplitude*Math.sin(Math.PI*2*ratio);if(index===0)context.moveTo(x,y);else context.lineTo(x,y)}context.strokeStyle='#4a91aa';context.lineWidth=3;context.stroke();
   const ratio=phase/(Math.PI*2),graphX=graphLeft+graphWidth*ratio,graphY=graphMid-graphAmplitude*Math.sin(phase);context.strokeStyle='#df8a3688';context.setLineDash([4,4]);context.beginPath();context.moveTo(graphX,graphTop);context.lineTo(graphX,graphBottom);context.stroke();context.setLineDash([]);context.beginPath();context.arc(graphX,graphY,7,0,Math.PI*2);context.fillStyle='#df8a36';context.fill();context.strokeStyle='#fff';context.lineWidth=2;context.stroke();
   context.fillStyle='#6c8792';context.font='700 9px "Noto Sans JP"';context.textAlign='center';['0','π/2','π','3π/2','2π'].forEach((label,index)=>context.fillText(label,graphLeft+graphWidth*index/4,graphBottom+18));context.textAlign='start';
  };
  const resize=()=>{const box=canvas.getBoundingClientRect(),ratio=Math.min(window.devicePixelRatio||1,2);width=Math.max(300,box.width);const targetHeight=width<650?500:290;if(Math.abs(box.height-targetHeight)>1)canvas.style.height=`${targetHeight}px`;height=targetHeight;canvas.width=Math.round(width*ratio);canvas.height=Math.round(height*ratio);context.setTransform(ratio,0,0,ratio,0,0);draw()};
  const tick=now=>{const delta=Math.min((now-last)/1000,.04);last=now;if(running)timeRef.current+=delta*speed*1.7;draw();if(running)frame=requestAnimationFrame(tick)};const observer=new ResizeObserver(resize);observer.observe(canvas);resize();if(running)frame=requestAnimationFrame(tick);return()=>{observer.disconnect();cancelAnimationFrame(frame)};
 },[running,speed,resetKey,viewAngle]);
 return <canvas ref={canvasRef} className="harmonic-motion-canvas" role="img" aria-label="等速円運動の高さが単振動となり、位相とともに正弦関数で変化するアニメーション">円運動と単振動</canvas>;
}

function HarmonicMotionLab(){
 const [running,setRunning]=useState(false),[speed,setSpeed]=useState(1),[resetKey,setResetKey]=useState(0),[viewAngle,setViewAngle]=useState(0);
 return <section className="harmonic-motion-lab"><header><div><span>UNIFORM CIRCULAR MOTION → SHM</span><b>円運動を正面から真横へ回して観察する</b></div><div className="wave-lab-controls"><button type="button" onClick={()=>setRunning(value=>!value)}>{running?<Pause size={16}/>:<Play size={16}/>} {running?'一時停止':'再生'}</button><button type="button" onClick={()=>{setRunning(false);setResetKey(value=>value+1)}}><RotateCcw size={15}/>開始位置へ戻す</button><label>速さ<input type="range" min="0.4" max="1.8" step="0.1" value={speed} onChange={event=>setSpeed(Number(event.target.value))}/></label></div></header><div className="view-angle-control"><span>正面（円）</span><input type="range" min="0" max="90" step="1" value={viewAngle} onChange={event=>setViewAngle(Number(event.target.value))}/><span>真横（線）</span><b>{viewAngle}°</b><button type="button" onClick={()=>setViewAngle(90)}>真横から見る</button></div><HarmonicMotionCanvas running={running} speed={speed} resetKey={resetKey} viewAngle={viewAngle}/><footer><MathFormula expression="y(0,t)=A sin θ"/><ArrowRight/><MathFormula expression="θ=ωt"/><ArrowRight/><MathFormula expression="y(0,t)=A sin ωt"/></footer></section>;
}

function PhaseRelationshipFigure(){
 return <figure className="phase-relationship-figure"><article><header><b>同じ変位でも、位相は別</b><span>今だけ同じ高さ</span></header><svg viewBox="0 0 360 220" role="img" aria-label="同じ変位にありながら進む向きが異なる二つの位相"><circle cx="180" cy="120" r="75" className="phase-track"/><line x1="92" y1="82" x2="268" y2="82" className="phase-guide"/><line x1="180" y1="120" x2="245" y2="82" className="phase-radius warm"/><line x1="180" y1="120" x2="115" y2="82" className="phase-radius cool"/><circle cx="245" cy="82" r="9" className="phase-point warm"/><circle cx="115" cy="82" r="9" className="phase-point cool"/><path d="M250 76 L239 52 L232 63" className="phase-arrow warm"/><path d="M110 89 L101 114 L94 103" className="phase-arrow cool"/><text x="252" y="78">θ</text><text x="73" y="77">π−θ</text><text x="180" y="67" textAnchor="middle" className="phase-note">同じ変位 y</text><text x="180" y="211" textAnchor="middle" className="phase-note">進む向きが違うので、その後は別の変位</text></svg></article><article><header><b>位相差が π なら逆位相</b><span>いつも正反対</span></header><svg viewBox="0 0 360 220" role="img" aria-label="位相がパイずれ、変位が常に正反対となる逆位相"><line x1="65" y1="120" x2="295" y2="120" className="phase-guide"/><line x1="120" y1="42" x2="120" y2="198" className="oscillator-line"/><line x1="240" y1="42" x2="240" y2="198" className="oscillator-line"/><circle cx="120" cy="70" r="11" className="phase-point warm"/><circle cx="240" cy="170" r="11" className="phase-point cool"/><path d="M120 61 L120 42 L112 52" className="phase-arrow warm"/><path d="M240 179 L240 198 L232 188" className="phase-arrow cool"/><text x="120" y="28" textAnchor="middle">θ</text><text x="240" y="28" textAnchor="middle">θ＋π</text><text x="180" y="104" textAnchor="middle" className="phase-difference">位相差 π</text><text x="180" y="215" textAnchor="middle" className="phase-note">一方が上なら、もう一方は下</text></svg></article><figcaption><span><b>同位相</b>：位相差が <MathFormula expression="2π"/> の整数倍</span><span><b>逆位相</b>：位相差が <MathFormula expression="π"/></span></figcaption></figure>;
}

function TimePhaseGraph(){
 const [step,setStep]=useState(0);
 const points=Array.from({length:321},(_,index)=>{const ratio=index/320,x=86+ratio*824,y=151-82*Math.sin(Math.PI*4*ratio);return `${x.toFixed(1)},${y.toFixed(1)}`}).join(' ');
 const progressPoints=Array.from({length:step*20+1},(_,index)=>{const ratio=index/320,x=86+ratio*824,y=151-82*Math.sin(Math.PI*4*ratio);return `${x.toFixed(1)},${y.toFixed(1)}`}).join(' ');
 const ticks=[['0','0'],['T/4','π/2'],['T/2','π'],['3T/4','3π/2'],['T','2π'],['5T/4','5π/2'],['3T/2','3π'],['7T/4','7π/2'],['2T','4π']];
 const timeTerms=['0','\\frac{1}{8}T','\\frac{1}{4}T','\\frac{3}{8}T','\\frac{1}{2}T','\\frac{5}{8}T','\\frac{3}{4}T','\\frac{7}{8}T','T','\\frac{9}{8}T','\\frac{5}{4}T','\\frac{11}{8}T','\\frac{3}{2}T','\\frac{13}{8}T','\\frac{7}{4}T','\\frac{15}{8}T','2T'];
 const cycleTerms=['0','\\frac{1}{8}','\\frac{1}{4}','\\frac{3}{8}','\\frac{1}{2}','\\frac{5}{8}','\\frac{3}{4}','\\frac{7}{8}','1','\\frac{9}{8}','\\frac{5}{4}','\\frac{11}{8}','\\frac{3}{2}','\\frac{13}{8}','\\frac{7}{4}','\\frac{15}{8}','2'];
 const phaseResults=['0','π/4','π/2','3π/4','π','5π/4','3π/2','7π/4','2π','9π/4','5π/2','11π/4','3π','13π/4','7π/2','15π/4','4π'];
 const reducedPhases=['','','','','','','','','','π/4','π/2','3π/4','π','5π/4','3π/2','7π/4','2π'];
 const ratio=step/16,currentX=86+824*ratio,currentY=151-82*Math.sin(Math.PI*4*ratio);
 const phaseExpression=step>8?`θ=2π×${cycleTerms[step]}=${phaseResults[step]}=2π+${reducedPhases[step]}`:`θ=2π×${cycleTerms[step]}=${phaseResults[step]}`;
 const previousX=currentX-412;
 return <figure className="time-phase-graph"><header><div><span>Y–t GRAPH</span><b>時刻を <MathFormula expression="T/8"/> ずつ進めて、2周期の位相変化を見る</b></div></header><div className="time-phase-toolbar"><div><span>時刻<MathFormula expression={`t=${timeTerms[step]}`}/></span><span>サイクル数<MathFormula expression={`t/T=${cycleTerms[step]}`}/></span><span className="phase-calculation">位相の計算<MathFormula expression={phaseExpression}/></span></div><nav aria-label="時刻を動かす"><button className="time-step-button" type="button" onClick={()=>setStep(value=>Math.max(0,value-1))} disabled={step===0}>− <MathFormula expression="T/8"/></button><button className="time-step-button" type="button" onClick={()=>setStep(value=>Math.min(16,value+1))} disabled={step===16}>＋ <MathFormula expression="T/8"/></button></nav></div><svg viewBox="0 0 1000 330" role="img" aria-label="横軸を時刻とし、8分の1周期ずつ現在時刻を動かせる2周期分の単振動グラフ"><line x1="70" y1="151" x2="940" y2="151" className="time-axis"/><line x1="86" y1="42" x2="86" y2="260" className="time-axis"/>{ticks.map(([time,phase],index)=>{const x=86+824*index/8;return <g key={time}><line x1={x} y1="55" x2={x} y2="252" className="time-guide"/><text x={x} y="276" textAnchor="middle" className="time-label">{time}</text><text x={x} y="299" textAnchor="middle" className="phase-axis-label">（{phase}）</text></g>})}<polyline points={points} className="time-sine-base"/><polyline points={progressPoints} className="time-sine-progress"/>{step>8&&<g className="same-phase-comparison"><line x1={previousX} y1={currentY} x2={currentX} y2={currentY}/><circle cx={previousX} cy={currentY} r="8"/><text x={previousX} y={Math.min(247,currentY+25)} textAnchor="middle">1周期前</text></g>}<line x1={currentX} y1="48" x2={currentX} y2="252" className="current-time-guide"/><circle cx={currentX} cy={currentY} r="10" className="current-time-point"/><text x={currentX} y={Math.max(30,currentY-18)} textAnchor="middle" className="current-time-label">現在</text><text x="951" y="158" className="axis-symbol">t</text><text x="76" y="35" className="axis-symbol">y</text><text x="930" y="319" textAnchor="end" className="phase-axis-title">括弧内は位相</text></svg></figure>;
}

function DelayVisual(){
 return <figure className="wave-delay-visual"><div className="delay-scene"><div className="delay-person source"><span className="delay-position"><MathFormula expression="原点\ x=0"/></span><Volume2/><b>声を出す</b><span>発した時刻</span><MathFormula expression="t-t'"/></div><div className="delay-path"><span className="sound-ring one"/><span className="sound-ring two"/><span className="sound-ring three"/><div><b>距離 <MathFormula expression="x"/></b><small>速さ <MathFormula expression="v"/> で伝わる</small></div></div><div className="delay-person listener"><span className="delay-position"><MathFormula expression="位置\ x"/></span><Clock3/><b>声を聞く</b><span>現在の時刻</span><MathFormula expression="t"/></div></div><figcaption><strong>ある位置 <MathFormula expression="x"/> で聞く音 ＝ 原点で <MathFormula expression="t'"/> 秒前に発した音</strong><MathFormula expression="y(x,t)=y\left(0,t-t'\right)" display/></figcaption></figure>;
}

function DelayEquationSummary({resolved=false}){
 return <div className={`delay-equation-summary ${resolved?'resolved':''}`}>{resolved?<><small><MathFormula expression="t'=x/v"/> を代入する</small><MathFormula expression="y(x,t)=y\left(0,t-\frac{x}{v}\right)" display/></>:<><small><MathFormula expression="t'"/>：波が原点から位置 <MathFormula expression="x"/> まで届く時間</small><MathFormula expression="y(x,t)=y\left(0,t-t'\right)" display/></>}</div>;
}

function EquationRoute(){
 return <section className="equation-route">
  <div><small>原点 <MathFormula expression="x=0"/> の単振動</small><MathFormula expression="y(0,t)=A\sin\left(2\pi\frac{t}{T}\right)" display/></div>
  <b>位置 <MathFormula expression="x"/> には <MathFormula expression="x/v"/> 秒遅れて届く</b>
  <i>↓</i>
  <div><small>位置 <MathFormula expression="x"/> の運動は、原点の <MathFormula expression="x/v"/> 秒前の運動と同じ</small><MathFormula expression="y(x,t)=y\left(0,t-\frac{x}{v}\right)=A\sin\left[2\pi\frac{t-\frac{x}{v}}{T}\right]" display/></div>
  <i>↓</i>
  <div><small>時間の項と距離の項に分ける</small><MathFormula expression="y(x,t)=A\sin\left[2\pi\left(\frac{t}{T}-\frac{x}{vT}\right)\right]" display/></div>
  <b><MathFormula expression="vT=λ"/> だから <MathFormula expression="x/vT=x/λ"/></b>
  <div className="result"><small>正の <MathFormula expression="x"/> 方向へ進む正弦波</small><MathFormula expression="y(x,t)=A\sin\left[2\pi\left(\frac{t}{T}-\frac{x}{λ}\right)\right]" display/></div>
 </section>;
}

function CyclePair(){
 return <section className="cycle-pair"><article><span>原点の位相</span><MathFormula expression="2π×\frac{t}{T}" display/><p>時刻 <MathFormula expression="t"/> に、原点の振動がどこまで進んだか</p></article><b>−</b><article><span>原点からの位相のずれ</span><MathFormula expression="2π×\frac{x}{λ}" display/><p>距離 <MathFormula expression="x"/> によって、原点よりどれだけ遅れるか</p></article><b>＝</b><article className="phase"><span>位置 <MathFormula expression="x"/>、時刻 <MathFormula expression="t"/> の位相</span><MathFormula expression="2π(\frac{t}{T}−\frac{x}{λ})" display/><p>原点の位相から、距離による遅れを引く</p></article></section>;
}

function PhaseDistanceCanvas({running,speed,resetKey,distance,launched}){
 const canvasRef=useRef(null),timeRef=useRef(0);
 useEffect(()=>{timeRef.current=0},[resetKey]);
 useEffect(()=>{
  const canvas=canvasRef.current;if(!canvas)return undefined;
  const context=canvas.getContext('2d');let frame,last=performance.now(),width=0,height=0;
  const draw=()=>{
   const elapsed=launched?timeRef.current:0,phase=elapsed%(Math.PI*2),lag=Math.PI*2*distance,reached=distance===0||elapsed>=lag,delayed=reached?elapsed-lag:0,mobile=width<650;
   context.clearRect(0,0,width,height);context.fillStyle='#fbfdfe';context.fillRect(0,0,width,height);
   const cx=mobile?width/2:155,cy=mobile?128:155,radius=78;
   context.fillStyle='#315f72';context.font='800 12px "Noto Sans JP"';context.textAlign='center';context.fillText('同じ円で位相を比較',cx,28);context.strokeStyle='#b8ccd5';context.lineWidth=2;context.beginPath();context.arc(cx,cy,radius,0,Math.PI*2);context.stroke();context.strokeStyle='#d9e5ea';context.setLineDash([4,4]);context.beginPath();context.moveTo(cx-radius-10,cy);context.lineTo(cx+radius+10,cy);context.moveTo(cx,cy-radius-10);context.lineTo(cx,cy+radius+10);context.stroke();context.setLineDash([]);
   const points=[[phase,'#df7c35','x=0'],[delayed,'#4a91aa',reached?'位置 x':'']];
   points.forEach(([angle,color,label])=>{const px=cx+radius*Math.cos(angle),py=cy-radius*Math.sin(angle);context.strokeStyle=color;context.lineWidth=2.5;context.beginPath();context.moveTo(cx,cy);context.lineTo(px,py);context.stroke();context.beginPath();context.arc(px,py,7,0,Math.PI*2);context.fillStyle=color;context.fill();context.strokeStyle='#fff';context.lineWidth=2;context.stroke();context.fillStyle=color;context.font='800 9px "Noto Sans JP"';context.fillText(label,px,py-13)});
   if(lag>0&&reached){context.strokeStyle='#6e87ad';context.lineWidth=5;context.globalAlpha=.45;context.beginPath();context.arc(cx,cy,radius*.62,-phase,-delayed,false);context.stroke();context.globalAlpha=1;context.fillStyle='#526f99';context.font='800 10px "Noto Sans JP"';context.fillText('距離による位相差',cx,cy+5)}
   const graphLeft=mobile?35:300,graphRight=width-28,graphMid=mobile?385:155,amplitude=70,graphWidth=graphRight-graphLeft;
   context.fillStyle='#315f72';context.font='800 12px "Noto Sans JP"';context.textAlign='start';context.fillText('一波長ぶん離れた媒質の現在位置',graphLeft,mobile?285:28);context.strokeStyle='#9cb7c1';context.lineWidth=1.2;context.beginPath();context.moveTo(graphLeft,graphMid);context.lineTo(graphRight,graphMid);context.stroke();
   for(let index=0;index<=32;index++){const ratio=index/32,px=graphLeft+graphWidth*ratio,particleReached=launched&&elapsed>=Math.PI*2*ratio,py=particleReached?graphMid-amplitude*Math.sin(elapsed-Math.PI*2*ratio):graphMid,origin=index===0,selected=Math.abs(ratio-distance)<.001;context.beginPath();context.arc(px,py,selected?8:origin?7:4.5,0,Math.PI*2);context.fillStyle=selected?'#4a91aa':origin?'#df7c35':particleReached?'#8cb4c3':'#cbd8de';context.fill();if(selected||origin){context.strokeStyle='#fff';context.lineWidth=2;context.stroke();context.strokeStyle=selected?'#4a91aa66':'#df7c3566';context.setLineDash([4,4]);context.beginPath();context.moveTo(px,graphMid-amplitude-15);context.lineTo(px,graphMid+amplitude+15);context.stroke();context.setLineDash([])}}
   const wavefront=Math.min(1,elapsed/(Math.PI*2));if(launched&&wavefront<1){const frontX=graphLeft+graphWidth*wavefront;context.strokeStyle='#d1873f';context.lineWidth=2;context.setLineDash([5,4]);context.beginPath();context.moveTo(frontX,graphMid-amplitude-18);context.lineTo(frontX,graphMid+amplitude+18);context.stroke();context.setLineDash([]);context.fillStyle='#b86d2a';context.font='800 9px "Noto Sans JP"';context.textAlign='center';context.fillText('波面',frontX,graphMid-amplitude-25);context.textAlign='start'}
   context.fillStyle='#6c8590';context.font='700 9px "Noto Sans JP"';context.fillText('x=0',graphLeft-10,graphMid+amplitude+30);context.textAlign='right';context.fillText('x=λ',graphRight+5,graphMid+amplitude+30);context.textAlign='start';
  };
  const resize=()=>{const box=canvas.getBoundingClientRect(),ratio=Math.min(window.devicePixelRatio||1,2);width=Math.max(300,box.width);const targetHeight=width<650?500:310;if(Math.abs(box.height-targetHeight)>1)canvas.style.height=`${targetHeight}px`;height=targetHeight;canvas.width=Math.round(width*ratio);canvas.height=Math.round(height*ratio);context.setTransform(ratio,0,0,ratio,0,0);draw()};const tick=now=>{const delta=Math.min((now-last)/1000,.04);last=now;if(running&&launched)timeRef.current+=delta*speed*.85;draw();if(running&&launched)frame=requestAnimationFrame(tick)};const observer=new ResizeObserver(resize);observer.observe(canvas);resize();if(running&&launched)frame=requestAnimationFrame(tick);return()=>{observer.disconnect();cancelAnimationFrame(frame)};
 },[running,speed,resetKey,distance,launched]);
 return <canvas ref={canvasRef} className="phase-distance-canvas" role="img" aria-label="原点と離れた位置の円運動を比較し、距離による位相差を示すアニメーション">距離による位相差</canvas>;
}

function PhaseDistanceLab(){
 const [running,setRunning]=useState(false),[speed,setSpeed]=useState(1),[resetKey,setResetKey]=useState(0),[distance,setDistance]=useState(.25),[launched,setLaunched]=useState(false);
 const choices=[[0,'0'],[.25,'λ/4'],[.5,'λ/2']];
 const selectedLabel=choices.find(([value])=>value===distance)?.[1]??'0';
 const phaseExpressions={
  0:'θ=\\underbrace{2π×\\frac{t}{T}}_{\\text{原点の位相}}-\\underbrace{2π×0}_{\\text{距離による位相の遅れ}}',
  .25:'θ=\\underbrace{2π×\\frac{t}{T}}_{\\text{原点の位相}}-\\underbrace{2π×\\frac{1}{4}}_{\\text{距離による位相の遅れ}}',
  .5:'θ=\\underbrace{2π×\\frac{t}{T}}_{\\text{原点の位相}}-\\underbrace{2π×\\frac{1}{2}}_{\\text{距離による位相の遅れ}}'
 };
 const selectDistance=value=>{setDistance(value);setResetKey(key=>key+1);setLaunched(true);setRunning(true)};
 return <section className="phase-distance-lab"><header><div><span>PHASE LAG BY DISTANCE</span><b>距離が大きいほど、媒質の位相が遅れる様子を見る</b></div><div className="wave-lab-controls"><button className="launch-wave-button" type="button" onClick={()=>{setResetKey(value=>value+1);setLaunched(true);setRunning(true)}}><Volume2 size={16}/>{launched?'波をもう一度発生':'波を発生'}</button><button type="button" disabled={!launched} onClick={()=>setRunning(value=>!value)}>{running?<Pause size={16}/>:<Play size={16}/>} {running?'一時停止':'再生'}</button></div></header><div className="phase-distance-picker"><fieldset><legend>観察する位置</legend>{choices.map(([value,label])=><label key={label} className={distance===value?'selected':''}><input type="radio" name="phase-distance" checked={distance===value} onChange={()=>selectDistance(value)}/><MathFormula expression={`x=${label}`}/></label>)}</fieldset></div><div className="phase-position-formula"><p><MathFormula expression={`x=${selectedLabel}`}/> における位相</p><MathFormula expression={phaseExpressions[distance]} display/></div><PhaseDistanceCanvas running={running} speed={speed} resetKey={resetKey} distance={distance} launched={launched}/></section>;
}

export default function SineWaveEquationLesson(){
 const intro=[
  ['owl','このページでは、波をつくる一つ一つの媒質の変位を式で表す。ここで扱う正弦波では、どの媒質も力学で学んだ単振動をしているぞ。'],
 ['ryota','でも媒質はたくさん並んでいるよね。その数だけ運動の式を作るの？　そんなの無理じゃん。'],
 ['owl','式は一つでよい。「どの位置の媒質か」を [[x]]、「いつ観察するか」を [[t]] で指定して、そのときの変位 [[y]] を [[y(x,t)]] と表すんだ。考える変数は位置と時刻の二つだけだ。'],
 ['owl','いつも数学で見る [[y(x)]] は、時刻を固定して見たときの「位置 [[x]] における変位」を表す。今回は位置と時刻の二つで変位が変わるから、[[y(x,t)]] として二つの変数を指定するわけだ。'],
 ['ryota','じゃあ [[y(0,t)]] の最初の [[0]] が位置で、次の [[t]] が時刻ということ？'],
 ['owl','その通り。[[y(x,t)]] の位置 [[x]] に [[0]] を入れた形だ。だから [[y(0,t)]] は「原点にある媒質の、時刻 [[t]] における変位」と読めばよい。'],
 ['ryota','まあいいけど。それで、この[[y(x,t)]] っていうのを作っていくわけか。難しそうすぎるぜ。'],
 ['owl','いや、それほどでもない。なんたって波は全員同じ動きをしてるからな、違うのは振動を始めるタイミング、つまり位相だけだ。「時間によっての位相の進み具合」と「距離によってどれだけ位相がズレるか」の２つが分かれば、一つの式で全員の運動を表せる。'],
  ['ryota','いや、それほどでもあるだろ。すでに難しそうすぎる。'],
 ['owl','まず原点 [[x=0]] の単振動と位相を思い出そう。原点の変位を表す [[y(0,t)=A sin ωt]] は覚えているか？'],
 ['ryota','[[y(0,t)=A sin ωt]]...？　習いましたかね？　初見、ですね...はい。'],['owl','初見な訳あるか！　[[A]]は振幅で、[[ω]] は角振動数だ。角振動数の定義は、単位時間あたりに回転する角度(rad)だ。そして、１秒で[[ω]]radだけ回転して、周期[[T]]秒で[[2π]]rad回転することを考慮すると、[[T=\\frac{2π}{ω}]]という公式が導ける。どうだ、思い出したか？'],['ryota','あーはいはい。[[T=\\frac{2π}{ω}]]だね。そして、時刻 [[t]] までに進んだ角度は [[θ=ωt]] だったね。'],['owl','そうだ。その円運動を横から見た高さが単振動になる。振幅を [[A]] とすれば [[y(0,t)=A sin θ]]、[[θ=ωt]] を入れれば [[y(0,t)=A sin ωt]] だ。ここまでは原点の運動の復習だな。']];
 const phaseTurns=[['ryota','位相って、角度のことだっけ？'],['owl','ここでは「振動の1サイクルのどの位置にいるか」を角度で表したものだと思えばよい。同じ変位でも、上向きに動いている途中と下向きに動いている途中がある。位相まで分かれば、振動の現在地と進む向きまで区別できる。'],['ryota','でも同じ変位なら、同じ位相ってことでいいんじゃないの？'],['owl','そうとは限らない。同じ変位になるのは、その瞬間だけかもしれない。一方はこれから上がり、もう一方は下がるなら、その後の変位は違ってくる。下の図で比べてみよう。']];
 const phaseRelationTurns=[['owl','位相がちょうど [[2π]]、つまり360°の整数倍だけずれた二つの媒質は、いつ見ても同じ変位をとり、動く向きも同じになる。これを「同位相」という。'],['ryota','じゃあ、半周ぶんの [[π]] だけずれている場合は？'],['owl','それを「逆位相」という。一方が上向きに最大なら、もう一方は下向きに最大になる。波を考えるうえで、同位相と逆位相は重要な関係だ。']];
 const cycleIntroTurns=[['owl','原点の単振動は [[y(0,t)=A sin ωt]] と表せたな。ただ、高校物理の波では、角振動数 [[ω]] のままよりも周期 [[T]] を使って表すことが多い。'],['ryota','[[ω]] と [[T]] は、どうつながるんだっけ？'],['owl','1周期 [[T]] の間に位相が [[2π]] 進むから、[[ω=2π/T]] だ。これを原点の式へ代入して、時刻と周期だけの式にしよう。']];
 const cycleTurns=[['ryota','急に数式が難しくなったな。'],['owl','[[t/T]] の意味が分かれば難しくない。経過時間 [[t]] を1周期 [[T]] で割れば、振動が何サイクル進んだかが分かる。'],['ryota','時刻が [[t=\\frac{1}{4}T]] なら、4分の1サイクル進んだということか。角度でいえば [[360°×\\frac{1}{4}=90°]] だね。'],['owl','その通り。ラジアンなら [[2π×\\frac{1}{4}=π/2]] だ。サイクル数に1周の角度を掛ければ、その時刻の位相になる。式は「サイクル数を角度へ変換した」だけなんだ。']];
 const delayTurns=[['owl','今まで考えていたのは、原点 [[x=0]] にある波源の単振動だ。原点の運動が分かれば、残るのは離れた位置 [[x]] の媒質がどう動くか調べるだけだ。'],['ryota','「調べるだけ」って、それが難しいでしょ。どうすればいいの？'],['owl','波とは、原点の振動が隣へ隣へと伝わっていく現象だ。距離 [[x]] の位置には、原点の振動が少し遅れて届く。'],['ryota','遅れて届くから、どうなるの？'],['owl','その位置の現在の運動は、数秒前の原点の運動とまったく同じになる。違いは、伝わるまでの時間だけだ。'],['ryota','どういう意味？'],['owl','声で考えてみよう。離れた人の声は、出した瞬間ではなく、音がこちらまで進んできた後に聞こえるだろ。']];
 const delayAfterTurns=[
  ['ryota',"つまり、位置 [[x]] で今聞こえた声は、原点で [[t']] 秒前に出された声なんだ。[[y(x,t)=y(0,t-t')]] の意味が分かった。"],
  ['owl',"そういうことだ。それでは、波が届くまでの時間 [[t']] を求めてみよう。"],
  ['ryota','難しそう……。'],
  ['owl',"いや、とても簡単だ。波は速さ [[v]] で等速に進む。時間は「距離÷速さ」だから、距離 [[x]] を進む時間は [[t'=x/v]] となる。"],
  ['ryota','それを最初の式へ入れれば、[[y(x,t)=y(0,t-\\frac{x}{v})]] になるんだね。']
 ];
 const distancePhaseTurns=[
  ['owl','ここまでは、位置 [[x]] の運動を原点より [[x/v]] 秒前の運動として表した。次は同じ遅れを、[[t/T]] と [[x/λ]] を使う形で見直そう。数式の形が変わると、そこから読み取れる意味も変わる。この式について理解を深めるぞ。'],
  ['ryota','[[t-x/v]] を使った時間の遅れとは、別の話になるの？'],
  ['owl','物理的な意味は同じだ。[[t/T]] は原点が何サイクル進んだか、[[x/λ]] は位置 [[x]] までに波長が何個入るかを表す。どちらもサイクル数だから、[[2π]] を掛ければ位相として比べられる。'],
  ['owl','遠い位置ほど波が届くのが遅く、その媒質は振動を始める時刻も遅い。つまり原点よりスタートが遅れた分だけ、現在の位相も遅れている。だから原点の位相から、距離による位相の遅れを引くんだ。']
 ];
 const finishTurns=[['ryota','最後の [[x/λ]] も、[[t/T]] と似ているね。'],['owl','よく見たな。[[x/λ]] は、原点から[[x]] までに何波長分ずれているか、つまり空間方向の位相のずれを表しているわけだ。その分だけ位置 [[x]] の振動は原点より遅れている。'],['ryota','なるほど。つまり、２つの時計があって、１つ目は時間による回転を表していて、これは２つの時計とも同じ速さで回転している。そして２つ目は距離によるズレを表していて、２つの時計がどれだけズレているかを表しているって感じだね。'],['owl','素晴らしい理解だ。波は位相こそが全てだ。それがわかれば何も怖くはない。']];
 return <section className="sine-wave-lesson">
  <header className="sine-intro"><span>SINE WAVE EQUATION</span><h2>単振動を、少しずつ遅らせて並べる。</h2><p>時間のサイクル数と空間のサイクル数から、進む正弦波をつくる。</p></header>
  <section className="sine-step">
   <StepHeader number="1" kicker="SHM REVIEW" title="まず、単振動を復習しよう">原点の運動 <MathFormula expression="y(0,t)=A sin ωt"/> が生まれるところを思い出す。</StepHeader>
   <WaveFunctionNotation/>
   <Dialogue turns={intro}/>
   <HarmonicMotionLab/>
  </section>
  <section className="sine-step alternate">
   <StepHeader number="2" kicker="WHAT IS PHASE?" title="位相とは、振動の一周のどこにいるか">変位だけでは分からない、振動の現在地と進む向きを区別する。</StepHeader>
   <Dialogue turns={phaseTurns}/>
   <PhaseRelationshipFigure/>
   <Dialogue turns={phaseRelationTurns}/>
  </section>
  <section className="sine-step">
   <StepHeader number="3" kicker="TIME → PHASE" title="周期 T で、時間を位相へ変換する">時間を周期で割ってサイクル数を求め、1周の角度を掛ける。</StepHeader>
   <Dialogue turns={cycleIntroTurns}/>
   <div className="phase-equation"><span><MathFormula expression="ω=2π/T"/></span><b>を <MathFormula expression="y(0,t)=A sin ωt"/> へ代入</b><MathFormula expression="y(0,t)=A\sin\left(2\pi\frac{t}{T}\right)" display/></div>
   <Dialogue turns={cycleTurns}/>
   <TimePhaseGraph/>
  </section>
  <section className="sine-step alternate">
   <StepHeader number="4" kicker="PROPAGATION DELAY" title="遠い場所ほど、振動は遅れて届く">位置 <MathFormula expression="x"/> の運動を、原点の運動との時間差で表す。</StepHeader>
   <Dialogue turns={delayTurns}/>
   <DelayVisual/>
   <Dialogue turns={delayAfterTurns}/>
   <DelayEquationSummary resolved/>
  </section>
  <section className="sine-step">
   <StepHeader number="5" kicker="BUILD THE EQUATION" title="時間の遅れを、位相の遅れへ変換する"><MathFormula expression="t-x/v"/> の形から、<MathFormula expression="t/T-x/λ"/> の意味を読み取る。</StepHeader>
   <EquationRoute/>
   <Dialogue turns={distancePhaseTurns}/>
   <PhaseDistanceLab/>
   <CyclePair/>
   <Dialogue turns={finishTurns}/>
  </section>
  <div className="sine-takeaway"><small>正の x 方向へ進む正弦波</small><MathFormula expression="y(x,t)=A\sin\left[2\pi\left(\frac{t}{T}-\frac{x}{λ}\right)\right]" display/><p><MathFormula expression="t/T"/> は時間による回転、<MathFormula expression="x/λ"/> は距離による遅れを表す。</p></div>
 </section>;
}
