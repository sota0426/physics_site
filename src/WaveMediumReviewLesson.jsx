import React,{useEffect,useRef,useState} from 'react';
import {MoveHorizontal,MoveVertical,Pause,Play,RotateCcw} from 'lucide-react';
import MathFormula from './MathFormula';
import SotaCharacter from './SotaCharacter';
import './wave-medium-review.css';

function RichText({children}){
 const parts=String(children).split(/(\[\[[^\]]+\]\])/g);
 return parts.map((part,index)=>part.startsWith('[[')&&part.endsWith(']]')?<MathFormula key={index} expression={part.slice(2,-2)}/>:part);
}

function Dialogue({turns}){
 return <div className="concept-dialogue-list wave-review-dialogue">{turns.map(([speaker,text],index)=><div className={`concept-dialogue-turn ${speaker} ${speaker==='owl'?'strong':''}`} key={index}>{speaker==='owl'?<img src="/assets/vector-owl.png" alt="案内役のフクロウ"/>:<SotaCharacter/>}<div><p><RichText>{text}</RichText></p></div></div>)}</div>;
}

function StepHeader({number,kicker,title,children}){
 return <header className="wave-review-step-header"><b>{number}</b><div><span>{kicker}</span><h3>{title}</h3><p>{children}</p></div></header>;
}

function WaveCanvas({mode,running,speed,resetKey}){
 const canvasRef=useRef(null),timeRef=useRef(0);
 useEffect(()=>{timeRef.current=0},[resetKey]);
 useEffect(()=>{
  const canvas=canvasRef.current;
  if(!canvas)return undefined;
  const context=canvas.getContext('2d');
  let frame,last=performance.now(),width=0,height=0;
  const resize=()=>{
   const box=canvas.getBoundingClientRect(),ratio=Math.min(window.devicePixelRatio||1,2);
   width=Math.max(280,box.width);height=Math.max(190,box.height);
   canvas.width=Math.round(width*ratio);canvas.height=Math.round(height*ratio);
   context.setTransform(ratio,0,0,ratio,0,0);
   draw();
  };
  const roundedRect=(x,y,w,h,r,fill,stroke)=>{context.beginPath();context.roundRect(x,y,w,h,r);if(fill){context.fillStyle=fill;context.fill()}if(stroke){context.strokeStyle=stroke;context.stroke()}};
  const draw=()=>{
   const t=timeRef.current,pad=34,usable=width-pad*2,mid=height*.55;
   context.clearRect(0,0,width,height);
   const background=context.createLinearGradient(0,0,width,height);background.addColorStop(0,'#fafdff');background.addColorStop(1,'#edf7fa');context.fillStyle=background;context.fillRect(0,0,width,height);
   context.strokeStyle='#bed5df';context.lineWidth=1;context.setLineDash([5,6]);context.beginPath();context.moveTo(pad,mid);context.lineTo(width-pad,mid);context.stroke();context.setLineDash([]);
   const count=Math.max(20,Math.floor(usable/20)),spacing=usable/(count-1),wavelength=Math.max(150,usable*.36),k=Math.PI*2/wavelength,omega=2.25;
   if(mode==='transverse'){
    const amplitude=Math.min(54,height*.25),points=[];
    for(let index=0;index<count;index++){const x=pad+index*spacing,y=mid-amplitude*Math.sin(k*(x-pad)-omega*t);points.push([x,y])}
    context.beginPath();points.forEach(([x,y],index)=>index?context.lineTo(x,y):context.moveTo(x,y));context.strokeStyle='#4a91aa';context.lineWidth=3;context.stroke();
    points.forEach(([x,y],index)=>{const highlighted=Math.abs(index-(count-1)/2)<.6;context.beginPath();context.arc(x,y,highlighted?7:4.5,0,Math.PI*2);context.fillStyle=highlighted?'#df8a36':'#367e99';context.fill();if(highlighted){context.strokeStyle='#fff';context.lineWidth=2;context.stroke();context.strokeStyle='#df8a3688';context.setLineDash([4,4]);context.beginPath();context.moveTo(x,mid-amplitude-18);context.lineTo(x,mid+amplitude+18);context.stroke();context.setLineDash([])}});
    const markerX=pad+(((omega*t+Math.PI/2)/k)%usable),markerY=mid-amplitude*Math.sin(k*(markerX-pad)-omega*t);context.beginPath();context.arc(markerX,markerY,11,0,Math.PI*2);context.strokeStyle='#f0b34c88';context.lineWidth=4;context.stroke();
    roundedRect(14,14,154,29,14,'#ffffffdd','#cfe0e7');context.fillStyle='#315f72';context.font='700 12px "Noto Sans JP"';context.fillText('波形・エネルギー →',28,33);
   }else{
    const amplitude=Math.min(15,spacing*.75),rows=[mid-25,mid,mid+25];
    for(let n=-1;n<8;n++){const center=pad+((omega*t+Math.PI+Math.PI*2*n)/k);if(center>pad-55&&center<width-pad+55){const glow=context.createLinearGradient(center-42,0,center+42,0);glow.addColorStop(0,'#72abc900');glow.addColorStop(.5,'#72abc943');glow.addColorStop(1,'#72abc900');context.fillStyle=glow;context.fillRect(center-42,35,84,height-65)}}
    rows.forEach((y,row)=>{for(let index=0;index<count;index++){const baseX=pad+index*spacing,x=baseX+amplitude*Math.sin(k*(baseX-pad)-omega*t),highlighted=row===1&&Math.abs(index-(count-1)/2)<.6;context.beginPath();context.arc(x,y,highlighted?7:4.7,0,Math.PI*2);context.fillStyle=highlighted?'#df8a36':row===1?'#367e99':'#72a9bc';context.fill();if(highlighted){context.strokeStyle='#fff';context.lineWidth=2;context.stroke();context.strokeStyle='#df8a3688';context.setLineDash([4,4]);context.beginPath();context.moveTo(baseX-34,y);context.lineTo(baseX+34,y);context.stroke();context.setLineDash([])}}});
    roundedRect(14,14,154,29,14,'#ffffffdd','#cfe0e7');context.fillStyle='#315f72';context.font='700 12px "Noto Sans JP"';context.fillText('密な部分が進む →',28,33);
   }
  };
  const tick=now=>{const delta=Math.min((now-last)/1000,.04);last=now;if(running)timeRef.current+=delta*speed;draw();if(running)frame=requestAnimationFrame(tick)};
  const observer=new ResizeObserver(resize);observer.observe(canvas);resize();
  if(running)frame=requestAnimationFrame(tick);
  return ()=>{observer.disconnect();cancelAnimationFrame(frame)};
 },[mode,running,speed,resetKey]);
 return <canvas ref={canvasRef} className="wave-motion-canvas" role="img" aria-label={mode==='transverse'?'右へ進む横波と、上下に振動する媒質の粒子':'右へ進む縦波と、左右に振動する媒質の粒子'}>波の動きを表すアニメーション</canvas>;
}

function LongitudinalWaveMapCanvas({running,speed,resetKey}){
 const canvasRef=useRef(null),timeRef=useRef(0);
 useEffect(()=>{timeRef.current=0},[resetKey]);
 useEffect(()=>{
  const canvas=canvasRef.current;
  if(!canvas)return undefined;
  const context=canvas.getContext('2d');
  let frame,last=performance.now(),width=0,height=0;
  const draw=()=>{
   const t=timeRef.current,pad=50,usable=width-pad*2,particleY=82,graphY=230;
   const count=Math.max(23,Math.floor(usable/25)),spacing=usable/(count-1),wavelength=Math.max(175,usable*.42),k=Math.PI*2/wavelength,omega=2.25,particleAmplitude=Math.min(17,spacing*.72),graphAmplitude=48;
   context.clearRect(0,0,width,height);
   const background=context.createLinearGradient(0,0,width,height);background.addColorStop(0,'#fbfdfe');background.addColorStop(1,'#eef6f9');context.fillStyle=background;context.fillRect(0,0,width,height);

   context.fillStyle='#315f72';context.font='700 12px "Noto Sans JP"';context.fillText('実際の縦波：粒子は左右に振動',pad,27);context.fillText('変位グラフ：左右の変位を、上下の高さに置き換える',pad,164);
   context.strokeStyle='#bfd3dc';context.lineWidth=1;context.setLineDash([5,5]);context.beginPath();context.moveTo(pad,particleY);context.lineTo(width-pad,particleY);context.moveTo(pad,graphY);context.lineTo(width-pad,graphY);context.stroke();context.setLineDash([]);

   for(let n=-1;n<8;n++){
    const center=pad+((omega*t+Math.PI+Math.PI*2*n)/k);
    if(center>pad-50&&center<width-pad+50){const glow=context.createLinearGradient(center-42,0,center+42,0);glow.addColorStop(0,'#78afc500');glow.addColorStop(.5,'#78afc542');glow.addColorStop(1,'#78afc500');context.fillStyle=glow;context.fillRect(center-42,43,84,78)}
   }

   context.beginPath();
   for(let step=0;step<=260;step++){
    const baseX=pad+usable*step/260,phase=k*(baseX-pad)-omega*t,y=graphY-graphAmplitude*Math.sin(phase);
    if(step===0)context.moveTo(baseX,y);else context.lineTo(baseX,y);
   }
   context.strokeStyle='#4a91aa';context.lineWidth=3;context.stroke();

   const sampleEvery=Math.max(3,Math.floor((count-1)/6)),focusIndex=Math.round((count-1)/2),focusBaseX=pad+focusIndex*spacing;
   context.strokeStyle='#df8a3688';context.lineWidth=1.5;context.setLineDash([4,4]);context.beginPath();context.moveTo(focusBaseX,43);context.lineTo(focusBaseX,128);context.stroke();context.setLineDash([]);context.fillStyle='#b86e2b';context.font='800 9px "Noto Sans JP"';context.textAlign='center';context.fillText('基準位置',focusBaseX,137);context.textAlign='start';
   for(let index=0;index<count;index++){
    const baseX=pad+index*spacing,phase=k*(baseX-pad)-omega*t,displacement=Math.sin(phase),actualX=baseX+particleAmplitude*displacement,graphPointY=graphY-graphAmplitude*displacement,highlighted=index===focusIndex,linked=index%sampleEvery===0||highlighted;
    if(linked){context.strokeStyle=highlighted?'#df8a3699':'#8fb5c466';context.lineWidth=1;context.setLineDash([4,5]);context.beginPath();context.moveTo(actualX,particleY+8);context.lineTo(baseX,graphPointY-7);context.stroke();context.setLineDash([]);context.beginPath();context.arc(baseX,graphPointY,highlighted?6.5:4,0,Math.PI*2);context.fillStyle=highlighted?'#df8a36':'#4a91aa';context.fill()}
    context.beginPath();context.arc(actualX,particleY,highlighted?7.5:5,0,Math.PI*2);context.fillStyle=highlighted?'#df8a36':'#367e99';context.fill();if(highlighted){context.strokeStyle='#fff';context.lineWidth=2;context.stroke()}
    if(highlighted){const positive=actualX>=baseX,arrowEnd=actualX,arrowStart=baseX;context.strokeStyle='#c87428';context.fillStyle='#c87428';context.lineWidth=2;context.beginPath();context.moveTo(arrowStart,particleY-18);context.lineTo(arrowEnd,particleY-18);context.stroke();if(Math.abs(arrowEnd-arrowStart)>3){context.beginPath();context.moveTo(arrowEnd,particleY-18);context.lineTo(arrowEnd+(positive?-5:5),particleY-22);context.lineTo(arrowEnd+(positive?-5:5),particleY-14);context.closePath();context.fill()}context.font='900 10px "Noto Sans JP"';context.textAlign='center';context.fillText(positive?'前方へ ＋':'後方へ −',(arrowStart+arrowEnd)/2,particleY-27);context.textAlign='start'}
   }

   context.fillStyle='#6b8792';context.font='700 10px "Noto Sans JP"';context.fillText('右へずれた粒子',pad,184);context.fillText('左へずれた粒子',pad,292);context.fillStyle='#d27c2d';context.fillText('＋',pad-21,199);context.fillText('−',pad-20,270);
   context.fillStyle='#39768d';context.font='800 11px "Noto Sans JP"';context.fillText('波の進行 →',Math.max(pad,width-145),27);
  };
  const resize=()=>{const box=canvas.getBoundingClientRect(),ratio=Math.min(window.devicePixelRatio||1,2);width=Math.max(300,box.width);height=Math.max(315,box.height);canvas.width=Math.round(width*ratio);canvas.height=Math.round(height*ratio);context.setTransform(ratio,0,0,ratio,0,0);draw()};
  const tick=now=>{const delta=Math.min((now-last)/1000,.04);last=now;if(running)timeRef.current+=delta*speed;draw();if(running)frame=requestAnimationFrame(tick)};
  const observer=new ResizeObserver(resize);observer.observe(canvas);resize();if(running)frame=requestAnimationFrame(tick);
  return ()=>{observer.disconnect();cancelAnimationFrame(frame)};
 },[running,speed,resetKey]);
 return <canvas ref={canvasRef} className="longitudinal-map-canvas" role="img" aria-label="縦波の粒子の左右運動と、それを上下の変位として表したグラフの対応">縦波と変位グラフを対応させるアニメーション</canvas>;
}

export function LongitudinalTranslationLab(){
 const reduced=typeof window!=='undefined'&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
 const [running,setRunning]=useState(!reduced),[speed,setSpeed]=useState(1),[resetKey,setResetKey]=useState(0);
 return <section className="longitudinal-link-panel">
  <div className="longitudinal-link-heading"><div><span>縦波を「波形」に翻訳する</span><b>粒子とグラフ上の点は、点線で一対一に対応</b></div><div className="wave-lab-controls"><button type="button" onClick={()=>setRunning(value=>!value)}>{running?<Pause size={16}/>:<Play size={16}/>} {running?'一時停止':'再生'}</button><button type="button" onClick={()=>setResetKey(value=>value+1)}><RotateCcw size={15}/>最初から</button><label>速さ<input type="range" min="0.35" max="1.8" step="0.05" value={speed} onChange={event=>setSpeed(Number(event.target.value))}/></label></div></div>
  <LongitudinalWaveMapCanvas running={running} speed={speed} resetKey={resetKey}/>
  <div className="longitudinal-link-key"><span><i className="right"/>グラフの上側＝前方への変位（＋）</span><span><i className="left"/>グラフの下側＝後方への変位（−）</span><span><i className="dense"/>右下がり＝密 ／ 右上がり＝疎</span></div>
 </section>;
}

function WaveLab(){
 const reduced=typeof window!=='undefined'&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
 const [running,setRunning]=useState(!reduced),[speed,setSpeed]=useState(1),[resetKey,setResetKey]=useState(0);
 return <section className="wave-lab" aria-label="横波と縦波のアニメーション">
  <header><div><span>LIVE WAVE LAB</span><h4>粒子を一つ決めて、目で追ってみよう。</h4><p>オレンジ色の粒子は遠くへ運ばれず、元の位置の近くを往復します。</p></div><div className="wave-lab-controls"><button type="button" onClick={()=>setRunning(value=>!value)}>{running?<Pause size={16}/>:<Play size={16}/>} {running?'一時停止':'再生'}</button><button type="button" onClick={()=>setResetKey(value=>value+1)}><RotateCcw size={15}/>最初から</button><label>速さ<input type="range" min="0.35" max="1.8" step="0.05" value={speed} onChange={event=>setSpeed(Number(event.target.value))}/></label></div></header>
  <div className="wave-lab-grid">
   <article><div className="wave-kind-heading"><MoveVertical size={21}/><span><b>横波</b><small>媒質は上下、波は右へ</small></span></div><WaveCanvas mode="transverse" running={running} speed={speed} resetKey={resetKey}/><footer><span>媒質の振動</span><b>↕</b><span>波の進行</span><b>→</b></footer></article>
   <article><div className="wave-kind-heading"><MoveHorizontal size={21}/><span><b>縦波</b><small>媒質も波も左右方向</small></span></div><WaveCanvas mode="longitudinal" running={running} speed={speed} resetKey={resetKey}/><footer><span>媒質の振動</span><b>↔</b><span>波の進行</span><b>→</b></footer></article>
  </div>
  <p className="wave-lab-note"><strong>止めても分かる。</strong> 波形や「密な部分」の位置は移っても、オレンジ色の粒子そのものが右端まで移動したわけではありません。</p>
 </section>;
}

function WaveQuantities(){
 const quantities=[['振幅','A','振動の中心から最大変位まで'],['波長','λ','同じ位相の点から次の同位相点まで'],['周期','T','媒質が1回振動する時間'],['振動数','f','1秒間の振動回数'],['波の速さ','v','波形が媒質中を進む速さ']];
 return <section className="wave-quantity-board"><div className="wave-quantity-grid">{quantities.map(([name,symbol,note])=><article key={name}><small>{name}</small><MathFormula expression={symbol} display/><p>{note}</p></article>)}</div><div className="wave-formula-route"><span><MathFormula expression="f=1/T" display/><small>周期が短いほど振動数は大きい</small></span><b>そして</b><span><MathFormula expression="v=fλ" display/><small>1周期で1波長だけ進む</small></span></div></section>;
}

function WaveSpeedDerivation(){
 const points=Array.from({length:181},(_,index)=>{const x=65+570*index/180,y=92-35*Math.sin(Math.PI*6*index/180);return `${index?'L':'M'}${x.toFixed(1)},${y.toFixed(1)}`}).join(' ');
 return <figure className="wave-speed-derivation">
  <figcaption><span>1秒間を切り取って考える</span><strong>例：振動数が3 Hzなら、1秒間に波が3個できる</strong></figcaption>
  <svg viewBox="0 0 700 205" role="img" aria-label="1秒間に3個の波が生まれ、それぞれの長さλを足すと進んだ距離が3λになる図">
   <defs><marker id="wave-distance-arrow" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 0 L 10 5 L 0 10 z"/></marker></defs>
   <line className="wave-speed-axis" x1="48" y1="92" x2="654" y2="92"/>
   <path className="wave-speed-path" d={points}/>
   {[0,1,2].map(index=><g key={index}><line className="wavelength-bracket" x1={65+190*index} y1="142" x2={255+190*index} y2="142" markerStart="url(#wave-distance-arrow)" markerEnd="url(#wave-distance-arrow)"/><text x={160+190*index} y="133">λ</text></g>)}
   <line className="total-distance-bracket" x1="65" y1="181" x2="635" y2="181" markerStart="url(#wave-distance-arrow)" markerEnd="url(#wave-distance-arrow)"/>
   <text className="total-distance-label" x="350" y="173">1秒間に進む距離 = 3λ</text>
  </svg>
  <div className="wave-speed-logic"><article><small>1秒間にできる波の数</small><MathFormula expression="f" display/><p>振動数</p></article><b>×</b><article><small>波1個分の長さ</small><MathFormula expression="λ" display/><p>波長</p></article><b>＝</b><article className="result"><small>1秒間に進む距離</small><MathFormula expression="fλ" display/><p>つまり波の速さ</p></article></div>
  <div className="wave-speed-result"><span>速さ ＝ 1秒間に進む距離</span><MathFormula expression="v=fλ" display/></div>
 </figure>;
}

function WaveGraphCanvas({step,position}){
 const canvasRef=useRef(null);
 useEffect(()=>{
  const canvas=canvasRef.current;if(!canvas)return undefined;
  const context=canvas.getContext('2d');let width=0,height=0;
  const timeInPeriods=step/8,positionLabel=position===0?'0':position===.25?'λ/4':'λ/2';
  const timeLabel=step===0?'0':step===8?'T':step===16?'2T':step<8?`${step}T/8`:`${step}T/8`;
  const drawPanel=(panel,title,axisLabel,type)=>{
   const {x,y,w,h}=panel,left=x+44,right=x+w-20,top=y+48,bottom=y+h-42,mid=(top+bottom)/2,amplitude=(bottom-top)*.31,plotWidth=right-left;
   context.fillStyle='#fff';context.strokeStyle='#cbdfe7';context.lineWidth=1.2;context.beginPath();context.roundRect(x,y,w,h,18);context.fill();context.stroke();
   context.fillStyle='#315f72';context.font='800 13px "Noto Sans JP"';context.fillText(title,x+18,y+25);context.fillStyle='#b66c29';context.font='800 11px "Noto Sans JP"';context.textAlign='right';context.fillText(type==='space'?`t = ${timeLabel}`:`x = ${positionLabel}`,x+w-18,y+25);context.textAlign='start';
   context.fillStyle='#76909a';context.font='700 9px "Noto Sans JP"';context.fillText(axisLabel,x+w-76,bottom+26);context.strokeStyle='#8ca8b3';context.lineWidth=1.3;context.beginPath();context.moveTo(left,top);context.lineTo(left,bottom);context.lineTo(right,bottom);context.stroke();context.fillStyle='#527786';context.font='italic 700 13px serif';context.fillText('y',left-18,top+4);
   context.strokeStyle='#d9e6eb';context.setLineDash([4,5]);context.beginPath();context.moveTo(left,mid);context.lineTo(right,mid);context.stroke();context.setLineDash([]);
   if(type==='space'){
    const minimum=-.25,span=2,count=33;
    for(let index=0;index<count;index++){
     const xInWavelengths=minimum+span*index/(count-1),px=left+plotWidth*index/(count-1),py=mid-amplitude*Math.sin(Math.PI*2*(xInWavelengths-timeInPeriods)),selected=Math.abs(xInWavelengths-position)<.001;
     context.beginPath();context.arc(px,py,selected?7:4.7,0,Math.PI*2);context.fillStyle=selected?'#df8a36':'#4a91aa';context.fill();if(selected){context.strokeStyle='#fff';context.lineWidth=2;context.stroke();context.strokeStyle='#df8a3688';context.setLineDash([4,4]);context.beginPath();context.moveTo(px,top);context.lineTo(px,bottom);context.stroke();context.setLineDash([])}
    }
    context.fillStyle='#3f7d95';context.font='700 9px "Noto Sans JP"';context.fillText('同じ時刻に並ぶ、媒質粒子の瞬間写真',x+18,y+h-14);
   }else{
    context.beginPath();for(let sample=0;sample<=240;sample++){const time=2*sample/240,px=left+plotWidth*sample/240,py=mid-amplitude*Math.sin(Math.PI*2*(position-time));if(sample===0)context.moveTo(px,py);else context.lineTo(px,py)}context.strokeStyle='#4a91aa';context.lineWidth=2.5;context.stroke();
    for(let sampleStep=0;sampleStep<=16;sampleStep++){const time=sampleStep/8,px=left+plotWidth*sampleStep/16,py=mid-amplitude*Math.sin(Math.PI*2*(position-time));context.beginPath();context.arc(px,py,sampleStep===step?7:3.2,0,Math.PI*2);context.fillStyle=sampleStep===step?'#df8a36':'#8bb5c5';context.fill()}
    const markerX=left+plotWidth*step/16,markerY=mid-amplitude*Math.sin(Math.PI*2*(position-timeInPeriods));context.strokeStyle='#df8a3688';context.setLineDash([4,4]);context.beginPath();context.moveTo(markerX,top);context.lineTo(markerX,bottom);context.stroke();context.setLineDash([]);context.beginPath();context.arc(markerX,markerY,7,0,Math.PI*2);context.fillStyle='#df8a36';context.fill();context.strokeStyle='#fff';context.lineWidth=2;context.stroke();context.fillStyle='#3f7d95';context.font='700 9px "Noto Sans JP"';context.fillText('選んだ一地点の、時間に沿った振動記録',x+18,y+h-14);
   }
  };
  const draw=()=>{const stacked=width<680,gap=18,pad=12;context.clearRect(0,0,width,height);context.fillStyle='#eef6f9';context.fillRect(0,0,width,height);if(stacked){const panelHeight=(height-gap-pad*2)/2;drawPanel({x:pad,y:pad,w:width-pad*2,h:panelHeight},'y-x グラフ','位置 x','space');drawPanel({x:pad,y:pad+panelHeight+gap,w:width-pad*2,h:panelHeight},'y-t グラフ','時刻 t','time')}else{const panelWidth=(width-gap-pad*2)/2;drawPanel({x:pad,y:pad,w:panelWidth,h:height-pad*2},'y-x グラフ','位置 x','space');drawPanel({x:pad+panelWidth+gap,y:pad,w:panelWidth,h:height-pad*2},'y-t グラフ','時刻 t','time')}};
  const resize=()=>{const box=canvas.getBoundingClientRect(),ratio=Math.min(window.devicePixelRatio||1,2);width=Math.max(300,box.width);height=Math.max(width<680?530:320,box.height);canvas.width=Math.round(width*ratio);canvas.height=Math.round(height*ratio);context.setTransform(ratio,0,0,ratio,0,0);draw()};const observer=new ResizeObserver(resize);observer.observe(canvas);resize();return()=>observer.disconnect();
 },[step,position]);
 return <canvas ref={canvasRef} className="wave-graph-canvas" role="img" aria-label="同じ波を表すy-xグラフとy-tグラフの比較アニメーション">y-xグラフとy-tグラフ</canvas>;
}

function WaveGraphLab(){
 const reduced=typeof window!=='undefined'&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
 const [running,setRunning]=useState(!reduced),[speed,setSpeed]=useState(1),[step,setStep]=useState(0),[position,setPosition]=useState(0);
 useEffect(()=>{if(!running)return undefined;const timer=window.setInterval(()=>setStep(value=>value>=16?0:value+1),650/speed);return()=>window.clearInterval(timer)},[running,speed]);
 const choices=[[0,'x=0'],[.25,'x=λ/4'],[.5,'x=λ/2']];
 return <section className="wave-graph-lab"><header><div><span>SAME WAVE, TWO GRAPHS</span><b>オレンジ色の点は、選んだ位置にある同じ媒質粒子を表す</b></div><div className="wave-lab-controls"><button type="button" onClick={()=>setRunning(value=>!value)}>{running?<Pause size={16}/>:<Play size={16}/>} {running?'一時停止':'再生'}</button><button type="button" onClick={()=>{setRunning(false);setStep(0)}}><RotateCcw size={15}/>最初から</button><label>速さ<input type="range" min="0.5" max="2" step="0.1" value={speed} onChange={event=>setSpeed(Number(event.target.value))}/></label></div></header><div className="wave-graph-toolbar"><fieldset><legend>追いかける粒子の位置</legend>{choices.map(([value,label])=><label key={label} className={position===value?'selected':''}><input type="radio" name="wave-position" value={value} checked={position===value} onChange={()=>setPosition(value)}/><MathFormula expression={label}/></label>)}</fieldset><div className="wave-frame-controls"><span><b>{step}</b> / 16コマ</span><button type="button" onClick={()=>{setRunning(false);setStep(value=>Math.max(0,value-1))}}>−1コマ</button><button type="button" onClick={()=>{setRunning(false);setStep(value=>Math.min(16,value+1))}}>＋1コマ</button></div></div><WaveGraphCanvas step={step} position={position}/><footer><span><b>y-x</b> 時刻を止め、媒質粒子を場所ごとに並べる</span><span><b>y-t</b> 場所を決め、その粒子を時間に沿って追う</span></footer></section>;
}

export default function WaveMediumReviewLesson(){
 const introTurns=[
  ['owl','ここからは波動だ。まず、物理基礎で学んだ「波と媒質の運動」を、動きを見ながら思い出しておこう。'],
  ['ryota','波なら分かるよ。水面の盛り上がった形が、そのまま前へ走っていくんでしょ。'],
  ['owl','形が進むのは正しい。だが、水そのものが波と一緒に岸まで走ってくるわけではない。進むものと、その場で振動するものを分けて考えるのが波動の第一歩だ。']
 ];
 const mediumTurns=[
  ['ryota','じゃあ、波が進むのに、水やひもの粒は進んでいないの？'],
  ['owl','粒は元の位置の近くで往復する。その振動が隣へ、さらに隣へと遅れて伝わり、波形とエネルギーが進んでいく。スタジアムのウェーブで、人は席を移動せず、立つ動きだけが一周するのと似ている。'],
  ['ryota','人が媒質で、立ったり座ったりするのが振動。移動して見えるウェーブが波ということか。'],
  ['owl','そうだ。アニメーションを止めたり動かしたりして、オレンジ色の粒だけを追ってみろ。波と粒子の動きが別だと分かる。']
 ];
 const kindsTurns=[
  ['ryota','横波は上下に揺れているから分かるけど、縦波は波っぽい形が見えないね。'],
  ['owl','縦波では、粒子が進行方向と平行に振動する。その結果、「密な部分」と「疎な部分」が順番に進む。音波は空気の圧縮と膨張が伝わる縦波だ。'],
  ['ryota','横波も縦波も、粒がずっと前へ進むのではなく、振動の仕方が隣へ伝わる点は同じなんだ。'],
  ['owl','その理解でよい。違うのは、媒質の振動方向と波の進行方向の関係だ。垂直なら横波、平行なら縦波になる。']
 ];
 const longitudinalTurns=[
  ['ryota','でも縦波も、教科書では普通の波みたいな曲線で描かれているよね。あれを見ると横波に見えるけど。'],
  ['owl','あの曲線は媒質の実際の形ではない。粒子が右へずれた量をグラフの上側、左へずれた量を下側に描き直した「変位グラフ」だ。上のアニメーションでは、同じ粒子とグラフ上の点を点線で結んである。'],
  ['ryota','縦方向に動いているように見えるのは、左右のずれをグラフの高さへ翻訳したからなんだ。'],
  ['owl','そうだ。さらに、曲線の右下がりの部分では、左側の粒子は右へ、右側の粒子は左へ寄るので「密」になる。右上がりでは互いに離れて「疎」になる。山そのものが密な場所とは限らない点に注意しろ。']
 ];
 const quantityTurns=[
  ['owl','最後に、波を数で表す五つの量を復習しよう。特に波長と周期を混同するな。波長は空間の長さ、周期は時間だ。'],
  ['ryota','波長 [[λ]] は山から次の山まで。周期 [[T]] は、その場の粒が一往復する時間だね。'],
  ['owl','そうだ。振動数 [[f]] は、1秒間に媒質が振動する回数だから [[f=1/T]] と表せる。'],
  ['ryota','ところで、波の速さが [[v=fλ]] になるのは、なんでだったっけ？　まあ公式を覚えればいいんだけど。'],
  ['owl','アホか、全ては定義だ。それぞれの定義が分かれば難しくない。速さとは「1秒あたりに進む距離」、振動数 [[f]] とは「1秒間に振動する回数＝1秒間に波が生じる数」だ。'],
  ['ryota','そして、波1個分の長さが波長 [[λ]] なんだね。'],
  ['owl','そうだ。ならば「1秒間に波が進む距離 [[v]]」 は、「1秒間にできる波の数 [[f]]」に「波1個の長さ [[λ]]」を掛ければよい。だから [[v=fλ]] になる。'],
  ['ryota','1秒間に波が3個できて、1個が [[λ]] なら、進む距離は [[3λ]]。それを文字で書いたのが [[fλ]] ということか。'],
  ['owl','その通り。ただし [[v]] は媒質粒子そのものの速さではなく、波形が伝わる速さだ。最後に、同じ波を表す二つのグラフを見分けておこう。']
 ];
 const graphTurns=[
  ['owl','[[y-x]] グラフは、ある時刻で時間を止め、場所 [[x]] ごとの変位 [[y]] を並べたものだ。波全体を一瞬で撮影した写真だと思えばよい。横方向の繰り返しから波長 [[λ]] を読める。'],
  ['ryota','じゃあ [[y-t]] グラフは、波が進む様子を横から見た図ではないの？'],
  ['owl','違う。一つの場所 [[x₀]] を決め、そこの媒質が時間 [[t]] とともにどう振動したかを記録したものだ。横方向の繰り返しから周期 [[T]] を読める。'],
  ['ryota','同じ波でも、場所を横に並べるか、時間を横に並べるかが違うんだね。'],
  ['owl','その通り。縦軸はどちらも変位 [[y]] だが、横軸が違う。問題ではまず横軸を見る癖をつけろ。']
 ];
 return <section className="wave-medium-review">
  <header className="wave-review-intro"><span>WAVE MOTION REVIEW</span><h2>波は進む。でも、媒質は進み続けない。</h2><p>動く粒子を追いかけて、「振動が伝わる」とはどういうことかを取り戻す。</p></header>
  <section className="wave-review-step alternate"><StepHeader number="1" kicker="WHAT TRAVELS?" title="進むのは、波形とエネルギー">波と媒質を、同じものとして追いかけない。</StepHeader><Dialogue turns={introTurns}/><Dialogue turns={mediumTurns}/><WaveLab/></section>
  <section className="wave-review-step"><StepHeader number="2" kicker="TRANSVERSE / LONGITUDINAL" title="横波と縦波を、動きで見分ける">媒質の振動方向と、波の進行方向を比較する。</StepHeader><Dialogue turns={kindsTurns}/><div className="wave-direction-summary"><article><MoveVertical/><b>横波</b><span>振動方向 ⟂ 進行方向</span></article><article><MoveHorizontal/><b>縦波</b><span>振動方向 ∥ 進行方向</span></article></div><div className="longitudinal-explanation"><span>縦波の読み替え</span><h4>実際の左右運動を、上下の変位グラフで表している</h4><LongitudinalTranslationLab/><Dialogue turns={longitudinalTurns}/></div></section>
  <section className="wave-review-step alternate"><StepHeader number="3" kicker="FIVE QUANTITIES" title="波を表す量を、空間と時間に分ける">振幅・波長・周期・振動数・速さをつなぐ。</StepHeader><WaveQuantities/><Dialogue turns={quantityTurns}/><WaveSpeedDerivation/></section>
  <section className="wave-review-step"><StepHeader number="4" kicker="TWO WAVE GRAPHS" title="同じ波を、場所と時間の二方向から見る">横軸が位置なら波長、横軸が時間なら周期を読む。</StepHeader><WaveGraphLab/><Dialogue turns={graphTurns}/></section>
  <div className="wave-review-takeaway"><small>このページの結論</small><strong>媒質はその場の近くで振動し、<br/>波形とエネルギーが媒質中を伝わる。</strong><div><MathFormula expression="f=1/T"/><MathFormula expression="v=fλ"/></div></div>
 </section>;
}
