import React,{useCallback,useEffect,useMemo,useRef,useState} from 'react';
import {Gauge,MoveRight,Pause,Play,RotateCcw,Waves} from 'lucide-react';
import MathFormula from './MathFormula';
import SotaCharacter from './SotaCharacter';
import earlyOpticsResearchImage from './assets/waves/early-optics-research-ai.png';
import refractionPencilPlasticImage from './assets/waves/refraction-pencil-plastic-ai-v3.png';
import refractionWavefrontRayImage from './assets/waves/refraction-wavefront-ray-ai.png';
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

function drawBoundary(ctx,w,h,time,{n2,incidentAngle,mode='refraction',paused=false}){
 ctx.fillStyle='#f8fcfd';ctx.fillRect(0,0,w,h);
 const by=h*.55,bx=w*.5,i=incidentAngle*Math.PI/180,r=Math.asin(Math.sin(i)/n2),dI={x:Math.sin(i),y:Math.cos(i)},dR={x:Math.sin(i),y:-Math.cos(i)},dT={x:Math.sin(r),y:Math.cos(r)};
 ctx.fillStyle='#eef7fa';ctx.fillRect(0,0,w,by);ctx.fillStyle='#dceef4';ctx.fillRect(0,by,w,h-by);ctx.strokeStyle='#6092a6';ctx.lineWidth=2.4;ctx.beginPath();ctx.moveTo(0,by);ctx.lineTo(w,by);ctx.stroke();ctx.setLineDash([7,7]);ctx.strokeStyle='#8aa9b5';ctx.lineWidth=1.8;ctx.beginPath();ctx.moveTo(bx,34);ctx.lineTo(bx,h-30);ctx.stroke();ctx.setLineDash([]);

 const speed1=Math.max(58,Math.min(82,w*.085)),particleCount=w<680?11:15,frontHalf=Math.min(w*.105,68),frontCenterY=Math.max(105,h*.34),frontCenterX=bx-(by-frontCenterY)*Math.tan(i),pI={x:Math.cos(i),y:-Math.sin(i)},frontGap=52/Math.max(dI.y,.42),phaseTravel=(time*speed1)%frontGap;
 const particles=Array.from({length:particleCount},(_,index)=>{
  const offset=-frontHalf+frontHalf*2*index/(particleCount-1),start={x:frontCenterX+pI.x*offset,y:frontCenterY+pI.y*offset},hitDistance=(by-start.y)/dI.y,hit={x:start.x+dI.x*hitDistance,y:by};
  const positionAt=distance=>{
   if(distance<=hitDistance)return{x:start.x+dI.x*distance,y:start.y+dI.y*distance,after:false};
   const afterDistance=distance-hitDistance,direction=mode==='reflection'?dR:dT,mediumDistance=mode==='reflection'?afterDistance:afterDistance/n2;
   return{x:hit.x+direction.x*mediumDistance,y:hit.y+direction.y*mediumDistance,after:true};
  };
  return{hit,hitDistance,positionAt};
 });

 ctx.save();ctx.globalAlpha=.22;[-.72,0,.72].forEach(ratio=>{
  const offset=frontHalf*ratio,start={x:frontCenterX+pI.x*offset,y:frontCenterY+pI.y*offset},hitDistance=(by-start.y)/dI.y,hit={x:start.x+dI.x*hitDistance,y:by},incomingLength=Math.max(95,Math.min(230,hitDistance+70)),outgoingDirection=mode==='reflection'?dR:dT,outgoingLength=Math.min(245,w*.27),source={x:hit.x-dI.x*incomingLength,y:hit.y-dI.y*incomingLength},target={x:hit.x+outgoingDirection.x*outgoingLength,y:hit.y+outgoingDirection.y*outgoingLength};
  arrow(ctx,source.x,source.y,hit.x,hit.y,'#315f72',1.7);arrow(ctx,hit.x,hit.y,target.x,target.y,mode==='reflection'?'#647f8e':'#286f8a',1.8);
 });ctx.restore();

 const fronts=Array.from({length:18},(_,index)=>phaseTravel+(index-6)*frontGap)
  .map((frontTravel,index)=>({index,frontTravel,positions:particles.map(({positionAt})=>positionAt(frontTravel))}))
  .filter(({positions})=>positions.some(point=>point.x>-65&&point.x<w+65&&point.y>-65&&point.y<h+65));
 const middleIndex=Math.floor(particleCount/2),frontCenter=front=>front.positions[middleIndex];
 const focusCycle=Math.floor(time*speed1/frontGap)%6,focusIndex=5+focusCycle,focusPair=fronts.filter(front=>front.index===focusIndex||front.index===focusIndex+1);
 const focusStage=focusPair.length===2&&focusPair.every(front=>front.positions.every(point=>!point.after))?'incoming':focusPair.length===2&&focusPair.every(front=>front.positions.every(point=>point.after))?'outgoing':'transition';
 ctx.save();fronts.forEach(({frontTravel,positions})=>{
  ctx.globalAlpha=.82;ctx.strokeStyle='#456f7f';ctx.lineWidth=2.2;ctx.lineJoin='round';ctx.beginPath();positions.forEach((point,pointIndex)=>{if(pointIndex===0)ctx.moveTo(point.x,point.y);else ctx.lineTo(point.x,point.y)});ctx.stroke();
  const first=positions[0],second=positions[1],last=positions.at(-1),beforeLast=positions.at(-2),extension=42,firstLength=Math.max(1,Math.hypot(first.x-second.x,first.y-second.y)),lastLength=Math.max(1,Math.hypot(last.x-beforeLast.x,last.y-beforeLast.y));
  ctx.globalAlpha=.5;ctx.setLineDash([7,6]);ctx.beginPath();ctx.moveTo(first.x,first.y);ctx.lineTo(first.x+(first.x-second.x)/firstLength*extension,first.y+(first.y-second.y)/firstLength*extension);ctx.moveTo(last.x,last.y);ctx.lineTo(last.x+(last.x-beforeLast.x)/lastLength*extension,last.y+(last.y-beforeLast.y)/lastLength*extension);ctx.stroke();ctx.setLineDash([]);
  particles.forEach(({hitDistance,positionAt},particleIndex)=>{
   const current=positions[particleIndex],trailOne=positionAt(frontTravel-12),trailTwo=positionAt(frontTravel-24),color=!current.after?'#d47e2d':mode==='reflection'?'#6f8da0':'#2f7894';
   [trailTwo,trailOne].forEach((point,trailIndex)=>{ctx.globalAlpha=trailIndex===0?.08:.15;ctx.fillStyle=color;ctx.beginPath();ctx.arc(point.x,point.y,trailIndex===0?2.4:3.1,0,Math.PI*2);ctx.fill()});
   ctx.globalAlpha=.92;ctx.fillStyle=color;ctx.beginPath();ctx.arc(current.x,current.y,4.9,0,Math.PI*2);ctx.fill();ctx.strokeStyle='#fff';ctx.lineWidth=1.4;ctx.stroke();
   if(Math.abs(frontTravel-hitDistance)<9){ctx.strokeStyle='#f3b35f';ctx.lineWidth=2;ctx.beginPath();ctx.arc(current.x,current.y,8.5,0,Math.PI*2);ctx.stroke()}
  });
 });

 const markWavelength=(pair,label,color)=>{
  if(pair.length<2)return;
  const [a,b]=pair.map(frontCenter).sort((pointA,pointB)=>pointA.y-pointB.y),dx=b.x-a.x,dy=b.y-a.y,length=Math.hypot(dx,dy);if(length<14)return;
  const ux=dx/length,uy=dy/length,sideX=-uy,sideY=ux,offset=w<680?17:23,x1=a.x+sideX*offset,y1=a.y+sideY*offset,x2=b.x+sideX*offset,y2=b.y+sideY*offset,head=6;
  ctx.globalAlpha=1;ctx.strokeStyle=color;ctx.fillStyle=color;ctx.lineWidth=2.2;ctx.beginPath();ctx.moveTo(x1,y1);ctx.lineTo(x2,y2);ctx.stroke();
  [[x1,y1,1],[x2,y2,-1]].forEach(([x,y,direction])=>{ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x+ux*head*direction+sideX*head*.65,y+uy*head*direction+sideY*head*.65);ctx.moveTo(x,y);ctx.lineTo(x+ux*head*direction-sideX*head*.65,y+uy*head*direction-sideY*head*.65);ctx.stroke()});
  ctx.font=`800 ${w<680?12:14}px "Noto Sans JP"`;ctx.fillText(label,(x1+x2)/2+sideX*10-8,(y1+y2)/2+sideY*10+5);
 };
 if(focusStage==='incoming')markWavelength(focusPair,'λ₁','#b9651e');
 if(focusStage==='outgoing')markWavelength(focusPair,'λ₂',mode==='reflection'?'#667f8d':'#176d8c');

 ctx.restore();

 if(paused){
  const outgoing=mode==='reflection'?dR:dT,outgoingAngle=mode==='reflection'?i:r,rayLength=Math.min(155,w*.24),arcRadius=w<680?38:48,incidentColor='#b9651e',outgoingColor=mode==='reflection'?'#667f8d':'#176d8c';
  ctx.save();ctx.globalAlpha=.96;arrow(ctx,bx-dI.x*rayLength,by-dI.y*rayLength,bx,by,incidentColor,3.3);arrow(ctx,bx,by,bx+outgoing.x*rayLength,by+outgoing.y*rayLength,outgoingColor,3.3);
  ctx.setLineDash([5,5]);ctx.strokeStyle='#547684';ctx.lineWidth=2.2;ctx.beginPath();ctx.moveTo(bx,by-rayLength*.82);ctx.lineTo(bx,by+rayLength*.82);ctx.stroke();ctx.setLineDash([]);
  const drawAngle=(start,end,color,text)=>{ctx.strokeStyle=color;ctx.lineWidth=3;ctx.beginPath();ctx.arc(bx,by,arcRadius,start,end);ctx.stroke();const middle=(start+end)/2,labelRadius=arcRadius+30,labelX=bx+Math.cos(middle)*labelRadius,labelY=by+Math.sin(middle)*labelRadius;ctx.font=`900 ${w<680?11:13}px "Noto Sans JP"`;const metrics=ctx.measureText(text),padX=8;ctx.fillStyle='rgba(255,255,255,.94)';ctx.strokeStyle=color;ctx.lineWidth=1.4;ctx.beginPath();ctx.roundRect(labelX-metrics.width/2-padX,labelY-14,metrics.width+padX*2,27,9);ctx.fill();ctx.stroke();ctx.fillStyle=color;ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(text,labelX,labelY);ctx.textAlign='start';ctx.textBaseline='alphabetic'};
  drawAngle(-Math.PI/2-i,-Math.PI/2,incidentColor,`入射角 i = ${incidentAngle.toFixed(0)}°`);

  if(mode==='reflection')drawAngle
  (-Math.PI/2,-Math.PI/2+i,outgoingColor,`反射角 i′ = ${incidentAngle.toFixed(0)}°`);

  else drawAngle(Math.PI/2-r,Math.PI/2,outgoingColor,`屈折角 r = ${(r*180/Math.PI).toFixed(1)}°`);
  ctx.restore();
 }

 ctx.fillStyle='#315f72';ctx.font='700 12px "Noto Sans JP"';ctx.fillText('媒質1　n₁ = 1.00　速さ v₁ = c',18,25);if(mode==='refraction')ctx.fillText(`媒質2　n₂ = ${n2.toFixed(2)}　速さ v₂ = ${(1/n2).toFixed(2)}c`,18,by+25);else ctx.fillText('境界の下側へは進まず、媒質1へ戻る',18,by+25);
 ctx.fillStyle='#607d89';ctx.font='700 10px "Noto Sans JP"';ctx.fillText('法線',bx+8,45);ctx.fillStyle=mode==='reflection'?'#667f8d':'#286f8a';ctx.font='800 12px "Noto Sans JP"';ctx.fillText(mode==='reflection'?'境界へ着いた点から順に反射する':`境界へ着いた点から速さが ${Math.round(100/n2)}% になる`,Math.max(18,w-285),by+25);
 ctx.fillStyle='#6a818a';ctx.font='700 11px "Noto Sans JP"';ctx.fillText('丸と結ぶ線が波面。薄い矢印は波面に垂直な射線。',18,h-16);
}

function drawDiffraction(ctx,w,h,time,{opening}){
 ctx.fillStyle='#f7fcfd';ctx.fillRect(0,0,w,h);
 const wallX=w*.38,cy=h*.55,lambda=Math.max(38,Math.min(50,w*.055)),ratio=opening==='narrow'?1:4,gap=lambda*ratio,halfGap=gap/2,phase=(time*38)%lambda;
 ctx.fillStyle='#d8e6ea';ctx.fillRect(wallX-7,0,14,cy-halfGap);ctx.fillRect(wallX-7,cy+halfGap,14,h-cy-halfGap);ctx.fillStyle='#315f72';ctx.font='800 12px "Noto Sans JP"';ctx.fillText('入射する平面波',18,24);

 ctx.save();ctx.beginPath();ctx.rect(0,0,wallX-8,h);ctx.clip();for(let index=0;index<9;index++){const x=wallX-lambda+phase-index*lambda;ctx.strokeStyle='#4b95af';ctx.lineWidth=2.7;ctx.beginPath();ctx.moveTo(x,38);ctx.lineTo(x,h-45);ctx.stroke()}ctx.restore();arrow(ctx,28,h-48,wallX-28,h-48,'#d37d2d',2);

 const doubleArrow=(x1,y1,x2,y2,color,label,labelX,labelY)=>{const dx=x2-x1,dy=y2-y1,length=Math.max(1,Math.hypot(dx,dy)),ux=dx/length,uy=dy/length,sx=-uy,sy=ux,head=5;ctx.strokeStyle=color;ctx.fillStyle=color;ctx.lineWidth=1.8;ctx.beginPath();ctx.moveTo(x1,y1);ctx.lineTo(x2,y2);ctx.stroke();[[x1,y1,1],[x2,y2,-1]].forEach(([x,y,direction])=>{ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x+ux*head*direction+sx*head*.65,y+uy*head*direction+sy*head*.65);ctx.moveTo(x,y);ctx.lineTo(x+ux*head*direction-sx*head*.65,y+uy*head*direction-sy*head*.65);ctx.stroke()});ctx.font='800 12px "Noto Sans JP"';ctx.fillText(label,labelX,labelY)};
 doubleArrow(24,h-22,24+lambda,h-22,'#b86a27','波長 λ',31,h-29);doubleArrow(wallX-18,cy-halfGap,wallX-18,cy+halfGap,'#315f72','a',wallX-35,cy+4);

 const sourceCount=opening==='narrow'?3:9,pulse=.5+.5*Math.cos(phase/lambda*Math.PI*2);for(let index=0;index<sourceCount;index++){const y=sourceCount===1?cy:cy-halfGap+gap*index/(sourceCount-1);ctx.fillStyle=`rgba(212,126,45,${.55+.4*pulse})`;ctx.beginPath();ctx.arc(wallX+2,y,3.2+pulse*1.5,0,Math.PI*2);ctx.fill()}

 ctx.save();ctx.beginPath();ctx.rect(wallX+8,0,w-wallX-8,h);ctx.clip();const maxR=Math.hypot(w-wallX,h),edgeAngle=.34;for(let radius=phase;radius<maxR;radius+=lambda){if(radius<4)continue;ctx.strokeStyle='#337f9b';ctx.lineWidth=2.7;ctx.beginPath();if(opening==='narrow'){ctx.arc(wallX,cy,radius,-Math.PI/2,Math.PI/2)}else{ctx.arc(wallX,cy-halfGap,radius,-edgeAngle,0);ctx.lineTo(wallX+radius,cy+halfGap);ctx.arc(wallX,cy+halfGap,radius,0,edgeAngle)}ctx.stroke()}ctx.restore();

 if(opening==='wide'){ctx.setLineDash([6,7]);ctx.strokeStyle='#9eb7c1';ctx.lineWidth=1.4;ctx.beginPath();ctx.moveTo(wallX,cy-halfGap);ctx.lineTo(w,cy-halfGap);ctx.moveTo(wallX,cy+halfGap);ctx.lineTo(w,cy+halfGap);ctx.stroke();ctx.setLineDash([])}

 const noteWidth=w<680?205:260,noteX=w-noteWidth-14,noteHeight=opening==='narrow'?64:78;ctx.fillStyle='#fffffff2';ctx.strokeStyle='#bdd3dc';ctx.lineWidth=1.5;ctx.beginPath();ctx.roundRect(noteX,12,noteWidth,noteHeight,12);ctx.fill();ctx.stroke();ctx.fillStyle='#315f72';ctx.font=`900 ${w<680?11:13}px "Noto Sans JP"`;ctx.fillText(opening==='narrow'?'狭いすき間：a = λ':'広いすき間：a = 4λ',noteX+12,34);ctx.fillStyle='#b86a27';ctx.font=`800 ${w<680?10:12}px "Noto Sans JP"`;if(opening==='narrow'){ctx.fillText('すき間全体から半円状に広がる',noteX+12,55)}else{ctx.fillText('中央：平面波のまま直進',noteX+12,55);ctx.fillText('端：少しだけ回り込む',noteX+12,73)}

 ctx.fillStyle='#5b7884';ctx.font='800 11px "Noto Sans JP"';ctx.fillText(opening==='narrow'?'すき間全体で大きく回折する':'中央は直進し、端付近だけが回折する',Math.max(wallX+18,w-245),h-17);
}

function drawInterference(ctx,w,h,time,{showComponents=true,showSum=true}={}){
 ctx.fillStyle='#f8fcfd';ctx.fillRect(0,0,w,h);
 const left=w<680?34:58,right=w-(w<680?18:32),plotW=right-left,mid=h*.58,amplitude=Math.min(48,h*.14),k=Math.PI*4,start=.18,travelSpeed=(1-start)/6,travel=start+travelSpeed*time,progress=Math.max(0,Math.min(1,(travel-start)/(1-start))),frontR=Math.min(travel,1),frontL=Math.max(1-travel,0);
 const rightWave=u=>Math.sin(k*(u-travel)),leftWave=u=>Math.sin(k*(u-1+travel)),sumWave=u=>(u<=frontR?rightWave(u):0)+(u>=frontL?leftWave(u):0);
 const stage=progress<.39?0:progress<.93?1:2,stageLabels=['1　まだ重ならない','2　重なる範囲が広がる','3　定在波が完成'];

 ctx.fillStyle='#e8f2f6';ctx.fillRect(0,0,w,54);stageLabels.forEach((label,index)=>{const boxW=(w-24)/3,x=8+boxW*index;ctx.fillStyle=index===stage?'#fff3df':'#f7fbfc';ctx.strokeStyle=index===stage?'#d98736':'#cbdde4';ctx.lineWidth=index===stage?2:1;ctx.beginPath();ctx.roundRect(x,10,boxW-8,34,10);ctx.fill();ctx.stroke();ctx.fillStyle=index===stage?'#a95f1e':'#69828d';ctx.font=`${index===stage?'900':'750'} ${w<680?9:11}px "Noto Sans JP"`;ctx.textAlign='center';ctx.fillText(label,x+(boxW-8)/2,32)});ctx.textAlign='start';

 if(frontR>frontL){ctx.fillStyle='rgba(80,145,119,.09)';ctx.fillRect(left+plotW*frontL,66,plotW*(frontR-frontL),h-92);ctx.fillStyle='#4d816d';ctx.font='800 10px "Noto Sans JP"';ctx.textAlign='center';ctx.fillText('2つの波が重なっている範囲',left+plotW*(frontL+frontR)/2,82);ctx.textAlign='start'}
 ctx.strokeStyle='#9bb5c0';ctx.lineWidth=1.4;ctx.beginPath();ctx.moveTo(left,mid);ctx.lineTo(right,mid);ctx.stroke();ctx.fillStyle='#53727f';ctx.font='800 12px "Noto Sans JP"';ctx.fillText('変位 y',left,mid-amplitude*2.15);ctx.fillText('位置 x',right-31,mid+22);

 const drawCurve=(fn,isActive,color,lineWidth)=>{ctx.strokeStyle=color;ctx.lineWidth=lineWidth;ctx.lineJoin='round';ctx.beginPath();let drawing=false;for(let sample=0;sample<=600;sample++){const u=sample/600,active=isActive(u);if(!active){drawing=false;continue}const x=left+plotW*u,y=mid-amplitude*fn(u);if(!drawing){ctx.moveTo(x,y);drawing=true}else ctx.lineTo(x,y)}ctx.stroke()};
 if(showComponents){drawCurve(rightWave,u=>u<=frontR,'rgba(48,139,174,.82)',2.5);drawCurve(leftWave,u=>u>=frontL,'rgba(218,126,45,.82)',2.5)}
 if(showSum)drawCurve(sumWave,u=>u<=frontR||u>=frontL,'#2f6553',4);

 if(showComponents){if(travel<1){ctx.fillStyle='#328baa';ctx.beginPath();ctx.arc(left+plotW*frontR,mid,5,0,Math.PI*2);ctx.fill();ctx.fillStyle='#d97e2d';ctx.beginPath();ctx.arc(left+plotW*frontL,mid,5,0,Math.PI*2);ctx.fill()}arrow(ctx,left+12,mid-amplitude*1.75,left+54,mid-amplitude*1.75,'#328baa',2);arrow(ctx,right-12,mid-amplitude*1.45,right-54,mid-amplitude*1.45,'#d97e2d',2)}

 if(showSum&&progress>.72){ctx.setLineDash([4,5]);for(let node=0;node<=4;node++){const x=left+plotW*node/4;ctx.strokeStyle='rgba(91,123,135,.45)';ctx.lineWidth=1.2;ctx.beginPath();ctx.moveTo(x,mid-amplitude*2.05);ctx.lineTo(x,mid+amplitude*2.05);ctx.stroke()}ctx.setLineDash([]);ctx.fillStyle='#617b86';ctx.font='800 10px "Noto Sans JP"';ctx.fillText('点線：定在波の節（常に変位0）',left,h-12)}

 const legendY=64;ctx.font=`800 ${w<680?9:11}px "Noto Sans JP"`;if(showComponents){ctx.fillStyle='#328baa';ctx.fillText('右向き',left,legendY);ctx.fillStyle='#d97e2d';ctx.fillText('左向き',left+(w<680?50:65),legendY)}if(showSum){ctx.fillStyle='#2f6553';ctx.fillText('重ね合わせ',left+(w<680?100:140),legendY)}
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
 segments.forEach((item,index)=>{ctx.fillStyle=item.fill;ctx.fillRect(item.x0,top,item.x1-item.x0,bottom-top);ctx.strokeStyle='#a9c8d4';ctx.lineWidth=1.5;ctx.strokeRect(item.x0,top,item.x1-item.x0,bottom-top);ctx.fillStyle='#315f72';ctx.font='800 15px "Noto Sans JP"';ctx.fillText(item.name,item.x0+13,top+24);ctx.font='700 11px "Noto Sans JP"';ctx.fillStyle='#587783';ctx.fillText(`n = ${item.n.toFixed(2)}`,item.x0+13,top+43);ctx.fillStyle='#b86827';ctx.font='800 11px "Noto Sans JP"';ctx.fillText(item.speed,item.x0+13,bottom-14);const arrowLength=Math.min((item.x1-item.x0)-32,90/item.n);arrow(ctx,item.x0+16,top+66,item.x0+16+arrowLength,top+66,'#d47e2d',2.6);if(index>0){ctx.fillStyle='#315f72';ctx.font='700 10px "Noto Sans JP"';
}});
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
 useEffect(()=>{const canvas=canvasRef.current;if(!canvas)return undefined;const ctx=canvas.getContext('2d');let frame,last=performance.now(),width=0,canvasHeight=0,completed=false;const render=()=>{if(kind==='fronts')drawWavefrontOverview(ctx,width,canvasHeight,timeRef.current);if(kind==='boundary')drawBoundary(ctx,width,canvasHeight,timeRef.current,state);if(kind==='diffraction')drawDiffraction(ctx,width,canvasHeight,timeRef.current,state);if(kind==='interference')drawInterference(ctx,width,canvasHeight,timeRef.current,state);if(kind==='mediaSpeed')drawMediaSpeed(ctx,width,canvasHeight,timeRef.current);if(kind==='particleWave')drawParticleWaveComparison(ctx,width,canvasHeight,timeRef.current,state)};const resize=()=>{const box=canvas.getBoundingClientRect(),ratio=Math.min(window.devicePixelRatio||1,2);width=Math.max(300,box.width);const target=width<680?mobileHeight:height;if(Math.abs(box.height-target)>1)canvas.style.height=`${target}px`;canvasHeight=target;canvas.width=Math.round(width*ratio);canvas.height=Math.round(canvasHeight*ratio);ctx.setTransform(ratio,0,0,ratio,0,0);render()};const tick=now=>{const delta=Math.min((now-last)/1000,.04);last=now;if(running)timeRef.current+=delta*speed;if(duration&&timeRef.current>=duration){timeRef.current=duration;render();if(!completed){completed=true;onComplete?.()}return}render();if(running)frame=requestAnimationFrame(tick)};const observer=new ResizeObserver(resize);observer.observe(canvas);resize();if(running)frame=requestAnimationFrame(tick);return()=>{observer.disconnect();cancelAnimationFrame(frame)}},[kind,running,speed,resetKey,state,height,mobileHeight,duration,onComplete]);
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
    <div className="refraction-picture">
     <img src={refractionWavefrontRayImage} alt="空気からガラスへ斜めに進み、境界で屈折するオレンジの射線と、それに垂直な青い波面"/>
     <svg viewBox="0 0 1672 941" role="img" aria-label="波面、射線、法線、入射角、屈折角の位置を示す説明">
      <line x1="900" y1="55" x2="900" y2="895" className="picture-normal"/>
      <path d="M900 352 A110 110 0 0 0 801 413" className="picture-angle"/>
      <path d="M900 572 A110 110 0 0 0 975 562" className="picture-angle"/>
      <g className="picture-chip medium-one"><rect x="4" y="34" width="300" height="64" rx="26"/><text x="159" y="76">空気　速さ v₁</text></g>
      <g className="picture-chip medium-two"><rect x="4" y="505" width="420" height="64" rx="26"/><text x="209" y="547">ガラス　速さ v₂＜v₁</text></g>
      <g className="picture-chip normal-chip"><rect x="928" y="66" width="142" height="60" rx="24"/><text x="999" y="106">法線</text></g>
      <g className="picture-chip front-chip"><rect x="206" y="345" width="160" height="60" rx="24"/><text x="286" y="390">波面</text><line x1="370" y1="353" x2="410" y2="325"/></g>
      <g className="picture-chip ray-chip"><rect x="535" y="125" width="210" height="60" rx="24"/><text x="640" y="165">射線（光）</text><line x1="690" y1="185" x2="705" y2="355"/></g>
      <g className="picture-angle-label incident"><rect x="780" y="265" width="200" height="58" rx="23"/><text x="883" y="308">入射角 i</text></g>
      <g className="picture-angle-label refracted"><rect x="940" y="595" width="200" height="58" rx="23"/><text x="1043" y="638">屈折角 r</text></g>
     </svg>
    </div>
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
 return <section className="refractive-index-board"><header><Gauge size={28}/><div><span>REFRACTIVE INDEX</span><h4>絶対屈折率と相対屈折率を、基準の違いから理解する</h4></div></header><div className="index-main"><div><small>真空を共通の基準にする</small><b className="index-kind">絶対屈折率</b><MathFormula expression="n=c/v" display/><p><MathFormula expression="c"/>：真空中の光速　／　<MathFormula expression="v"/>：媒質中の光速</p></div><MoveRight/><div><small>媒質1と媒質2を直接比べる</small><b className="index-kind">媒質1に対する媒質2の相対屈折率</b><MathFormula expression="n_{12}=v_1/v_2=n_2/n_1" display/><p><MathFormula expression="n_{12}"/> が大きいほど、媒質2では媒質1よりゆっくり進む。</p></div></div><MediaSpeedLab/><div className="relative-index-pairs"><article><span>真空（媒質1）→ ガラス（媒質2）</span><MathFormula expression="n_{12}=c/v_2=1.50" display/></article><article><span>ガラス（媒質2）→ 水（媒質3）</span><MathFormula expression="n_{23}=v_2/v_3=\frac{1.33}{1.50}≈0.89" display/></article></div><div className="relative-index-example"><span>相対屈折率が表すこと</span><MathFormula expression="n_{12}=v_1/v_2=n_2/n_1" display/><p>真空を毎回基準にしなくても、境界の前後で速さが何倍変わったかを直接表せる。</p></div><footer><strong>境界を越えても振動数 <MathFormula expression="f"/> は変わらない。</strong><span>したがって <MathFormula expression="v=fλ"/> より、速さが小さくなると波長も短くなる。</span></footer></section>;
}

function MediaSpeedLab(){
 const [running,setRunning]=useState(true),[speed,setSpeed]=useState(1),[resetKey,setResetKey]=useState(0),state=useMemo(()=>({}),[]);
 return <div className="media-speed-lab"><div className="media-speed-toolbar"><div><span>WAVE SPEED THROUGH MEDIA</span><b>境界を越えると、波面の進む速さが変わる</b></div><LabControls running={running} setRunning={setRunning} speed={speed} setSpeed={setSpeed} onReset={()=>{setRunning(false);setResetKey(value=>value+1)}}/></div><MotionCanvas kind="mediaSpeed" running={running} speed={speed} resetKey={resetKey} state={state} label="真空、ガラス、水を進む光の波面と速さ" height={300} mobileHeight={360}/></div>;
}

function BoundaryLab(){
 const angle=50,fixedSpeed=1.125,[running,setRunning]=useState(true),[resetKey,setResetKey]=useState(0),[n2,setN2]=useState(1.5),[mode,setMode]=useState('refraction');const state=useMemo(()=>({n2,incidentAngle:angle,mode,paused:!running}),[n2,mode,running]),refraction=Math.asin(Math.sin(angle*Math.PI/180)/n2)*180/Math.PI;
 const restart=()=>{setResetKey(value=>value+1);setRunning(true)};
 const selectMode=value=>{setMode(value);restart()};
 const changeMedium=value=>{setN2(value);restart()};
 return <section className="wavefront-lab boundary-lab"><header><div><span>REFLECTION & REFRACTION</span><b>連続する波面が、境界へ着いた部分から向きを変える</b></div></header><div className="boundary-toolbar"><div className="boundary-actions"><nav className="boundary-mode segmented" aria-label="境界で起こる現象"><button type="button" className={mode==='refraction'?'selected':''} onClick={()=>selectMode('refraction')}>屈折</button><button type="button" className={mode==='reflection'?'selected':''} onClick={()=>selectMode('reflection')}>反射</button></nav><button className="boundary-play" type="button" onClick={()=>setRunning(value=>!value)}>{running?<Pause size={17}/>:<Play size={17}/>} {running?'一時停止':'再生'}</button></div><label className={mode==='reflection'?'is-disabled':''}>媒質2<select value={n2} disabled={mode==='reflection'} onChange={event=>changeMedium(Number(event.target.value))}><option value="1.33">水 n=1.33</option><option value="1.5">ガラス n=1.50</option><option value="2">高屈折率 n=2.00</option></select></label><div className="boundary-angle-pair"><div><span>入射角</span><b>50°</b></div><div><span>{mode==='reflection'?'反射角':'屈折角'}</span><b>{mode==='reflection'?angle:refraction.toFixed(1)}°</b></div></div></div><MotionCanvas kind="boundary" running={running} speed={fixedSpeed} resetKey={resetKey} state={state} label={`境界へ連続して到着し、${mode==='reflection'?'反射':'屈折'}する複数の波面`} height={390} mobileHeight={430}/><footer className={`boundary-laws ${mode}`}><article className={mode==='reflection'?'active':''}><small>反射の法則</small><div className="boundary-law-formulas"><MathFormula expression="i=i'" display/></div><p>入射角 ＝ 反射角</p></article><article className={mode==='refraction'?'active':''}><small>スネルの法則</small><div className="boundary-law-formulas snell"><MathFormula expression="\frac{\sin i}{\sin r}=\frac{v_1}{v_2}=\frac{n_2}{n_1}" display/><span>変形すると</span><MathFormula expression="n_1\sin i=n_2\sin r" display/></div><p>速さ・屈折率・角度の関係</p></article></footer></section>;
}

function DiffractionLab(){
 const [running,setRunning]=useState(true),[resetKey,setResetKey]=useState(0),[opening,setOpening]=useState('narrow');
 const state=useMemo(()=>({opening}),[opening]);
 const selectOpening=value=>{setOpening(value);setResetKey(key=>key+1);setRunning(true)};
 return <section className="wavefront-lab diffraction-lab"><header><div><span>DIFFRACTION</span><b>すき間の幅で、波面の回り込み方を比べる</b></div><div className="wavefront-controls"><div className="segmented"><button type="button" className={opening==='narrow'?'selected':''} onClick={()=>selectOpening('narrow')}>狭い</button><button type="button" className={opening==='wide'?'selected':''} onClick={()=>selectOpening('wide')}>広い</button></div><button type="button" onClick={()=>setRunning(value=>!value)}>{running?<Pause size={17}/>:<Play size={17}/>} {running?'一時停止':'再生'}</button></div></header><MotionCanvas kind="diffraction" running={running} speed={1} resetKey={resetKey} state={state} label="狭いすき間では半円状に、広いすき間では中央が平面のまま端だけが曲がる回折波面" height={360} mobileHeight={400}/></section>;
}

function InterferenceLab(){
 const [running,setRunning]=useState(true),[resetKey,setResetKey]=useState(0),[showComponents,setShowComponents]=useState(true),[showSum,setShowSum]=useState(true);
 const state=useMemo(()=>({showComponents,showSum}),[showComponents,showSum]);
 const replay=()=>{setResetKey(value=>value+1);setRunning(true)};
 return <section className="wavefront-lab interference-lab"><header><div><span>INTERFERENCE → STANDING WAVE</span><b>二つの進行波が出会い、定在波になるまでを同じ座標で見る</b></div><div className="interference-controls"><label><input type="checkbox" checked={showComponents} onChange={event=>setShowComponents(event.target.checked)}/><i className="component-swatch"/>2つの進行波</label><label><input type="checkbox" checked={showSum} onChange={event=>setShowSum(event.target.checked)}/><i className="sum-swatch"/>重ね合わせ</label><button type="button" onClick={()=>setRunning(value=>!value)}>{running?<Pause size={17}/>:<Play size={17}/>} {running?'一時停止':'再生'}</button><button type="button" onClick={replay}><RotateCcw size={17}/>もう一度</button></div></header><MotionCanvas kind="interference" running={running} speed={1} resetKey={resetKey} state={state} label="離れていた二つの進行波が中央で重なり、重なる範囲を広げて定在波になる様子" height={420} mobileHeight={460}/><footer className="interference-law"><MathFormula expression="y=y_{→}+y_{←}" display/><p>同じ位置・同じ時刻の変位を足す。完全に重なると、節の位置が動かない定在波になる。</p></footer></section>;
}

export default function WavefrontRaysLesson(){
 const intro=[['owl','今日は、少し歴史から始めよう。望遠鏡や顕微鏡、レンズを使う道具が発達すると、光がどのように反射し、ガラスの中でどう曲がるのかを正確に知ることが重要になった。'],['owl','研究を重ねると、光の曲がり方には一定の規則があると分かった。これはスネルの法則と呼ばれている。'],['ryota','スネルの法則？ 何それ？'],['owl','それは後で学ぶから、今は気にするな。大切なのは、実験の結果から「光がどの向きへ曲がるか」を計算できる公式が作られたということだ。'],['ryota','公式を作れたなら、光の研究は終わりじゃないの？'],['owl','まだだ。計算できることと、なぜそうなるかを説明できることは違う。公式は使えても、なぜ光が曲がるのか、そもそも光とは何なのかは分からなかった。'],['ryota','僕は知ってるよ。光は波なんでしょ？　テレビでそんなこと言ってるの見たことある。'],['owl','アホか、テレビで聞きかじった知識を、さも自分で理解したかのように語るとは！　「光は波なんでしょ？」だと？　では、なぜ波だと言える？　何を根拠にそう判断した？　説明できないだろう！　答えを知っていることと、理解していることはまったく違うのだ！　当時の科学者たちは、光の正体を解き明かすために何百年も議論と実験を重ねてきた。その苦労も知らず、たった一言で分かった気になるな！　学ぶとは、誰かの答えを暗記することではない。なぜそうなるのかを自分の頭で考え、根拠をもって説明できるようになることだ！'],['ryota','...そこまで言わなくてもよくないですか？'],['owl','ニュートンをはじめ多くの研究者が光の正体を調べたが、考えは大きく二つに分かれた。光を小さな粒子の流れと考える「粒子説」と、空間を伝わる波と考える「波動説」だ。'],['ryota','どちらが正しいか、どうやって決めるの？　光なんて見えないし、わからなくない？'],['owl','そこで「干渉」という現象を光で観測できるかが重要になる。粒子なら、正面から来た二つは「衝突」して進路を変える。しかし波なら同じ場所で重なり合うことができる。その際、２つの波が強め合ったり弱め合ったりする。これを「干渉」という。'],
 ['ryota','２つのスピーカーで音が大きくなる、みたいなこと？'],
 ['owl','そのとおり。これが「粒子」と「波」の大きな違いだ。']];

 const wavefrontTurns=[['owl','まずは池へ石を投げた場面を想像しろ。水面に丸い輪がいくつも広がっていくだろう。あの輪は、波の山が並んでいる場所で、実際に目で追うことができる。これが「波面」だ。'],['ryota','池に見える丸い輪そのものが、波面なんだ。'],['owl','そうだ。正確には、同じ位相で振動している点をつないだ線や面を波面という。水面波では、同じ瞬間の山をつないだ輪が分かりやすい例だ。'],['ryota','でも、輪を何本も描いて波全体を追うのは大変そうだね。'],['owl','そこで、波面の進む向きだけを一本の矢印で表す。これが「射線」だ。射線は実際に水面に描かれている線ではなく、人間が波の向きを扱いやすくするために考えた表し方だ。'],['ryota','実際に見える波面を、分かりやすい矢印に置き換えたわけか。'],['owl','その通り。射線は必ず波面に対して垂直になることを覚えておこう。下のアニメーションで、青い波面が動く向きと、オレンジの射線が一致することを確かめよう。']];
 const indexHistoryTurns=[['owl','まずは光の屈折から始めよう。光は真空中では秒速約30万kmで進む。水やガラスなどの中では、それより遅く進む。'],['ryota','昔の人は、光の速さが変わると分かって屈折の法則を作ったの？'],['owl','いや。先に分かったのは曲がり方の規則だ。入射角 [[i]] と屈折角 [[r]] を測ると、同じ二つの媒質なら [[sin i/sin r]] が一定になる。これがスネルの法則だ。つまり、光の正体が分からなくても、角度の法則は実験から見つけられた。'],['ryota','いや、sinとか急に出てきてもらっても困るんだけど。まあ、曲がる角度は計算できたけど、どうしてその式になるのかは分からなかったってこと？'],['owl','そうだ。そこで、光を波だと仮定し、物質によって進む速さが変わると考えると、屈折の法則を説明できたってわけだ。'],['ryota','光が波だと最初から知っていたのではなく、波のモデルで説明してみたら、実験で見つかっていた法則とうまく一致したんだね。'],['owl','そこが大切だ。物理学では、まず現象を観察し、それを説明するモデルを作り、モデルから導いた結果が実験と一致するか確かめる。屈折と波面は、その流れがよく見える題材なんだ。']];



const indexDefinitionTurns = [
  ['ryota','なるほど。それを波面で見ると、どうして進む向きまで曲がるの？'],

  ['owl','斜めに入る波面では、片側が先に新しい媒質へ入る。その部分だけ先に速さが変わるので、波面の向きが変わる。これが屈折の仕組みだ。'],

  ['ryota','なるほど！　光の速さが変わるから波面が曲がるんだね。でも、水やガラスでどれくらい速さが変わるのか、数字で表せないの？'],

  ['owl','もちろんだ。そこで使うのが「屈折率」という数だ。まずは光の場合から考えよう。光には真空中の速さという共通の基準がある。'],

  ['ryota','それ、知ってるぜ。真空中では秒速約30万kmで進むんだよね。すごい？'],

  ['owl','すごくない、当たり前だ。それで、その真空中の光の速さを基準にして、物質中でどれくらい遅くなるかを表す数を「絶対屈折率」という。'],

  ['ryota','絶対屈折率か。どうやって求めるの？'],

  ['owl','真空中の光の速さを [[c]]、物質中の光の速さを [[v]] とすると、絶対屈折率は [[n=c/v]] と定義する。例えば、水の絶対屈折率は約1.33、ガラスは約1.5だ。'],

  ['ryota','てかさ、「屈折率」っていう名前なのにどうして光の速さで定義してるの？　名前と定義が合ってなくて、なんか気持ち悪いね。'],



  ['owl','いい指摘だ。もともと屈折率は、光の曲がり方を表すための数だったんだ。しかしその後、研究が進むと、その数が光の速さの比と一致することが分かった。速さの比なら、光が曲がらずにまっすぐ進む場合でも定義できる。だから今では速さの比で表すのが一般的だが、名前は「屈折率」のまま残っているんだ。'],

  ['ryota','ふうん、まあよくあるやつね。それで、水の屈折率が1.33ってどういう意味なの？'],

  ['owl','式を [[v=c/n]] と変形してみろ。水中の光の速さは、真空中の約 [[1/1.33]] 倍、つまり約75％になるという意味だ。絶対屈折率が大きいほど、光は遅く進む。'],

  ['ryota','なるほど。真空を基準にすれば、水やガラスの中での光の速さを比べられるんだね。じゃあ、水面の波にも絶対屈折率ってあるの？'],

  ['owl','いや、水面波には光の真空中の速さのような共通の基準がない。水面波は水がなければ伝わらないからな。そこで、二つの場所での波の速さを直接比べるんだ。'],

  ['ryota','例えば、深い場所と浅い場所での波の速さを比べるってこと？'],

  ['owl','その通り。境界に入る前の速さを [[v_1]]、入った後の速さを [[v_2]] とすると、相対屈折率は [[n_{12}=v_1/v_2]] と定義する。これは水面波にも光にも使える考え方だ。'],

  ['ryota','なるほど！　絶対屈折率は真空と比べて、相対屈折率は二つの場所で比べるんだね。'],

  ['owl','そうだ。さらに光の場合は、二つの絶対屈折率から相対屈折率も求められる。媒質1と媒質2の絶対屈折率をそれぞれ [[n_1]]、[[n_2]] とすると、[[n_{12}=n_2/n_1]] となる。'],

  ['ryota','ふうん。（なんだか面倒くさくなってきたな）'],

  ['owl','相対屈折率は、先ほどのスネルの法則に出てきた [[sin i/sin r]] と一致する。つまり [[sin i/sin r=v_1/v_2=n_2/n_1]] という関係が成り立つんだ。'],

  ['ryota','お、それは最初に出てきた角度の法則だ。光の曲がる角度と速さの違いが、一つの式でつながった。'],

  ['owl','そういうことだ。最初は実験から見つかった角度の規則が、波の速さという考え方によって説明できるようになった。これが屈折率を学ぶ意味なんだ。']
];


 const boundaryTurns=[['ryota','境界に来た波は、全部が曲がって先へ進むの？'],['owl','一部は元の媒質へ戻り、一部は次の媒質へ進む。戻るのが反射、速さを変えて進むのが屈折だ。下のアニメーションでは両方を同時に描くぞ。'],['ryota','反射する波も、速さが変わったから向きが変わるの？'],['owl','そこは区別しろ。反射波は同じ媒質へ戻るので速さも波長も同じだ。屈折波だけが別の媒質へ入り、速さと波長を変える。振動数はどちらも波源が決めたまま変わらない。']];
 const diffractionTurns=[['ryota','射線だけで考えると、すき間を通った波はそのまま真っすぐ進みそうだね。'],['owl','しかし実際には、すき間の各点から生じた波が重なり、すき間の端の向こうへも回り込む。これが回折だ。回り込み方を決めるのは、すき間幅 [[a]] と波長 [[λ]] の比だ。'],['ryota','「狭い」「広い」って、何と比べているの？'],['owl','波長と比べる。[[a]] が [[λ]] と同じくらいなら、すき間全体が一つの波源のようになり、波面は半円状に大きく広がる。'],['ryota','すき間が波長より広ければ、全部が半円になるわけではないの？'],['owl','ならない。中央の波面は平面のまま直進し、上下の端に近い部分だけが少し曲がって影の側へ回り込む。二つを切り替えて比べてみろ。']];
 const interferenceTurns=[['ryota','「干渉」って、波の重ね合わせの原理のことでしょ？　前に定在波で出てきた気がする。'],['owl','そのとおり。その中でも定在波は、干渉が動いて見える好例だ。同じ振幅・振動数の波が反対向きに進み、各地点で変位を足し合わせると、進まない波形ができる。それを定在波という。'],['ryota','波が止まったのではなく、二つの進行波が動き続けた結果なんだね。あれは間違いなく「定在波」って感じだ。'],['owl','強め合う場所（腹）と打ち消し合う場所（節）が固定される。二つの波と合成波を同時に動かして確かめよう。']];
 return <section className="wavefront-page"><header className="wavefront-hero"><span>WAVEFRONTS & RAYS</span><h2>波面を使って、光の正体を追う。</h2></header><HistoricalOpticsHero/><section className="wavefront-step"><StepHeader number="1" kicker="THE QUESTION OF LIGHT" title="光は粒子か、波か">屈折の公式は見つかった。しかし、なぜ曲がるのか、光とは何かは分からなかった。</StepHeader><Dialogue turns={intro}/><ParticleWaveComparisonLab/><OpticsResearchFlow/></section><section className="wavefront-step alternate"><StepHeader number="2" kicker="WAVEFRONT & RAY" title="波面と射線で、波の進み方を追う">目で追える波面と、その進む向きを表す射線を対応させる。</StepHeader><Dialogue turns={wavefrontTurns}/><WavefrontLab/></section><section className="wavefront-step"><StepHeader number="3" kicker="REFRACTIVE INDEX" title="屈折率は、媒質中の速さを教える">曲がり方を測る法則が、波の速さを比べる数へつながった。</StepHeader><RefractionEverydayHero/><Dialogue turns={indexHistoryTurns}/><RefractionHistory/><Dialogue turns={indexDefinitionTurns}/><RefractiveIndexBoard/></section><section className="wavefront-step alternate"><StepHeader number="4" kicker="AT A BOUNDARY" title="反射は戻り、屈折は速さを変えて進む">境界へ斜めに到達する波面を動かして比べる。</StepHeader><Dialogue turns={boundaryTurns}/><BoundaryLab/></section><section className="wavefront-step"><StepHeader number="5" kicker="AROUND AN EDGE" title="回折――波は、すき間の先へ回り込む">すき間と波長の比で、広がり方が変わる。</StepHeader><Dialogue turns={diffractionTurns}/><DiffractionLab/></section><section className="wavefront-step alternate"><StepHeader number="6" kicker="SUPERPOSITION" title="干渉――二つの波が、同じ場所で足し合わされる">二つの進行波から定在波が生まれる過程を見る。</StepHeader><Dialogue turns={interferenceTurns}/><InterferenceLab/></section><div className="wavefront-takeaway"><Waves size={29}/><div><small>四つの現象を、波面でつなぐ</small><strong>反射は戻る。屈折は速さが変わる。回折は広がる。干渉は重なる。</strong></div></div></section>;
}
