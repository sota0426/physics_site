import React,{useEffect,useRef,useState} from 'react';
import {CircleDot,Pause,Play,RotateCcw,Waves} from 'lucide-react';
import MathFormula from './MathFormula';
import SotaCharacter from './SotaCharacter';
import slitPathComparison from './assets/waves/diffraction-slit-path-comparison.png';
import './huygens-principle.css';

function RichText({children}){
 const parts=String(children).split(/(\[\[[^\]]+\]\])/g);
 return parts.map((part,index)=>part.startsWith('[[')&&part.endsWith(']]')?<MathFormula key={index} expression={part.slice(2,-2)}/>:part);
}

function Dialogue({turns}){
 return <div className="concept-dialogue-list huygens-dialogue">{turns.map(([speaker,text],index)=><div className={`concept-dialogue-turn ${speaker} ${speaker==='owl'?'strong':''}`} key={index}>{speaker==='owl'?<img src="/assets/vector-owl.png" alt="案内役のフクロウ"/>:<SotaCharacter/>}<div><p><RichText>{text}</RichText></p></div></div>)}</div>;
}

function StepHeader({number,kicker,title,children}){
 return <header className="huygens-step-header"><b>{number}</b><div><span>{kicker}</span><h3>{title}</h3><p>{children}</p></div></header>;
}

function fitCanvas(canvas,height){
 const ratio=Math.min(window.devicePixelRatio||1,2),rect=canvas.getBoundingClientRect();
 canvas.width=Math.max(1,Math.round(rect.width*ratio));canvas.height=Math.round(height*ratio);
 const ctx=canvas.getContext('2d');ctx.setTransform(ratio,0,0,ratio,0,0);return {ctx,width:rect.width,height};
}

function line(ctx,x1,y1,x2,y2,color,width=2,dash=[]){
 ctx.save();ctx.strokeStyle=color;ctx.lineWidth=width;ctx.setLineDash(dash);ctx.beginPath();ctx.moveTo(x1,y1);ctx.lineTo(x2,y2);ctx.stroke();ctx.restore();
}

function arrow(ctx,x1,y1,x2,y2,color){
 line(ctx,x1,y1,x2,y2,color,3);const angle=Math.atan2(y2-y1,x2-x1);ctx.save();ctx.fillStyle=color;ctx.beginPath();ctx.moveTo(x2,y2);ctx.lineTo(x2-12*Math.cos(angle-.55),y2-12*Math.sin(angle-.55));ctx.lineTo(x2-12*Math.cos(angle+.55),y2-12*Math.sin(angle+.55));ctx.closePath();ctx.fill();ctx.restore();
}

function drawLabel(ctx,text,x,y,color='#315f72',align='center'){
 ctx.save();ctx.font='800 14px "Noto Sans JP",sans-serif';ctx.textAlign=align;ctx.textBaseline='middle';const width=ctx.measureText(text).width;const left=align==='center'?x-width/2-9:align==='right'?x-width-9:x-9;ctx.fillStyle='rgba(255,255,255,.93)';ctx.strokeStyle='#c5dce4';ctx.lineWidth=1;ctx.beginPath();ctx.roundRect(left,y-15,width+18,30,9);ctx.fill();ctx.stroke();ctx.fillStyle=color;ctx.fillText(text,x,y);ctx.restore();
}

function drawPlane(ctx,w,h,progress){
 const x0=w<600?w*.16:w*.20,top=76,bottom=h-58,step=Math.min(w*.18,145),generation=Math.min(2,Math.floor(progress)),local=progress-generation,xSource=x0+step*generation,r=step*local,nextX=xSource+r;
 ctx.fillStyle='#f6fbfc';ctx.fillRect(0,0,w,h);
 for(let completed=0;completed<generation;completed++)line(ctx,x0+step*completed,top,x0+step*completed,bottom,'rgba(47,120,146,.22)',4);
 line(ctx,x0,top,x0,bottom,generation===0?'#2f7892':'rgba(47,120,146,.22)',5);
 drawLabel(ctx,'出発した波面',x0,36);
 if(generation>0)line(ctx,xSource,top,xSource,bottom,'#2f7892',5);
 const count=w<600?7:9;
 for(let index=0;index<count;index++){
  const y=top+(bottom-top)*index/(count-1);
  if(generation>0){const previousX=xSource-step;ctx.save();ctx.strokeStyle='rgba(58,142,168,.11)';ctx.lineWidth=1.3;ctx.beginPath();ctx.arc(previousX,y,step,0,Math.PI*2);ctx.stroke();ctx.restore();}
  ctx.fillStyle='#d87928';ctx.beginPath();ctx.arc(xSource,y,5.5,0,Math.PI*2);ctx.fill();
  if(r>1){ctx.save();ctx.strokeStyle='rgba(58,142,168,.34)';ctx.lineWidth=2;ctx.beginPath();ctx.arc(xSource,y,r,0,Math.PI*2);ctx.stroke();ctx.restore();}
 }
 if(progress>.04){
  line(ctx,nextX,top,nextX,bottom,'#d87928',5);
  drawLabel(ctx,`第${generation+1}の波面`,Math.min(w-78,nextX),h-25,'#b85f1f');
  arrow(ctx,xSource,(top+bottom)/2,nextX,(top+bottom)/2,'#315f72');
  ctx.save();ctx.fillStyle='#315f72';ctx.font='800 13px "Noto Sans JP",sans-serif';ctx.textAlign='center';ctx.fillText('進む向き',xSource+r/2,(top+bottom)/2-13);ctx.restore();
 }
 if(generation>0){
  line(ctx,xSource-step,bottom+17,xSource,bottom+17,'#829eaa',1.5,[5,5]);
  ctx.save();ctx.fillStyle='#5a7580';ctx.font='800 13px "Noto Sans JP",sans-serif';ctx.textAlign='center';ctx.fillText('波長 λ',xSource-step/2,bottom+37);ctx.restore();
 }
}

function drawCircular(ctx,w,h,progress){
 ctx.fillStyle='#f6fbfc';ctx.fillRect(0,0,w,h);
 const cx=w*.43,cy=h*.52,r0=Math.min(w,h)*.09,step=Math.min(w,h)*.12,generation=Math.min(2,Math.floor(progress)),local=progress-generation,sourceRadius=r0+step*generation,r=step*local,r1=sourceRadius+r,count=w<600?12:16;
 ctx.save();ctx.strokeStyle='#2f7892';ctx.lineWidth=5;ctx.beginPath();ctx.arc(cx,cy,r0,0,Math.PI*2);ctx.stroke();ctx.restore();
 drawLabel(ctx,'出発した波面',cx,32);
 for(let completed=1;completed<generation;completed++){ctx.save();ctx.strokeStyle='rgba(47,120,146,.2)';ctx.lineWidth=3;ctx.beginPath();ctx.arc(cx,cy,r0+step*completed,0,Math.PI*2);ctx.stroke();ctx.restore();}
 if(generation>0){ctx.save();ctx.strokeStyle='#2f7892';ctx.lineWidth=5;ctx.beginPath();ctx.arc(cx,cy,sourceRadius,0,Math.PI*2);ctx.stroke();ctx.restore();}
 for(let index=0;index<count;index++){
  const angle=Math.PI*2*index/count,x=cx+Math.cos(angle)*sourceRadius,y=cy+Math.sin(angle)*sourceRadius;
  if(generation>0){const oldRadius=sourceRadius-step,oldX=cx+Math.cos(angle)*oldRadius,oldY=cy+Math.sin(angle)*oldRadius;ctx.save();ctx.strokeStyle='rgba(58,142,168,.1)';ctx.lineWidth=1.2;ctx.beginPath();ctx.arc(oldX,oldY,step,0,Math.PI*2);ctx.stroke();ctx.restore();}
  ctx.fillStyle='#d87928';ctx.beginPath();ctx.arc(x,y,5,0,Math.PI*2);ctx.fill();
  if(r>1){ctx.save();ctx.strokeStyle='rgba(58,142,168,.28)';ctx.lineWidth=1.7;ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);ctx.stroke();ctx.restore();}
 }
 if(progress>.04){
  ctx.save();ctx.strokeStyle='#d87928';ctx.lineWidth=5;ctx.beginPath();ctx.arc(cx,cy,r1,0,Math.PI*2);ctx.stroke();ctx.restore();
  const angle=-.4,x0=cx+Math.cos(angle)*sourceRadius,y0=cy+Math.sin(angle)*sourceRadius,x1=cx+Math.cos(angle)*r1,y1=cy+Math.sin(angle)*r1;
  arrow(ctx,x0,y0,x1,y1,'#315f72');drawLabel(ctx,`第${generation+1}の波面`,Math.min(w-86,cx+r1*.66),h-26,'#b85f1f');
 }
 ctx.save();ctx.fillStyle='#5a7580';ctx.font='800 13px "Noto Sans JP",sans-serif';ctx.textAlign='center';ctx.fillText('波源',cx,cy+5);ctx.restore();
}

function HuygensCanvas({mode,running,replayKey,onFinish}){
 const ref=useRef(null),time=useRef(0),last=useRef(null),finishRef=useRef(onFinish);finishRef.current=onFinish;
 useEffect(()=>{time.current=0;last.current=null},[replayKey,mode]);
 useEffect(()=>{
  const canvas=ref.current;if(!canvas)return;let frame=0,observer;
  const render=stamp=>{
   const height=canvas.clientWidth<620?360:430,{ctx,width}=fitCanvas(canvas,height);
   if(running){if(last.current!==null)time.current+=Math.min((stamp-last.current)/4600,.025);last.current=stamp}else last.current=null;
   const progress=Math.min(time.current,3);mode==='plane'?drawPlane(ctx,width,height,progress):drawCircular(ctx,width,height,progress);
   if(progress>=3&&running){finishRef.current?.();last.current=null;return}frame=requestAnimationFrame(render);
  };
  frame=requestAnimationFrame(render);observer=new ResizeObserver(()=>{cancelAnimationFrame(frame);frame=requestAnimationFrame(render)});observer.observe(canvas);
  return()=>{cancelAnimationFrame(frame);observer?.disconnect()};
 },[mode,running,replayKey]);
 return <canvas ref={ref} className="huygens-canvas" role="img" aria-label={mode==='plane'?'平面波の波面上の各点から素元波が広がり、その包絡面が次の平面波になるアニメーション':'円形波の波面上の各点から素元波が広がり、その外側の包絡面が次の円形波になるアニメーション'}/>;
}

function HuygensLab(){
 const [mode,setMode]=useState('plane'),[running,setRunning]=useState(true),[replayKey,setReplayKey]=useState(0);
 const selectMode=value=>{setMode(value);setReplayKey(key=>key+1);setRunning(true)};
 const replay=()=>{setReplayKey(key=>key+1);setRunning(true)};
 return <section className="huygens-lab"><header><div><span>SECONDARY WAVELETS</span><b>波面から素元波が生まれ、さらに次の波面へ進む</b></div><div className="huygens-controls"><div className="huygens-segmented" aria-label="波の形を選ぶ"><button type="button" className={mode==='plane'?'active':''} onClick={()=>selectMode('plane')}>平面波</button><button type="button" className={mode==='circle'?'active':''} onClick={()=>selectMode('circle')}>円形波</button></div><button type="button" onClick={()=>setRunning(value=>!value)}>{running?<Pause size={17}/>:<Play size={17}/>} {running?'一時停止':'再生'}</button><button type="button" onClick={replay}><RotateCcw size={17}/>もう一度</button></div></header><HuygensCanvas mode={mode} running={running} replayKey={replayKey} onFinish={()=>setRunning(false)}/><footer><span><i className="source-dot"/>波面上の点</span><span><i className="wavelet-ring"/>各点から広がる素元波</span><span><i className="envelope-line"/>進行方向側の包絡面</span></footer></section>;
}

function ConnectionCards(){
 const cards=[['平面波','一直線の波面上の各点から広がった素元波を包むと、次の波面も一直線になる。'],['円形波','円形の波面上の各点から広がった素元波を包むと、半径の大きい円形波になる。'],['射線','次の波面へ最短で進む向きを結ぶと射線になる。だから射線は波面に垂直になる。']];
 return <div className="huygens-connections">{cards.map(([title,text],index)=><article key={title}>{index===2?<Waves size={25}/>:<CircleDot size={25}/>}<strong>{title}</strong><p>{text}</p></article>)}</div>;
}

function BackwardWaveNote(){
 return <div className="backward-wave-note"><div className="backward-wave-sketch" aria-label="素元波は前後へ広がるが、次の波面には進行方向側の包絡面を用いる図"><span className="old-front">現在の波面</span><i className="wavelet one"/><i className="wavelet two"/><i className="wavelet three"/><b className="forward-front">前方の包絡面</b><b className="backward-front">後方にも包絡面？</b><em>進行方向 →</em></div><div><span>ここが原理の「つっこみどころ」</span><h4>円を全部描くと、後ろ向きの波面もできないか？</h4><p>その疑問は正しい。ホイヘンスの原理だけでは、後方へ進む波が現れない理由を十分に説明できない。高校物理の作図では、もとの波の<strong>進行方向側の包絡面</strong>を次の波面として採用する。</p><p>より厳密には、ホイヘンス＝フレネルの原理を回折積分として扱い、素元波の位相と方向による重みまで含めて重ね合わせる。その結果、後方への寄与は相殺・抑制され、実際に観測される前方の波が得られる。</p></div></div>;
}

function arcWavelet(ctx,x,y,r,side,color='rgba(61,139,164,.32)'){
 if(r<=0)return;ctx.save();ctx.strokeStyle=color;ctx.lineWidth=1.8;ctx.beginPath();if(side==='up')ctx.arc(x,y,r,Math.PI,Math.PI*2);else if(side==='down')ctx.arc(x,y,r,0,Math.PI);else ctx.arc(x,y,r,-Math.PI/2,Math.PI/2);ctx.stroke();ctx.restore();
}

function drawClippedFront(ctx,w,h,yB,xA,dX,dY,constant,region,color,width=4,dash=[]){
 const yAt=x=>yB+(constant-dX*(x-xA))/dY;
 ctx.save();ctx.beginPath();if(region==='upper')ctx.rect(0,0,w,yB);else ctx.rect(0,yB,w,h-yB);ctx.clip();line(ctx,0,yAt(0),w,yAt(w),color,width,dash);ctx.restore();
}

function drawAngleArc(ctx,x,y,r,start,end,color,label){
 ctx.save();ctx.strokeStyle=color;ctx.lineWidth=2.4;ctx.beginPath();ctx.arc(x,y,r,start,end);ctx.stroke();const middle=(start+end)/2;ctx.fillStyle=color;ctx.font='900 13px "Noto Sans JP",sans-serif';ctx.textAlign='center';ctx.fillText(label,x+Math.cos(middle)*(r+18),y+Math.sin(middle)*(r+18));ctx.restore();
}

function drawRadiusMeasure(ctx,x,y,radius,side,label,color){
 if(radius<18)return;
 const direction=side==='up'?-1:1,endY=y+direction*radius,labelY=y+direction*Math.max(25,radius*.52);
 line(ctx,x,y,x,endY,color,2,[5,4]);line(ctx,x-6,endY,x+6,endY,color,2);
 drawLabel(ctx,label,x+34,labelY,color,'left');
}

function drawClippedWavelet(ctx,w,h,yB,x,y,radius,region,color,width=1.8){
 if(radius<=1)return;
 ctx.save();ctx.beginPath();region==='upper'?ctx.rect(0,0,w,yB):ctx.rect(0,yB,w,h-yB);ctx.clip();ctx.strokeStyle=color;ctx.lineWidth=width;ctx.beginPath();ctx.arc(x,y,radius,0,Math.PI*2);ctx.stroke();ctx.restore();
}

function drawDiffractionField(ctx,w,h,progress,aperture){
 const boundaryY=h*.70,centerX=w/2,wavelength=Math.max(30,w*.045);
 const slitWidth=wavelength*(aperture==='wide'?4:1);
 const left=centerX-slitWidth/2,right=centerX+slitWidth/2;
 // The same travel distance drives the incoming train and the retarded phase beyond the slit.
 const travel=progress*wavelength*7-(h-boundaryY);
 const step=7,k=2*Math.PI/wavelength;
 const sources=Array.from({length:24},(_,index)=>left+slitWidth*(index+.5)/24);
 ctx.fillStyle='#f8fcfd';
 ctx.fillRect(0,0,w,h);

 for(let crest=travel%wavelength;crest>=-(h-boundaryY);crest-=wavelength){
  if(crest<=0&&crest<=travel)line(ctx,12,boundaryY-crest,w-12,boundaryY-crest,'#4b99b2',2.5);
 }
 arrow(ctx,w*.12,h-12,w*.12,boundaryY+12,'#d87928');
 if(travel>0){
  for(let y=step/2;y<boundaryY;y+=step){
   for(let x=step/2;x<w;x+=step){
    let real=0,imaginary=0,totalWeight=0;
    for(const sourceX of sources){
     const distance=Math.hypot(x-sourceX,y-boundaryY);
     const weight=1/Math.sqrt(Math.max(distance,step));
     totalWeight+=weight;
     const retardedDistance=travel-distance;
     if(retardedDistance<=0)continue;
     const onset=Math.min(1,retardedDistance/wavelength);
     const amplitude=weight*onset*onset*(3-2*onset);
     const phase=k*retardedDistance;
     real+=amplitude*Math.cos(phase);
     imaginary+=amplitude*Math.sin(phase);
    }
    const magnitude=Math.hypot(real,imaginary);
    const strength=Math.min(1,magnitude/totalWeight);
    if(strength<.035)continue;
    const alpha=Math.pow(strength,1.8)*(.22+.73*Math.abs(real)/magnitude);
    ctx.fillStyle=real>=0?`rgba(213,77,11,${alpha})`:`rgba(15,99,159,${alpha})`;
    ctx.fillRect(x-step/2,y-step/2,step,Math.min(step,boundaryY-y+step/2));
   }
  }
 }
 ctx.fillStyle='#7d9199';
 ctx.fillRect(0,boundaryY-6,left,12);
 ctx.fillRect(right,boundaryY-6,w-right,12);
 for(let index=0;index<8;index++){
  const x=left+slitWidth*(index+.5)/8;
  ctx.fillStyle='#d87928';
  ctx.beginPath();
  ctx.arc(x,boundaryY,Math.min(4,slitWidth/18),0,Math.PI*2);
  ctx.fill();
 }
}

function drawApplication(ctx,w,h,progress,mode,aperture){
 if(mode==='diffraction'){drawDiffractionField(ctx,w,h,progress,aperture);return}
 ctx.fillStyle='#f8fcfd';ctx.fillRect(0,0,w,h);ctx.font='800 13px "Noto Sans JP",sans-serif';ctx.fillStyle='#315f72';
 const yB=h*.53,xA=w*.16,i=42*Math.PI/180,d1={x:Math.sin(i),y:Math.cos(i)},lambda1=Math.min(88,w*.105),v1=lambda1,v2=v1/2,lambda2=lambda1/2,r=Math.asin(.5*Math.sin(i)),sourceCount=8,total=Math.min(progress,3),cycle=Math.min(2,Math.floor(Math.min(total,2.999999))),local=total>=3?1:total-cycle,boundaryStep=lambda1/Math.sin(i),xStart=xA+cycle*boundaryStep,xEnd=xStart+boundaryStep,t=local;
 ctx.fillStyle='#edf8fb';ctx.fillRect(0,yB,w,h-yB);line(ctx,0,yB,w,yB,'#7597a5',4);line(ctx,xA,22,xA,h-20,'#8fa9b3',2,[7,7]);
 ctx.fillStyle='#315f72';ctx.fillText('媒質1　n₁ = 1　速さ v',18,29);ctx.fillText(mode==='reflection'?'反射波は同じ媒質へ戻る':'媒質2　n₂ = 2　速さ v′ = v / 2',18,yB+29);drawLabel(ctx,'境界',w*.1,yB-22);
 drawClippedFront(ctx,w,h,yB,xA,d1.x,d1.y,lambda1*(cycle+local),'upper','#4b99b2',4);
 const incidentStart={x:xA-d1.x*Math.min(155,h*.36),y:yB-d1.y*Math.min(155,h*.36)};arrow(ctx,incidentStart.x,incidentStart.y,xA-5*d1.x,yB-5*d1.y,'#d87928');ctx.fillStyle='#315f72';ctx.fillText('入射波面',incidentStart.x-18,incidentStart.y-14);
 const reflectedDirection={x:Math.sin(i),y:-Math.cos(i)},transmittedDirection={x:Math.sin(r),y:Math.cos(r)},sourceDirection=mode==='reflection'?reflectedDirection:transmittedDirection,outAngle=mode==='reflection'?i:r,outLambda=mode==='reflection'?lambda1:lambda2,region=mode==='reflection'?'upper':'lower',tangent={x:-Math.cos(outAngle),y:mode==='reflection'?-Math.sin(outAngle):Math.sin(outAngle)},sourceFrontLength=Math.min(220,w*.3),oldBoundaryX=xA+cycle*boundaryStep;
 if(cycle>0){
  const oldConstant=outLambda*cycle;
  drawClippedFront(ctx,w,h,yB,xA,sourceDirection.x,sourceDirection.y,oldConstant,region,'#d87928',4.5);
  for(let index=0;index<sourceCount;index++){
   const distance=sourceFrontLength*index/(sourceCount-1),sx=oldBoundaryX+tangent.x*distance,sy=yB+tangent.y*distance;
   if(sx<4||sx>w-4||sy<4||sy>h-4)continue;
   ctx.fillStyle='#d87928';ctx.beginPath();ctx.arc(sx,sy,4.5,0,Math.PI*2);ctx.fill();
   drawClippedWavelet(ctx,w,h,yB,sx,sy,outLambda*local,region,'rgba(216,121,40,.28)',1.7);
  }
  drawLabel(ctx,'前の赤い波面も、新しい波源になる',Math.max(150,oldBoundaryX+tangent.x*sourceFrontLength*.56),mode==='reflection'?52:h-28,'#b85f1f');
 }
 if(mode==='refraction'&&cycle>0){
  for(let front=1;front<=cycle;front++)drawClippedFront(ctx,w,h,yB,xA,reflectedDirection.x,reflectedDirection.y,lambda1*front,'upper','rgba(75,153,178,.72)',2.8,[9,7]);
 }
 for(let index=0;index<sourceCount;index++){
  const xi=xStart+(xEnd-xStart)*index/(sourceCount-1),tau=(xi-xStart)*Math.sin(i)/v1;
  if(t<tau)continue;
  const elapsed=t-tau,radius1=v1*elapsed,radius2=v2*elapsed;
  ctx.fillStyle='#d87928';ctx.beginPath();ctx.arc(xi,yB,5,0,Math.PI*2);ctx.fill();
  drawClippedWavelet(ctx,w,h,yB,xi,yB,radius1,'upper','rgba(61,139,164,.36)',1.8);
  if(mode==='refraction')drawClippedWavelet(ctx,w,h,yB,xi,yB,radius2,'lower','rgba(216,121,40,.38)',1.8);
 }
 drawRadiusMeasure(ctx,xStart,yB,v1*t,'up','vΔt','#315f72');
 if(mode==='refraction')drawRadiusMeasure(ctx,xStart,yB,v2*t,'down','v′Δt','#b85f1f');
 if(local>.985){
  drawClippedFront(ctx,w,h,yB,xA,sourceDirection.x,sourceDirection.y,outLambda*(cycle+1),region,'#d87928',5);
  if(mode==='refraction')drawClippedFront(ctx,w,h,yB,xA,reflectedDirection.x,reflectedDirection.y,lambda1*(cycle+1),'upper','rgba(75,153,178,.76)',2.8,[9,7]);
 }
 const length=Math.min(135,h*.32);
 arrow(ctx,xA,yB,xA+reflectedDirection.x*length,yB+reflectedDirection.y*length,'#315f72');
 if(mode==='refraction')arrow(ctx,xA,yB,xA+transmittedDirection.x*length,yB+transmittedDirection.y*length,'#315f72');
 drawAngleArc(ctx,xA,yB,43,-Math.PI/2-i,-Math.PI/2,'#b85f1f','i');
 drawAngleArc(ctx,xA,yB,43,-Math.PI/2,-Math.PI/2+i,'#315f72',"i′");
 if(mode==='refraction')drawAngleArc(ctx,xA,yB,59,Math.PI/2-r,Math.PI/2,'#315f72','r');
 drawLabel(ctx,mode==='reflection'?`${cycle+1} / 3 波長：i′ = i`:`${cycle+1} / 3 波長　n₂ = 2`,w*.78,mode==='reflection'?50:h-29,'#b85f1f');
}

function ApplicationCanvas({mode,aperture,running,replayKey,onFinish}){
 const ref=useRef(null),time=useRef(0),last=useRef(null),finishRef=useRef(onFinish);finishRef.current=onFinish;
 useEffect(()=>{time.current=0;last.current=null},[mode,replayKey]);
 useEffect(()=>{
  const canvas=ref.current;
  if(!canvas)return;
  const continuous=mode==='diffraction';
  let frame=0;
  last.current=null;
  const render=stamp=>{
   const height=canvas.clientWidth<620?360:430;
   const {ctx,width}=fitCanvas(canvas,height);
   if(running){
    if(last.current!==null)time.current+=Math.min((stamp-last.current)/(continuous?8500:4600),.025);
    last.current=stamp;
   }
   const progress=continuous?time.current:Math.min(time.current,3);
   drawApplication(ctx,width,height,progress,mode,aperture);
   if(!continuous&&progress>=3){
    if(running)finishRef.current?.();
    return;
   }
   if(running)frame=requestAnimationFrame(render);
  };
  const schedule=()=>{
   cancelAnimationFrame(frame);
   frame=requestAnimationFrame(render);
  };
  const observer=new ResizeObserver(schedule);
  observer.observe(canvas);
  schedule();
  return()=>{cancelAnimationFrame(frame);observer.disconnect()};
 },[mode,aperture,running,replayKey]);
 return <canvas ref={ref} className="huygens-application-canvas" role="img" aria-label={`${mode==='reflection'?'反射':mode==='refraction'?'屈折':'回折'}を素元波から組み立てるアニメーション`}/>;
}

function BoundaryApplicationsLab(){
 const [mode,setMode]=useState('reflection'),[running,setRunning]=useState(true),[replayKey,setReplayKey]=useState(0);
 const choose=value=>{setMode(value);setReplayKey(key=>key+1);setRunning(true)};const replay=()=>{setReplayKey(key=>key+1);setRunning(true)};
 return <section className="huygens-application-lab"><header><div><span>BOUNDARY CONSTRUCTION</span><b>反射・屈折を、境界上の素元波から作図する</b></div><div className="huygens-controls"><div className="huygens-segmented application-tabs" aria-label="現象を選ぶ">{[['reflection','反射'],['refraction','屈折']].map(([value,label])=><button type="button" className={mode===value?'active':''} onClick={()=>choose(value)} key={value}>{label}</button>)}</div><button type="button" onClick={()=>setRunning(value=>!value)}>{running?<Pause size={17}/>:<Play size={17}/>} {running?'一時停止':'再生'}</button><button type="button" onClick={replay}><RotateCcw size={17}/>もう一度</button></div></header><ApplicationCanvas mode={mode} aperture="narrow" running={running} replayKey={replayKey} onFinish={()=>setRunning(false)}/></section>;
}

const continuousDiffractionTurns=[
 ['ryota','隙間に最初の波面が着いたところは分かったけど、隙間の広さで回り込み方が違うのは、次々に波が来ることと関係あるの？'],
 ['owl','そうだ。波が続いていると、今この場所で重なる波には、遠い点を早く出たものと、近い点を遅く出たものがある。通ってきた距離が違うと、到着したときの位相もずれるんだ。'],
 ['ryota','同じ場所に同時に届いても、山と山が重なるとは限らないんだね。'],
 ['owl','隙間が狭いと、斜めでも経路差が小さく、波がそろいやすい。隙間が広いと、斜めでは経路差が大きくなり、山と谷が重なって弱まりやすい。正面の色の帯と、斜めまで色が残る範囲を比べてみろ。'],
];

function DiffractionApplicationsLab(){
 const [aperture,setAperture]=useState('narrow');
 const [running,setRunning]=useState(true);
 const [replayKey,setReplayKey]=useState(0);
 const replay=()=>{
  setReplayKey(key=>key+1);
  setRunning(true);
 };
 const chooseAperture=value=>{
  if(value===aperture)return;
  setAperture(value);
  replay();
 };
 return <>
  <Dialogue turns={continuousDiffractionTurns}/>
  <section className="huygens-application-lab diffraction-application-lab">
   <header>
    <div><b>連続する波で、回折の広がりを比べる</b></div>
    <div className="huygens-controls">
     <div className="huygens-segmented diffraction-width-tabs" aria-label="隙間の幅を選ぶ">
      {[['narrow','狭い a=λ'],['wide','広い a=4λ']].map(([value,label])=>
       <button type="button" key={value} className={aperture===value?'active':''} aria-pressed={aperture===value} onClick={()=>chooseAperture(value)}>{label}</button>
      )}
     </div>
     <button type="button" onClick={()=>setRunning(value=>!value)}>{running?<Pause size={17}/>:<Play size={17}/>} {running?'一時停止':'再生'}</button>
     <button type="button" onClick={replay}><RotateCcw size={17}/>もう一度</button>
    </div>
   </header>
   <div className="huygens-diffraction-legend">
    <span className="diffraction-crest">山</span>
    <span className="diffraction-trough">谷</span>
    <span>色の帯が濃いほど、重ね合わせた波の振幅が大きい</span>
   </div>
   <ApplicationCanvas mode="diffraction" aperture={aperture} running={running} replayKey={replayKey}/>
   <p className="huygens-diffraction-caption">{aperture==='wide'
    ?'広い隙間では正面に濃い帯が集まり、斜めでは波が弱まりやすい。'
    :'狭い隙間では正面だけでなく、斜めにも色の帯が広がる。'}</p>
  </section>
  <figure className="huygens-slit-path-comparison">
   <img
    src={slitPathComparison}
    width={1046}
    height={684}
    loading="lazy"
    alt="観測点Pまでの経路を比較。狭い隙間では経路差が小さく強め合いやすい。広い隙間では経路差が大きく打ち消し合いやすい。"
   />
   <figcaption>この図では波が上から入る。隙間の各点から、斜めにある観測点 P までの距離を比べてみよう。</figcaption>
  </figure>
 </>;
}

function TheoryLevels(){
 const turns=[
  ['owl','高校物理で学ぶホイヘンスの原理は、いわば入門編だ。波面の進み方や、反射・屈折・回折が起こることまでは説明できる。'],
  ['ryota','じゃあ、隙間の幅で回折の強さが変わるところまで説明するには、何が足りないの？'],
  ['owl','素元波どうしの位相と干渉だ。それまで含めると「ホイヘンス・フレネルの原理」へ発展する。ただし、通常の高校物理ではそこまで計算しない。'],
  ['ryota','そこまで疑問に思った僕は、結構すごない？'],
  ['owl','よいところに気づいたな。高校の範囲を少し超えるが、このまま詳しく勉強してみるか？'],
  ['ryota','いや、そういうわけじゃなくて。うん、大丈夫だよ。'],
  ['owl',''],
 ];
 return <Dialogue turns={turns}/>;
}

export default function HuygensPrincipleLesson(){
 const intro=[['owl','ところで、波が障害物の裏側へ回り込む「回折」は、なぜ起こると思う？'],['ryota','そんなの当たり前じゃん。波なんだから。'],['owl','ばかもの。その「当たり前」を解き明かすのが科学だろう。粒子なら力学の法則から次の位置を予測できる。では、波の次の波面はどう決まる？'],['ryota','でも、屈折は波の速さが変わるから起きるんでしょ？　それだけで説明できないの？'],['owl','では、なぜ速さが変わると進行方向まで変わるのだ？　速さだけが変わり、同じ方向へ進み続けてもよさそうだろう。'],['ryota','確かに。速さが変わることと、進行方向が変わることは別の話だね。'],['owl','そうだ。速さの変化だけでは、なぜ、どの程度曲がるのかまでは説明できない。しかも、速さが変わらなくても回折は起こる。波そのものが進む仕組みを考える必要があるんだ。'],['ryota','粒子の力学みたいに、波にも次の瞬間を決める原理が必要なんだね。'],['owl','そこで17世紀の物理学者ホイヘンスは、波面上の一つ一つの点が、新しい小さな波を生み出すと考えた。'],['ryota','波が、次の波を生み出すってこと？'],['owl','そうだ。その小さな波を「素元波」という。それぞれの素元波を進行方向側から包む面が、次の瞬間の波面になる。これが「ホイヘンスの原理」だ。実際に見てみよう。']];
 const afterLab=[['ryota','青い小さな円がたくさん広がって、その端にオレンジの線ができた。あれが次の波面？'],['owl','その通り。ただし、素元波を一つずつ独立した実物の波として観察するという意味ではない。波全体の進み方を組み立てるための考え方だ。'],['ryota','平面波でも円形波でも、同じ作り方なんだね。'],['owl','そうだ。波面の形が違っても、「各点から素元波」「それらを包む面が次の波面」という規則は変わらない。'],['ryota','ちょっと待って。素元波を円として全部描くなら、前だけでなく後ろ側にも新しい波面ができるんじゃないの？'],['owl','よく気づいた。それはホイヘンスの原理を素朴に描いたときの、本物の弱点だ。だから「後ろ向きの波はないことにする」とごまかさず、どこまでがこの原理で、どこから先がより厳密な理論なのかを区別しよう。']];
 const timeTurns=[['ryota','素元波の大きさは、適当に描いていいの？'],['owl','だめだ。波の速さを [[v]]、経過時間を [[Δt]] とすれば、素元波の半径は [[vΔt]] になる。同じ媒質ではどの点から出た素元波も同じ速さで広がる。'],['ryota','だから平面波では、次の波面が元の波面と平行になるのか。全部が同じ距離だけ進むからだね。'],['owl','その理解でよい。そして元の波面から次の波面へ垂直に引いた向きが射線だ。「射線は波面に垂直」という関係も、ここから自然に見えてくる。']];
 const applicationTurns=[['ryota','次の波面を作れるのは分かったけど、本当に反射や屈折、回折まで同じ考えで説明できるの？'],['owl','できる。境界で生まれた素元波を元の媒質側で包めば反射になる。別の媒質で素元波の速さが変われば包絡面の傾きが変わり、屈折になる。そして、すき間に残った点から素元波が広がれば、障害物の裏側へ届く回折になる。三つを切り替えて確かめてみろ。']];
 return <section className="huygens-page"><header className="huygens-hero"><span>HUYGENS’ PRINCIPLE</span><h2>波面は、次の波面をどう作るのか。</h2><p>一枚の波面を無数の小さな波源として見直し、波が前へ進む仕組みを組み立てる。</p></header><section className="huygens-step"><StepHeader number="1" kicker="WHY DO WAVES BEND AROUND?" title="波にも、次の瞬間を予測する原理がいる">回折を「波だから当然」で終わらせず、波面の未来を予測する方法を探す。</StepHeader><Dialogue turns={intro}/></section><section className="huygens-step alternate"><StepHeader number="2" kicker="BUILD THREE WAVELENGTHS" title="素元波が次の波面を作り、そこからまた素元波が生まれる">平面波と円形波を切り替え、3波長分の波面が順番に作られる過程を確かめる。</StepHeader><HuygensLab/><Dialogue turns={afterLab}/><BackwardWaveNote/></section><section className="huygens-step"><StepHeader number="3" kicker="DISTANCE IN Δt" title="素元波の半径は vΔt">速さと時間から次の波面までの距離を決め、射線との関係を戻す。</StepHeader><div className="huygens-formula"><div><small>経過時間</small><MathFormula expression="\Delta t" display/></div><span>×</span><div><small>波の速さ</small><MathFormula expression="v" display/></div><span>＝</span><div className="result"><small>素元波の半径</small><MathFormula expression="v\Delta t" display/></div></div><Dialogue turns={timeTurns}/><ConnectionCards/></section><section className="huygens-step alternate"><StepHeader number="4" kicker="BOUNDARY AND APERTURE" title="作図と、回折の解説を分けて確かめる">反射・屈折は境界での波面作図として、回折は素元波の位相の重ね合わせとして見る。</StepHeader><Dialogue turns={applicationTurns}/><BoundaryApplicationsLab/><div className="huygens-subsection-heading"><span>DIFFRACTION AND PHASE</span><h4>回折では、横方向まで含めて位相の重なりを見る</h4><p>連続して届く素元波が、正面と斜めでどう重なるかを比べる。</p></div><DiffractionApplicationsLab/></section><div className="huygens-takeaway"><Waves size={29}/><div><small>HUYGENS’ PRINCIPLE</small><strong>波面上の各点から広がる素元波を包む面が、次の波面になる。</strong></div></div></section>;
}
