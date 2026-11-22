import React,{useCallback,useEffect,useMemo,useRef,useState} from 'react';
import {Gauge,MoveRight,Pause,Play,RotateCcw,Waves} from 'lucide-react';
import MathFormula from './MathFormula';
import SotaCharacter from './SotaCharacter';
import earlyOpticsResearchImage from './assets/waves/early-optics-research-ai.png';
import refractionPencilPlasticImage from './assets/waves/refraction-pencil-plastic-ai-v3.png';
import './wavefront-rays.css';

function RichText({children}){
 const parts=String(children).split(/(\[\[[^\]]+\]\])/g);
 return parts.map((part,index)=>part.startsWith('[[')&&part.endsWith(']]')?<MathFormula key={index} expression={part.slice(2,-2)}/>:part);
}

function Dialogue({turns}){
 return <div className="concept-dialogue-list wavefront-dialogue">{turns.map(([speaker,text],index)=><div className={`concept-dialogue-turn ${speaker} ${speaker==='owl'?'strong':''}`} key={index}>{speaker==='owl'?<img src="/assets/vector-owl.png" alt="案内役のフクロウ"/>:<SotaCharacter/>}<div><p><RichText>{text}</RichText></p></div></div>)}</div>;
}

function StepHeader({number,kicker,title,children}){
 return <header className="wavefront-step-header"><b>{number}</b><div><span>{kicker}</span><h3>{title}</h3><p>{children}</p></div></header>;
}

function HistoricalOpticsHero(){
 return <figure className="wavefront-history-hero"><img src={earlyOpticsResearchImage} alt="プリズム、レンズ、望遠鏡を使って光の進み方を研究する人々"/><figcaption><small>THE STUDY OF LIGHT</small><strong>光はなぜ曲がるのか。観察できる現象から、目に見えない光の正体を探った。</strong><span>レンズやプリズムで光の進路を測り、その規則を説明できるモデルが求められた。</span></figcaption></figure>;
}

function RefractionEverydayHero(){
 return <figure className="refraction-everyday-hero"><img src={refractionPencilPlasticImage} alt="透明なプラスチックブロックの奥に置かれ、ブロック越しの部分だけが横へずれて見える黄色い鉛筆"/><figcaption><small>REFRACTION IN EVERYDAY LIFE</small><strong>プラスチック越しの部分だけ、鉛筆がずれて見える。</strong><span>鉛筆はブロックの奥にまっすぐ立っている。光がプラスチックへ斜めに入り、出るときにもう一度曲がるため、ブロック越しの像だけが横へずれて見える。</span></figcaption></figure>;
}

function OpticsResearchFlow(){
 const items=[['1','光の屈折を研究','実験から、曲がり方を計算できる公式が見つかる。'],['2','なぜ曲がるかは未解決','公式は使えても、その理由や光の正体は分からない。'],['3','水面波で波面を調べる','目で追える波を使い、反射・屈折する仕組みを考える。'],['4','波特有の現象を知る','回折と干渉は、粒子だけでは説明しにくい波の重要な特徴。'],['GOAL','光でも確かめる','光の回折・干渉を観測し、光が波である証拠を得る。']];
 return <section className="optics-research-flow"><header><span>LEARNING FLOW</span><h4>この分野で学ぶ流れ</h4></header><div>{items.map((item,index)=><React.Fragment key={item[0]}><article className={index===items.length-1?'goal':''}><b>{item[0]}</b><strong>{item[1]}</strong><p>{item[2]}</p></article>{index<items.length-1&&<MoveRight aria-hidden="true"/>}</React.Fragment>)}</div></section>;
}

function arrow(ctx,x1,y1,x2,y2,color='#326f88',width=2.2){
 const angle=Math.atan2(y2-y1,x2-x1),head=8;
 ctx.strokeStyle=color;ctx.fillStyle=color;ctx.lineWidth=width;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(x1,y1);ctx.lineTo(x2,y2);ctx.stroke();ctx.beginPath();ctx.moveTo(x2,y2);ctx.lineTo(x2-head*Math.cos(angle-.5),y2-head*Math.sin(angle-.5));ctx.lineTo(x2-head*Math.cos(angle+.5),y2-head*Math.sin(angle+.5));ctx.closePath();ctx.fill();
}

function panel(ctx,x,y,w,h,title){
 const safeW=Math.max(1,w),safeH=Math.max(1,h),radius=Math.max(0,Math.min(16,safeW/2,safeH/2));ctx.fillStyle='#fff';ctx.strokeStyle='#c7dce5';ctx.lineWidth=1;ctx.beginPath();ctx.roundRect(x,y,safeW,safeH,radius);ctx.fill();ctx.stroke();ctx.fillStyle='#315f72';ctx.font='700 14px "Noto Sans JP"';ctx.fillText(title,x+16,y+25);
}

function drawWavefrontOverview(ctx,w,h,time){
 ctx.fillStyle='#edf7fa';ctx.fillRect(0,0,w,h);const stacked=w<680,gap=14,pad=14;
 const drawPlane=(x,y,pw,ph)=>{panel(ctx,x,y,pw,ph,'平面波：波面は平行');const left=x+35,right=x+pw-26,top=y+50,bottom=y+ph-30,spacing=46,phase=(time*34)%spacing;ctx.save();ctx.beginPath();ctx.rect(x+1,y+36,pw-2,ph-37);ctx.clip();for(let px=left+phase-spacing;px<right+spacing;px+=spacing){ctx.strokeStyle='#4b96b1';ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(px,top);ctx.lineTo(px,bottom);ctx.stroke()}for(let row=0;row<3;row++){const yy=top+22+(bottom-top-44)*row/2;arrow(ctx,left,yy,right,yy,'#d48334',2)}ctx.restore();ctx.fillStyle='#527888';ctx.font='600 11px "Noto Sans JP"';ctx.fillText('波面',left,ph+y-11);ctx.fillStyle='#b66927';ctx.fillText('射線は波面に垂直',right-120,ph+y-11)};
 const drawCircle=(x,y,pw,ph)=>{panel(ctx,x,y,pw,ph,'円形波：波面は同心円');const cx=x+pw*.48,cy=y+ph*.56,maxR=Math.max(8,Math.min(pw,ph)*.42),spacing=42,phase=Math.max(0,(time*32)%spacing);ctx.save();ctx.beginPath();ctx.rect(x+1,y+36,Math.max(1,pw-2),Math.max(1,ph-37));ctx.clip();for(let r=phase;r<maxR+spacing;r+=spacing){ctx.strokeStyle='#4b96b1';ctx.lineWidth=2.5;ctx.beginPath();ctx.arc(cx,cy,Math.max(0,r),0,Math.PI*2);ctx.stroke()}for(let angle=0;angle<Math.PI*2;angle+=Math.PI/4){arrow(ctx,cx+10*Math.cos(angle),cy+10*Math.sin(angle),cx+Math.max(0,maxR-8)*Math.cos(angle),cy+Math.max(0,maxR-8)*Math.sin(angle),'#d48334',1.8)}ctx.fillStyle='#315f72';ctx.beginPath();ctx.arc(cx,cy,5,0,Math.PI*2);ctx.fill();ctx.restore()};
 if(stacked){const ph=(h-gap-pad*2)/2;drawPlane(pad,pad,w-pad*2,ph);drawCircle(pad,pad+ph+gap,w-pad*2,ph)}else{const pw=(w-gap-pad*2)/2;drawPlane(pad,pad,pw,h-pad*2);drawCircle(pad+pw+gap,pad,pw,h-pad*2)}
}

function drawSegmentFronts(ctx,start,end,count,phase,color,width=54){
 const dx=end.x-start.x,dy=end.y-start.y,length=Math.hypot(dx,dy),ux=dx/length,uy=dy/length,px=-uy,py=ux;
 for(let index=0;index<count;index++){const ratio=(index+phase)/count,cx=start.x+dx*ratio,cy=start.y+dy*ratio;ctx.strokeStyle=color;ctx.lineWidth=2.4;ctx.beginPath();ctx.moveTo(cx-px*width/2,cy-py*width/2);ctx.lineTo(cx+px*width/2,cy+py*width/2);ctx.stroke()}
}

function drawBoundary(ctx,w,h,time,{n2,incidentAngle}){
 ctx.fillStyle='#f8fcfd';ctx.fillRect(0,0,w,h);const by=h*.52,bx=w*.5,i=incidentAngle*Math.PI/180,r=Math.asin(Math.sin(i)/n2),phase=(time*.65)%1;
 ctx.fillStyle='#eef7fa';ctx.fillRect(0,0,w,by);ctx.fillStyle='#dceef4';ctx.fillRect(0,by,w,h-by);ctx.strokeStyle='#6092a6';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(0,by);ctx.lineTo(w,by);ctx.stroke();ctx.setLineDash([6,6]);ctx.strokeStyle='#8aa9b5';ctx.beginPath();ctx.moveTo(bx,28);ctx.lineTo(bx,h-25);ctx.stroke();ctx.setLineDash([]);
 const dI={x:Math.sin(i),y:Math.cos(i)},dR={x:Math.sin(i),y:-Math.cos(i)},dT={x:Math.sin(r),y:Math.cos(r)};const maxIn=Math.min((by-42)/dI.y,(bx-42)/dI.x),maxR=Math.min((by-42)/-dR.y,(w-bx-42)/dR.x),maxT=Math.min((h-by-38)/dT.y,(w-bx-42)/dT.x);const B={x:bx,y:by},S={x:bx-dI.x*maxIn,y:by-dI.y*maxIn},R={x:bx+dR.x*maxR,y:by+dR.y*maxR},T={x:bx+dT.x*maxT,y:by+dT.y*maxT};
 arrow(ctx,S.x,S.y,B.x,B.y,'#d47e2d',3);arrow(ctx,B.x,B.y,R.x,R.y,'#718ca0',2.5);arrow(ctx,B.x,B.y,T.x,T.y,'#2f7894',3);drawSegmentFronts(ctx,S,B,5,phase,'#e5a464',62);drawSegmentFronts(ctx,B,R,5,phase,'#9eb5c1',55);drawSegmentFronts(ctx,B,T,Math.max(6,Math.round(5*n2)),phase,'#73aabd',52);
 ctx.fillStyle='#315f72';ctx.font='700 12px "Noto Sans JP"';ctx.fillText('媒質1　n₁ = 1.00　速さ v₁ = c',18,25);ctx.fillText(`媒質2　n₂ = ${n2.toFixed(2)}　速さ v₂ = ${(1/n2).toFixed(2)}c`,18,by+25);ctx.fillStyle='#b96b25';ctx.fillText(`入射角 ${incidentAngle}°`,S.x+8,S.y+18);ctx.fillStyle='#637f8d';ctx.fillText('反射：同じ媒質なので速さは同じ',Math.min(w-220,R.x-95),R.y+20);ctx.fillStyle='#286f8a';ctx.fillText(`屈折角 ${Math.round(r*180/Math.PI)}°`,Math.min(w-92,T.x+8),T.y-5);ctx.fillStyle='#607d89';ctx.font='600 10px "Noto Sans JP"';ctx.fillText('法線',bx+8,43);
}

function drawDiffraction(ctx,w,h,time,{opening}){
 ctx.fillStyle='#f7fcfd';ctx.fillRect(0,0,w,h);const wallX=w*.43,cy=h*.52,gap=opening==='narrow'?54:150,spacing=48,phase=(time*42)%spacing,spread=opening==='narrow'?Math.PI/2:.38;ctx.fillStyle='#dce9ed';ctx.fillRect(wallX-7,0,14,cy-gap/2);ctx.fillRect(wallX-7,cy+gap/2,14,h-(cy+gap/2));ctx.fillStyle='#315f72';ctx.font='700 12px "Noto Sans JP"';ctx.fillText(`すき間 ${opening==='narrow'?'小（波長に近い）':'大（波長より十分大きい）'}`,wallX-78,22);
 ctx.save();ctx.beginPath();ctx.rect(0,0,wallX-8,h);ctx.clip();for(let x=phase-spacing;x<wallX;x+=spacing){ctx.strokeStyle='#4b95af';ctx.lineWidth=2.5;ctx.beginPath();ctx.moveTo(x,24);ctx.lineTo(x,h-24);ctx.stroke()}ctx.restore();arrow(ctx,40,h-27,wallX-25,h-27,'#d37d2d',2);
 ctx.save();ctx.beginPath();ctx.rect(wallX+8,0,w-wallX-8,h);ctx.clip();const maxR=Math.hypot(w-wallX,h);for(let radius=phase;radius<maxR;radius+=spacing){ctx.strokeStyle='#4b95af';ctx.lineWidth=2.5;ctx.beginPath();ctx.arc(wallX,cy,radius,-spread,spread);ctx.stroke()}ctx.restore();ctx.fillStyle='#b86b28';ctx.font='700 12px "Noto Sans JP"';ctx.fillText(opening==='narrow'?'大きく回り込む':'ほぼ直進する',w*.68,h-22);
}

function drawInterference(ctx,w,h,time){
 ctx.fillStyle='#f8fcfd';ctx.fillRect(0,0,w,h);const left=62,right=w-26,plotW=right-left,k=Math.PI*4,omega=Math.PI*2,timePhase=time*.55,lanes=[{mid:h*.22,label:'右向きの波',color:'#4b93ad',fn:(u)=>Math.sin(k*u-omega*timePhase)},{mid:h*.48,label:'左向きの波',color:'#d38a45',fn:(u)=>Math.sin(k*u+omega*timePhase)},{mid:h*.79,label:'重ね合わせ → 定在波',color:'#315f72',fn:(u)=>Math.sin(k*u-omega*timePhase)+Math.sin(k*u+omega*timePhase)}];
 lanes.forEach((lane,laneIndex)=>{ctx.strokeStyle='#cbdde4';ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(left,lane.mid);ctx.lineTo(right,lane.mid);ctx.stroke();ctx.fillStyle=lane.color;ctx.font='700 12px "Noto Sans JP"';ctx.fillText(lane.label,16,lane.mid-44);ctx.beginPath();for(let sample=0;sample<=220;sample++){const u=sample/220,x=left+plotW*u,y=lane.mid-(laneIndex===2?34:27)*lane.fn(u);if(sample===0)ctx.moveTo(x,y);else ctx.lineTo(x,y)}ctx.strokeStyle=lane.color;ctx.lineWidth=laneIndex===2?3.2:2.3;ctx.stroke();if(laneIndex===2){for(let particle=0;particle<=32;particle++){const u=particle/32,x=left+plotW*u,y=lane.mid-34*lane.fn(u);ctx.beginPath();ctx.arc(x,y,3.2,0,Math.PI*2);ctx.fillStyle=particle%8===0?'#d47f2f':'#75a9ba';ctx.fill()}}});
 ctx.setLineDash([4,5]);for(let node=0;node<=4;node++){const x=left+plotW*node/4;ctx.strokeStyle='#9eb6c0';ctx.beginPath();ctx.moveTo(x,h*.62);ctx.lineTo(x,h-16);ctx.stroke()}ctx.setLineDash([]);ctx.fillStyle='#657f8a';ctx.font='600 10px "Noto Sans JP"';ctx.fillText('節：いつも動かない',left+8,h-8);
}

function drawParticleWaveComparison(ctx,w,h,time,{duration=3.4}={}){
 ctx.fillStyle='#f8fcfd';ctx.fillRect(0,0,w,h);const stacked=w<680,gap=14,pad=14,progress=Math.min(time/duration,1),activeStage=progress<.43?0:progress<.57?1:2;
 const drawStages=(x,y,pw,ph,wideLabels,shortLabels)=>{const labels=pw<460?shortLabels:wideLabels,stageY=y+ph-18;ctx.strokeStyle='#d9e6ea';ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(x+16,stageY-20);ctx.lineTo(x+pw-16,stageY-20);ctx.stroke();ctx.textAlign='center';ctx.textBaseline='middle';labels.forEach((label,index)=>{ctx.fillStyle=index===activeStage?'#c54832':'#70858e';ctx.font=`${index===activeStage?'900':'650'} ${pw<460?10:11}px "Noto Sans JP"`;ctx.fillText(`${index+1}  ${label}`,x+pw*(index+.5)/3,stageY)});ctx.textAlign='start';ctx.textBaseline='alphabetic'};
 const drawParticlePanel=(x,y,pw,ph)=>{panel(ctx,x,y,pw,ph,'粒子：衝突して跳ね返る');const left=x+54,right=x+pw-54,mid=(left+right)/2,cy=y+ph*.55,rLeft=12,rRight=22,before=progress<=.5,local=before?progress*2:(progress-.5)*2,contactLeft=mid-rLeft,contactRight=mid+rRight,ballLeft=before?left+(contactLeft-left)*local:contactLeft-(contactLeft-left)*local,ballRight=before?right-(right-contactRight)*local:contactRight+(right-contactRight)*local;ctx.strokeStyle='#c8dce3';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(left-24,cy);ctx.lineTo(right+24,cy);ctx.stroke();ctx.globalAlpha=.18;ctx.fillStyle='#4b93ad';for(let trail=1;trail<=3;trail++){ctx.beginPath();ctx.arc(ballLeft+(before?-1:1)*trail*13,cy,Math.max(3,rLeft-trail),0,Math.PI*2);ctx.fill()}ctx.fillStyle='#d47e2d';for(let trail=1;trail<=3;trail++){ctx.beginPath();ctx.arc(ballRight+(before?1:-1)*trail*15,cy,Math.max(4,rRight-trail*2),0,Math.PI*2);ctx.fill()}ctx.globalAlpha=1;if(before){arrow(ctx,ballLeft-42,cy,ballLeft-18,cy,'#4b93ad',2.4);arrow(ctx,ballRight+49,cy,ballRight+29,cy,'#d47e2d',2.4)}else{arrow(ctx,ballLeft+42,cy,ballLeft+18,cy,'#4b93ad',2.4);arrow(ctx,ballRight-49,cy,ballRight-29,cy,'#d47e2d',2.4)}ctx.fillStyle='#4b93ad';ctx.beginPath();ctx.arc(ballLeft,cy,rLeft,0,Math.PI*2);ctx.fill();ctx.fillStyle='#d47e2d';ctx.beginPath();ctx.arc(ballRight,cy,rRight,0,Math.PI*2);ctx.fill();if(Math.abs(progress-.5)<.055){ctx.strokeStyle='#b56525';ctx.lineWidth=3;for(let index=0;index<8;index++){const angle=index*Math.PI/4;ctx.beginPath();ctx.moveTo(mid+27*Math.cos(angle),cy+27*Math.sin(angle));ctx.lineTo(mid+42*Math.cos(angle),cy+42*Math.sin(angle));ctx.stroke()}}drawStages(x,y,pw,ph,['大小の粒子が接近','衝突する','進路を変えて離れる'],['接近','衝突','跳ね返る'])};
 const drawWavePanel=(x,y,pw,ph)=>{panel(ctx,x,y,pw,ph,'波：重なって通り抜ける');const left=x+42,right=x+pw-42,midY=y+ph*.61,c1=left+(right-left)*progress,c2=right-(right-left)*progress;ctx.strokeStyle='#c8dce3';ctx.lineWidth=1.5;ctx.beginPath();ctx.moveTo(left-20,midY);ctx.lineTo(right+20,midY);ctx.stroke();const pulse=(px,center,amplitude,width)=>Math.exp(-Math.pow((px-center)/width,2))*amplitude,blue=px=>pulse(px,c1,23,20),orange=px=>pulse(px,c2,42,31);const curve=(color,fn,lineWidth)=>{ctx.beginPath();for(let sample=0;sample<=180;sample++){const px=left+(right-left)*sample/180,py=midY-fn(px);if(sample===0)ctx.moveTo(px,py);else ctx.lineTo(px,py)}ctx.strokeStyle=color;ctx.lineWidth=lineWidth;ctx.stroke()};curve('rgba(75,147,173,.62)',blue,2.4);curve('rgba(212,126,45,.62)',orange,2.4);curve('#315f72',px=>blue(px)+orange(px),3.2);arrow(ctx,left-20,midY+45,left+22,midY+45,'#4b93ad',2.2);arrow(ctx,right+20,midY+45,right-22,midY+45,'#d47e2d',2.2);drawStages(x,y,pw,ph,['振幅の違う波が接近','重なって変位を足す','形を保って通り抜ける'],['接近','重なる','通り抜ける'])};
 if(stacked){const ph=(h-gap-pad*2)/2;drawParticlePanel(pad,pad,w-pad*2,ph);drawWavePanel(pad,pad+ph+gap,w-pad*2,ph)}else{const pw=(w-gap-pad*2)/2;drawParticlePanel(pad,pad,pw,h-pad*2);drawWavePanel(pad+pw+gap,pad,pw,h-pad*2)}
}

function drawMediaSpeed(ctx,w,h,time){
 ctx.fillStyle='#f8fcfd';ctx.fillRect(0,0,w,h);
 const pad=18,top=42,bottom=h-48,plotW=w-pad*2,boundaries=[pad,pad+plotW*.32,pad+plotW*.66,w-pad];
 const media=[
  {name:'真空',n:1,speed:'v = c',fill:'#f7fbfc'},
  {name:'ガラス',n:1.5,speed:'v ≈ 0.67c',fill:'#d9edf4'},
  {name:'水',n:1.33,speed:'v ≈ 0.75c',fill:'#e5f5fa'}
 ];
 let opticalStart=0;
 const segments=media.map((item,index)=>{const x0=boundaries[index],x1=boundaries[index+1],opticalWidth=(x1-x0)*item.n,result={...item,x0,x1,opticalStart,opticalEnd:opticalStart+opticalWidth};opticalStart+=opticalWidth;return result});
 segments.forEach((item,index)=>{ctx.fillStyle=item.fill;ctx.fillRect(item.x0,top,item.x1-item.x0,bottom-top);ctx.strokeStyle='#a9c8d4';ctx.lineWidth=1.5;ctx.strokeRect(item.x0,top,item.x1-item.x0,bottom-top);ctx.fillStyle='#315f72';ctx.font='800 15px "Noto Sans JP"';ctx.fillText(item.name,item.x0+13,top+24);ctx.font='700 11px "Noto Sans JP"';ctx.fillStyle='#587783';ctx.fillText(`n = ${item.n.toFixed(2)}`,item.x0+13,top+43);ctx.fillStyle='#b86827';ctx.font='800 11px "Noto Sans JP"';ctx.fillText(item.speed,item.x0+13,bottom-14);const arrowLength=Math.min((item.x1-item.x0)-32,90/item.n);arrow(ctx,item.x0+16,top+66,item.x0+16+arrowLength,top+66,'#d47e2d',2.6);if(index>0){ctx.fillStyle='#315f72';ctx.font='700 10px "Noto Sans JP"';ctx.fillText('境界',item.x0+6,top-10)}});
 const spacing=58,phase=(time*72)%spacing;
 for(let optical=phase-spacing;optical<opticalStart+spacing;optical+=spacing){
  const segment=segments.find(item=>optical>=item.opticalStart&&optical<=item.opticalEnd);if(!segment)continue;
  const x=segment.x0+(optical-segment.opticalStart)/segment.n;
  ctx.strokeStyle='#438da8';ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(x,top+78);ctx.lineTo(x,bottom-38);ctx.stroke();
  ctx.fillStyle='#438da8';ctx.beginPath();ctx.arc(x,(top+bottom)/2,4,0,Math.PI*2);ctx.fill();
 }
 ctx.fillStyle='#52717d';ctx.font='700 11px "Noto Sans JP"';ctx.fillText('同じ時間で進む距離　　c ≈ 30万 km/s',pad,25);
 ctx.fillStyle='#315f72';ctx.font='700 11px "Noto Sans JP"';ctx.fillText('青い縦線＝同じ位相の波面。遅い媒質ほど、波面の間隔（波長）も短くなる。',pad,h-18);
}

function MotionCanvas({kind,running,speed,resetKey=0,state={},label,height=320,mobileHeight=500,duration=null,onComplete}){
 const canvasRef=useRef(null),timeRef=useRef(0);
 useEffect(()=>{timeRef.current=0},[resetKey]);
 useEffect(()=>{const canvas=canvasRef.current;if(!canvas)return undefined;const ctx=canvas.getContext('2d');let frame,last=performance.now(),width=0,canvasHeight=0,completed=false;const render=()=>{if(kind==='fronts')drawWavefrontOverview(ctx,width,canvasHeight,timeRef.current);if(kind==='boundary')drawBoundary(ctx,width,canvasHeight,timeRef.current,state);if(kind==='diffraction')drawDiffraction(ctx,width,canvasHeight,timeRef.current,state);if(kind==='interference')drawInterference(ctx,width,canvasHeight,timeRef.current);if(kind==='mediaSpeed')drawMediaSpeed(ctx,width,canvasHeight,timeRef.current);if(kind==='particleWave')drawParticleWaveComparison(ctx,width,canvasHeight,timeRef.current,state)};const resize=()=>{const box=canvas.getBoundingClientRect(),ratio=Math.min(window.devicePixelRatio||1,2);width=Math.max(300,box.width);const target=width<680?mobileHeight:height;if(Math.abs(box.height-target)>1)canvas.style.height=`${target}px`;canvasHeight=target;canvas.width=Math.round(width*ratio);canvas.height=Math.round(canvasHeight*ratio);ctx.setTransform(ratio,0,0,ratio,0,0);render()};const tick=now=>{const delta=Math.min((now-last)/1000,.04);last=now;if(running)timeRef.current+=delta*speed;if(duration&&timeRef.current>=duration){timeRef.current=duration;render();if(!completed){completed=true;onComplete?.()}return}render();if(running)frame=requestAnimationFrame(tick)};const observer=new ResizeObserver(resize);observer.observe(canvas);resize();if(running)frame=requestAnimationFrame(tick);return()=>{observer.disconnect();cancelAnimationFrame(frame)}},[kind,running,speed,resetKey,state,height,mobileHeight,duration,onComplete]);
 return <canvas ref={canvasRef} className="wavefront-motion-canvas" role="img" aria-label={label}>{label}</canvas>;
}

function LabControls({running,setRunning,speed,setSpeed,onReset,children}){
 return <div className="wavefront-controls">{children}<button type="button" onClick={()=>setRunning(value=>!value)}>{running?<Pause size={17}/>:<Play size={17}/>} {running?'一時停止':'再生'}</button><button type="button" onClick={onReset}><RotateCcw size={16}/>最初から</button>{setSpeed&&<label>速さ<input type="range" min=".45" max="1.8" step=".05" value={speed} onChange={event=>setSpeed(Number(event.target.value))}/></label>}</div>;
}

function WavefrontLab(){
 const [running,setRunning]=useState(true),[speed,setSpeed]=useState(1),[resetKey,setResetKey]=useState(0);
 const state=useMemo(()=>({}),[]);
 return <section className="wavefront-lab"><header><div><span>WAVEFRONT & RAY</span><b>青い線が波面、オレンジの矢印が射線</b></div><LabControls running={running} setRunning={setRunning} speed={speed} setSpeed={setSpeed} onReset={()=>{setRunning(false);setResetKey(value=>value+1)}}/></header><MotionCanvas kind="fronts" running={running} speed={speed} resetKey={resetKey} state={state} label="平面波と円形波の波面・射線" height={300} mobileHeight={560}/><footer>射線は、波面に対していつも垂直。波面が進む向きを一本の線で表したものだ。</footer></section>;
}

function ParticleWaveComparisonLab(){
 const duration=3.4,[running,setRunning]=useState(true),[resetKey,setResetKey]=useState(0),state=useMemo(()=>({duration}),[]),handleComplete=useCallback(()=>setRunning(false),[]);
 const replay=()=>{setResetKey(value=>value+1);setRunning(true)};
 return <section className="wavefront-lab particle-wave-lab"><header><div><span>PARTICLE OR WAVE?</span><b>ぶつかる粒子と、重なり合う波を比べる</b></div><button className="particle-replay-button" type="button" onClick={replay} disabled={running}><RotateCcw size={17}/>{running?'再生中':'再生する'}</button></header><MotionCanvas kind="particleWave" running={running} speed={1} resetKey={resetKey} state={state} duration={duration} onComplete={handleComplete} label="大きさの異なる粒子の衝突と、振幅の異なる波の重ね合わせの比較" height={310} mobileHeight={590}/><footer><strong>では、光ではどちらが起こるのか。</strong><span>光を重ねたときに干渉が現れれば、それは光が波の性質をもつ強い証拠になる。</span></footer></section>;
}

function RefractionHistory(){
 const steps=[
  ['1','現象の発見','光が水やガラスへ斜めに入ると、境界で曲がる。'],
  ['2','曲がり方の法則','入射角と屈折角を測ると、正弦の比が一定になる。'],
  ['3','速さとの結び付き','その一定値は、境界の前後における光の速さの比と一致する。'],
  ['4','屈折率の定義','真空中の光速を基準にすれば、物質中での遅くなり方を一つの数で表せる。']
 ];
 return <section className="refraction-history">
  <header><span>WHY REFRACTIVE INDEX?</span><h4>「どれだけ曲がるか」を測る数が、「どれだけ遅くなるか」を表す数になった</h4></header>
  <div className="refraction-history-grid">
   <div className="refraction-illustration">
    <svg viewBox="0 0 620 390" role="img" aria-label="空気からガラスへ入り、境界で屈折する光線と波面">
     <defs><marker id="refraction-arrow" markerWidth="9" markerHeight="9" refX="7" refY="4.5" orient="auto"><path d="M0,0 L9,4.5 L0,9 Z" fill="#cf7628"/></marker><linearGradient id="glass-fill" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#dff3fa"/><stop offset="1" stopColor="#bfe3ef"/></linearGradient></defs>
     <rect width="620" height="190" fill="#fbfdfe"/><rect y="190" width="620" height="200" fill="url(#glass-fill)"/>
     <line x1="0" y1="190" x2="620" y2="190" stroke="#5f91a5" strokeWidth="3"/><line x1="360" y1="25" x2="360" y2="365" stroke="#91aab4" strokeWidth="2" strokeDasharray="8 8"/>
     <text x="24" y="34">空気　速さ v₁</text><text x="24" y="225">ガラス　速さ v₂＜v₁</text><text x="372" y="46" className="normal-label">法線</text>
     <path d="M80 75 L360 190 L478 345" fill="none" stroke="#cf7628" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" markerEnd="url(#refraction-arrow)"/>
     <g className="incident-fronts"><line x1="138" y1="65" x2="112" y2="130"/><line x1="211" y1="95" x2="185" y2="160"/><line x1="284" y1="125" x2="258" y2="190"/></g>
     <g className="refracted-fronts"><line x1="371" y1="238" x2="438" y2="200"/><line x1="402" y1="291" x2="469" y2="253"/><line x1="433" y1="344" x2="500" y2="306"/></g>
     <path d="M360 118 A72 72 0 0 0 293 163" fill="none" stroke="#315f72" strokeWidth="2"/>
     <path d="M360 254 A64 64 0 0 0 399 241" fill="none" stroke="#315f72" strokeWidth="2"/>
     <text x="326" y="135" className="angle-label">i</text><text x="374" y="233" className="angle-label">r</text><text x="112" y="54" className="front-label">波面</text><text x="487" y="340" className="ray-label">光の進む向き</text>
    </svg>
    <p>媒質によって光の速さが変わると、波面の進み方と光線の向きが変わる。</p>
    <div className="snell-law-simple">
     <strong>スネルの法則</strong>
     <MathFormula expression="\frac{\sin i}{\sin r}=\frac{v_1}{v_2}=\frac{n_2}{n_1}" display/>
     <div><span><b>入射角 <MathFormula expression="i"/></b>入射光と法線の間の角</span><span><b>屈折角 <MathFormula expression="r"/></b>屈折光と法線の間の角</span></div>
     <p>同じ二つの媒質なら、入射角と屈折角の正弦の比は一定になる。</p>
    </div>
   </div>
   <ol>{steps.map(([number,title,text])=><li key={number}><b>{number}</b><div><strong>{title}</strong><p>{text}</p></div></li>)}</ol>
  </div>
  <footer><p>屈折率は単なる「曲がりやすさ」ではなく、媒質が変わったときの波の速さの比を表している。</p></footer>
 </section>;
}

function RefractiveIndexBoard(){
 return <section className="refractive-index-board"><header><Gauge size={28}/><div><span>REFRACTIVE INDEX</span><h4>絶対屈折率と相対屈折率を、基準の違いから理解する</h4></div></header><div className="index-main"><div><small>真空を共通の基準にする</small><b className="index-kind">絶対屈折率</b><MathFormula expression="n=c/v" display/><p><MathFormula expression="c"/>：真空中の光速　／　<MathFormula expression="v"/>：媒質中の光速</p></div><MoveRight/><div><small>媒質1と媒質2を直接比べる</small><b className="index-kind">媒質1に対する媒質2の相対屈折率</b><MathFormula expression="n_{12}=v_1/v_2=n_2/n_1" display/><p><MathFormula expression="n_{12}"/> が大きいほど、媒質2では媒質1よりゆっくり進む。</p></div></div><MediaSpeedLab/><div className="relative-index-pairs"><article><span>真空（媒質1）→ ガラス（媒質2）</span><MathFormula expression="n_{12}=c/v_2=1.50" display/></article><article><span>ガラス（媒質2）→ 水（媒質3）</span><MathFormula expression="n_{23}=v_2/v_3=1.33/1.50≈0.89" display/></article></div><div className="relative-index-example"><span>相対屈折率が表すこと</span><MathFormula expression="n_{12}=v_1/v_2=n_2/n_1" display/><p>真空を毎回基準にしなくても、境界の前後で速さが何倍変わったかを直接表せる。</p></div><footer><strong>境界を越えても振動数 <MathFormula expression="f"/> は変わらない。</strong><span>したがって <MathFormula expression="v=fλ"/> より、速さが小さくなると波長も短くなる。</span></footer></section>;
}

function MediaSpeedLab(){
 const [running,setRunning]=useState(true),[speed,setSpeed]=useState(1),[resetKey,setResetKey]=useState(0),state=useMemo(()=>({}),[]);
 return <div className="media-speed-lab"><div className="media-speed-toolbar"><div><span>WAVE SPEED THROUGH MEDIA</span><b>境界を越えると、波面の進む速さが変わる</b></div><LabControls running={running} setRunning={setRunning} speed={speed} setSpeed={setSpeed} onReset={()=>{setRunning(false);setResetKey(value=>value+1)}}/></div><MotionCanvas kind="mediaSpeed" running={running} speed={speed} resetKey={resetKey} state={state} label="真空、ガラス、水を進む光の波面と速さ" height={300} mobileHeight={360}/></div>;
}

function BoundaryLab(){
 const [running,setRunning]=useState(true),[speed,setSpeed]=useState(1),[resetKey,setResetKey]=useState(0),[n2,setN2]=useState(1.5),[angle,setAngle]=useState(45);const state=useMemo(()=>({n2,incidentAngle:angle}),[n2,angle]),refraction=Math.asin(Math.sin(angle*Math.PI/180)/n2)*180/Math.PI;
 return <section className="wavefront-lab boundary-lab"><header><div><span>REFLECTION & REFRACTION</span><b>境界へ来た波面が、反射波と屈折波へ分かれる</b></div><LabControls running={running} setRunning={setRunning} speed={speed} setSpeed={setSpeed} onReset={()=>{setRunning(false);setResetKey(value=>value+1)}}/></header><div className="boundary-toolbar"><label>媒質2<select value={n2} onChange={event=>setN2(Number(event.target.value))}><option value="1.33">水 n=1.33</option><option value="1.5">ガラス n=1.50</option><option value="2">高屈折率 n=2.00</option></select></label><label>入射角 <b>{angle}°</b><input type="range" min="15" max="65" step="1" value={angle} onChange={event=>setAngle(Number(event.target.value))}/></label><div><span>屈折角</span><b>{refraction.toFixed(1)}°</b></div></div><MotionCanvas kind="boundary" running={running} speed={speed} resetKey={resetKey} state={state} label="境界で反射・屈折する波面" height={390} mobileHeight={430}/><footer className="boundary-laws"><span><b>反射</b><MathFormula expression="i=i'"/>　同じ媒質へ戻るので速さは同じ</span><span><b>屈折</b><MathFormula expression="n_1 sin i=n_2 sin r"/>　速さが変わり進路が曲がる</span></footer></section>;
}

function DiffractionLab(){
 const [running,setRunning]=useState(true),[speed,setSpeed]=useState(1),[resetKey,setResetKey]=useState(0),[opening,setOpening]=useState('narrow');
 const state=useMemo(()=>({opening}),[opening]);
 return <section className="wavefront-lab"><header><div><span>DIFFRACTION</span><b>すき間の大きさと、波の回り込み方を比べる</b></div><LabControls running={running} setRunning={setRunning} speed={speed} setSpeed={setSpeed} onReset={()=>{setRunning(false);setResetKey(value=>value+1)}}><div className="segmented"><button type="button" className={opening==='narrow'?'selected':''} onClick={()=>setOpening('narrow')}>狭いすき間</button><button type="button" className={opening==='wide'?'selected':''} onClick={()=>setOpening('wide')}>広いすき間</button></div></LabControls></header><MotionCanvas kind="diffraction" running={running} speed={speed} resetKey={resetKey} state={state} label="すき間を通過して回折する波面" height={330} mobileHeight={360}/><footer>すき間が波長と同程度まで狭くなるほど、通過後の波面は大きく広がる。</footer></section>;
}

function InterferenceLab(){
 const [running,setRunning]=useState(true),[speed,setSpeed]=useState(1),[resetKey,setResetKey]=useState(0);
 const state=useMemo(()=>({}),[]);
 return <section className="wavefront-lab"><header><div><span>INTERFERENCE → STANDING WAVE</span><b>反対向きに進む二つの波を重ねる</b></div><LabControls running={running} setRunning={setRunning} speed={speed} setSpeed={setSpeed} onReset={()=>{setRunning(false);setResetKey(value=>value+1)}}/></header><MotionCanvas kind="interference" running={running} speed={speed} resetKey={resetKey} state={state} label="二つの進行波の干渉で生じる定在波" height={420} mobileHeight={440}/><footer>同じ場所・同じ時刻の変位を足す。いつも打ち消し合う場所が節、大きく振動する場所が腹になる。</footer></section>;
}

export default function WavefrontRaysLesson(){
 const intro=[['owl','今日は、少し歴史から始めよう。望遠鏡や顕微鏡、レンズを使う道具が発達すると、光がどのように反射し、ガラスの中でどう曲がるのかを正確に知ることが重要になった。'],['owl','研究を重ねると、光の曲がり方には一定の規則があると分かった。これはスネルの法則と呼ばれている。'],['ryota','スネルの法則？ 何それ？'],['owl','それは後で学ぶから、今は気にするな。大切なのは、実験の結果から「光がどの向きへ曲がるか」を計算できる公式が作られたということだ。'],['ryota','公式を作れたなら、光の研究は終わりじゃないの？'],['owl','まだだ。計算できることと、なぜそうなるかを説明できることは違う。公式は使えても、なぜ光が曲がるのか、そもそも光とは何なのかは分からなかった。'],['ryota','僕は知ってるよ。光は波なんでしょ？　テレビでそんなこと言ってるの見たことある。'],['owl','アホか、テレビで聞きかじった知識を、さも自分で理解したかのように語るとは！　「光は波なんでしょ？」だと？　では、なぜ波だと言える？　何を根拠にそう判断した？　説明できないだろう！　答えを知っていることと、理解していることはまったく違うのだ！　当時の科学者たちは、光の正体を解き明かすために何百年も議論と実験を重ねてきた。その苦労も知らず、たった一言で分かった気になるな！　学ぶとは、誰かの答えを暗記することではない。なぜそうなるのかを自分の頭で考え、根拠をもって説明できるようになることだ！'],['ryota','...そこまで言わなくてもよくないですか？'],['owl','ニュートンをはじめ多くの研究者が光の正体を調べたが、考えは大きく二つに分かれた。光を小さな粒子の流れと考える「粒子説」と、空間を伝わる波と考える「波動説」だ。'],['ryota','どちらが正しいか、どうやって決めるの？　光なんて見えないし、わからなくない？'],['owl','そこで回折と干渉を光で観測できるかが重要になる。特に干渉では違いがはっきりする。粒子なら、正面から来た二つは衝突して進路を変える。しかし波なら、同じ場所で重なり合い、強め合ったり弱め合ったりした後も、それぞれ進み続ける。'],['ryota','光でも重なり合う干渉が見つかれば、光が波だという強い証拠になるんだね。'],['owl','その通りだ。まず粒子と波の違いを、動きで比べてみよう。']];
 const wavefrontTurns=[['owl','まずは池へ石を投げた場面を想像しろ。水面に丸い輪がいくつも広がっていくだろう。あの輪は、波の山が並んでいる場所で、実際に目で追うことができる。これが「波面」だ。'],['ryota','池に見える丸い輪そのものが、波面なんだ。'],['owl','そうだ。正確には、同じ位相で振動している点をつないだ線や面を波面という。水面波では、同じ瞬間の山をつないだ輪が分かりやすい例だ。'],['ryota','でも、輪を何本も描いて波全体を追うのは大変そうだね。'],['owl','そこで、波面の進む向きだけを一本の矢印で表す。これが「射線」だ。射線は実際に水面に描かれている線ではなく、人間が波の向きを扱いやすくするために考えた表し方だ。'],['ryota','実際に見える波面を、分かりやすい矢印に置き換えたわけか。'],['owl','その通り。射線は必ず波面に対して垂直になることを覚えておこう。下のアニメーションで、青い波面が動く向きと、オレンジの射線が一致することを確かめよう。']];
 const indexHistoryTurns=[['owl','まずは光の屈折から始めよう。光は真空中では秒速約30万kmで進む。水やガラスなどの中では、それより遅く進む。'],['ryota','昔の人は、光の速さが変わると分かって屈折の法則を作ったの？'],['owl','いや。先に分かったのは曲がり方の規則だ。入射角 [[i]] と屈折角 [[r]] を測ると、同じ二つの媒質なら [[sin i/sin r]] が一定になる。これがスネルの法則だ。つまり、光の正体が分からなくても、角度の法則は実験から見つけられた。'],['ryota','いや、sinとか急に出てきてもらっても困るんだけど。まあ、曲がる角度は計算できたけど、どうしてその式になるのかは分からなかったってこと？'],['owl','そうだ。そこで、光を波だと仮定し、物質によって進む速さが変わると考えると、屈折の法則を説明できたってわけだ。'],['ryota','光が波だと最初から知っていたのではなく、波のモデルで説明してみたら、実験で見つかっていた法則とうまく一致したんだね。'],['owl','そこが大切だ。物理学では、まず現象を観察し、それを説明するモデルを作り、モデルから導いた結果が実験と一致するか確かめる。屈折と波面は、その流れがよく見える題材なんだ。']];
 const indexDefinitionTurns=[['ryota','なるほど。それを波面で見ると、どうして進む向きまで曲がるの？'],['owl','斜めに入る波面では、片側が先に新しい媒質へ入る。その部分だけ先に速さが変わるので、波面が回転する。波面に垂直な進行方向も一緒に曲がるわけだ。'],['ryota','光の場合には絶対屈折率があるんだよね。でも、そもそも屈折率って物質だけで決まる性質なの？ それとも波自体が持っているもの？'],['owl','どちらか一方だけの性質ではない。「ある波が、ある媒質の中をどの速さで進むか」を表す量だ。光なら、媒質の種類だけでなく光の色、つまり波長によっても屈折率は少し変わる。だから厳密には、波と媒質の組み合わせで決まる。'],['ryota','それなら、どうして光では「絶対」屈折率を作れるの？'],['owl','光には、真空中の速さ [[c]] という共通の基準があるからだ。そこで、真空中の速さ [[c]] を媒質中の速さ [[v]] で割り、[[n=c/v]] と定める。これが絶対屈折率だ。'],['ryota','水なら [[n≈1.33]] だから、水中の速さは真空中の [[1/1.33]] 倍ということか。'],['owl','そうだ。ただ、実際にガラスから水へ入る波を考えるなら、知りたいのは二つの媒質の速さの比だ。真空を毎回経由せず、媒質1に対する媒質2の相対屈折率を [[n_{12}=v_1/v_2]] と定める。'],['ryota','絶対屈折率が二つ分かっているなら、それからも出せる？'],['owl','出せる。[[n_{12}=n_2/n_1]] だ。絶対屈折率は真空という共通基準との比、相対屈折率は二つの媒質を直接比べた比だ。どちらも「境界の前後で速さが何倍変わるか」を見ている。'],['ryota','図を見ると、真空からガラスへ入ると遅くなり、ガラスから水へ入ると少し速くなるんだね。波面の間隔も変わっている。'],['owl','その通り。境界を越えても振動数は変わらないので、速さが変われば波長も変わる。屈折率は、その速さの変化を簡潔に表すための数なんだ。']];
 const boundaryTurns=[['ryota','境界に来た波は、全部が曲がって先へ進むの？'],['owl','一部は元の媒質へ戻り、一部は次の媒質へ進む。戻るのが反射、速さを変えて進むのが屈折だ。下のアニメーションでは両方を同時に描くぞ。'],['ryota','反射する波も、速さが変わったから向きが変わるの？'],['owl','そこは区別しろ。反射波は同じ媒質へ戻るので速さも波長も同じだ。屈折波だけが別の媒質へ入り、速さと波長を変える。振動数はどちらも波源が決めたまま変わらない。']];
 const diffractionTurns=[['ryota','射線だけで考えると、すき間を通った波はそのまま真っすぐ進みそうだね。'],['owl','しかし実際の波面は、すき間の向こう側へ扇形に広がる。これが回折だ。特に、すき間の幅が波長と同じくらいか、それより狭いと大きく回り込む。'],['ryota','波長に比べて広いすき間なら、光線みたいにほぼ直進して見えるのか。'],['owl','その通りだ。二つの幅を切り替えて、波面の広がり方を比べてみろ。']];
 const interferenceTurns=[['ryota','干渉は、前に定在波で出てきた気がする。'],['owl','定在波こそ、干渉が動いて見える好例だ。同じ振幅・振動数の波が反対向きに進み、各地点で変位を足し合わせると、進まない波形ができる。'],['ryota','波が止まったのではなく、二つの進行波が動き続けた結果なんだね。'],['owl','そうだ。強め合う場所と打ち消し合う場所が固定される。二つの波と合成波を同時に動かして確かめよう。']];
 return <section className="wavefront-page"><header className="wavefront-hero"><span>WAVEFRONTS & RAYS</span><h2>波面を使って、光の正体を追う。</h2></header><HistoricalOpticsHero/><section className="wavefront-step"><StepHeader number="1" kicker="THE QUESTION OF LIGHT" title="光は粒子か、波か">屈折の公式は見つかった。しかし、なぜ曲がるのか、光とは何かは分からなかった。</StepHeader><Dialogue turns={intro}/><ParticleWaveComparisonLab/><OpticsResearchFlow/></section><section className="wavefront-step alternate"><StepHeader number="2" kicker="WAVEFRONT & RAY" title="波面と射線で、波の進み方を追う">目で追える波面と、その進む向きを表す射線を対応させる。</StepHeader><Dialogue turns={wavefrontTurns}/><WavefrontLab/></section><section className="wavefront-step"><StepHeader number="3" kicker="REFRACTIVE INDEX" title="屈折率は、媒質中の速さを教える">曲がり方を測る法則が、波の速さを比べる数へつながった。</StepHeader><RefractionEverydayHero/><Dialogue turns={indexHistoryTurns}/><RefractionHistory/><Dialogue turns={indexDefinitionTurns}/><RefractiveIndexBoard/></section><section className="wavefront-step alternate"><StepHeader number="4" kicker="AT A BOUNDARY" title="反射は戻り、屈折は速さを変えて進む">境界へ斜めに到達する波面を動かして比べる。</StepHeader><Dialogue turns={boundaryTurns}/><BoundaryLab/></section><section className="wavefront-step"><StepHeader number="5" kicker="AROUND AN EDGE" title="回折――波は、すき間の先へ回り込む">すき間と波長の比で、広がり方が変わる。</StepHeader><Dialogue turns={diffractionTurns}/><DiffractionLab/></section><section className="wavefront-step alternate"><StepHeader number="6" kicker="SUPERPOSITION" title="干渉――二つの波が、同じ場所で足し合わされる">二つの進行波から定在波が生まれる過程を見る。</StepHeader><Dialogue turns={interferenceTurns}/><InterferenceLab/></section><div className="wavefront-takeaway"><Waves size={29}/><div><small>四つの現象を、波面でつなぐ</small><strong>反射は戻る。屈折は速さが変わる。回折は広がる。干渉は重なる。</strong></div></div></section>;
}
