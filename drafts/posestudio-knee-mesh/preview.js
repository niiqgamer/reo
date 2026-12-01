'use strict';

const el=id=>document.getElementById(id);
const rad=Math.PI/180;
const clamp=(n,min,max)=>Math.max(min,Math.min(max,n));
const pieces=[
  {id:3,x:38,y:-55,w:90,h:135,px:.30,py:.21},
  {id:5,x:27,y:41,w:97,h:146,px:.42,py:.11},
  {id:6,x:-22,y:43,w:98,h:147,px:.68,py:.11},
  {id:2,x:0,y:0,w:186,h:170,px:.50,py:.65},
  {id:4,x:-34,y:-47,w:157,h:105,px:.36,py:.15},
  {id:1,x:5,y:-91,w:183,h:167,px:.53,py:.91}
];
const pieceImages=new Map(pieces.map(({id})=>{
  const image=new Image();
  image.src=explorerArt[id];
  return [id,image];
}));
const pose={model:'explorer',duration:walk1Project.duration,keys:walk1Project.keys,angles:{}};
const renderOriginalLimb=drawLimb;
const kneeArt=pieces.find(piece=>piece.id===6);
let meshView=false,mask,playingWalk=false,playbackFrame,nextDraw=0;

function meshTriangle(ctx,image,width,height,src,dst){
  const [p,q,r]=src,[a,b,c]=dst;
  const ux=q[0]-p[0],uy=q[1]-p[1],vx=r[0]-p[0],vy=r[1]-p[1];
  const dux=b[0]-a[0],duy=b[1]-a[1],dvx=c[0]-a[0],dvy=c[1]-a[1];
  const det=ux*vy-uy*vx;
  const xx=(dux*vy-dvx*uy)/det,xy=(dvx*ux-dux*vx)/det;
  const yx=(duy*vy-dvy*uy)/det,yy=(dvy*ux-duy*vx)/det;
  const center=[(a[0]+b[0]+c[0])/3,(a[1]+b[1]+c[1])/3];
  ctx.save();
  ctx.beginPath();
  // Slight overlap avoids antialiasing cracks between otherwise adjacent triangles.
  dst.forEach(([x,y],i)=>{
    const dx=x-center[0],dy=y-center[1],length=Math.hypot(dx,dy)||1;
    const u=x+.28*dx/length,v=y+.28*dy/length;
    if(i===0)ctx.moveTo(u,v);else ctx.lineTo(u,v);
  });
  ctx.closePath();ctx.clip();
  ctx.transform(xx,yx,xy,yy,a[0]-xx*p[0]-xy*p[1],a[1]-yx*p[0]-yy*p[1]);
  ctx.drawImage(image,0,0,width,height);
  ctx.restore();
}

drawLimb=function(ctx,image,width,height,left,top,joints,points,parent){
  if(!meshView||parent!==6){
    renderOriginalLimb(ctx,image,width,height,left,top,joints,points,parent);
    return;
  }
  const [knee,ankle]=joints;
  const kneePose=pieceTransform(knee.id),anklePose=pieceTransform(ankle.id);
  const kneeX=width*knee.x,kneeY=height*knee.y,kneeSlope=knee.slope*height/width;
  const ankleX=width*ankle.x,ankleY=height*ankle.y,ankleSlope=ankle.slope*height/width;
  const ankleEdge=x=>ankleY+(x-ankleX)*ankleSlope;
  const span=el('span').valueAsNumber;
  const signed=(x,y)=>(y-kneeY-(x-kneeX)*kneeSlope)/Math.hypot(1,kneeSlope);
  const kneeDX=kneePose.x+kneePose.orbitX,kneeDY=kneePose.y+kneePose.orbitY;
  function deform([x,y]){
    const t=clamp(signed(x,y)/span+.5,0,1),weight=t*t*(3-2*t);
    const moved=rotatePoint([x-kneeX,y-kneeY],kneePose.angle*weight);
    return [kneeX+moved[0]+kneeDX*weight,kneeY+moved[1]+kneeDY*weight];
  }
  const cols=9,rows=14,stride=cols+1,vertices=[],mapped=[],lines=[];
  for(let row=0;row<=rows;row++){
    for(let col=0;col<=cols;col++){
      const x=width*col/cols;
      const point=[x,ankleEdge(x)*row/rows];
      vertices.push(point);mapped.push(deform(point));
    }
  }
  const wire=el('wire').checked;
  ctx.save();ctx.translate(left,top);
  function drawFace(ids){
    const source=ids.map(i=>vertices[i]),dest=ids.map(i=>mapped[i]);
    const sourceX=source.reduce((sum,p)=>sum+p[0],0)/3,sourceY=source.reduce((sum,p)=>sum+p[1],0)/3;
    const maskX=clamp(Math.floor(sourceX*kneeArt.w/width),0,kneeArt.w-1);
    const maskY=clamp(Math.floor(sourceY*kneeArt.h/height),0,kneeArt.h-1);
    meshTriangle(ctx,image,width,height,source,dest);
    if(wire&&mask[(maskY*kneeArt.w+maskX)*4+3]>32&&Math.abs(signed(sourceX,sourceY))<span/2+8)lines.push(dest);
  }
  for(let row=0;row<rows;row++){
    for(let col=0;col<cols;col++){
      const i=row*stride+col;
      drawFace([i,i+1,i+stride]);
      drawFace([i+1,i+stride+1,i+stride]);
    }
  }

  // The ankle and boot keep the standard renderer's rigid transform and cut.
  ctx.save();
  ctx.translate(kneeX+kneeDX,kneeY+kneeDY);ctx.rotate(kneePose.angle*rad);ctx.translate(-kneeX,-kneeY);
  const ankleDX=anklePose.x+anklePose.orbitX,ankleDY=anklePose.y+anklePose.orbitY;
  if(ankleDX||ankleDY||anklePose.angle){
    bridgeJoint(ctx,image,width,ankle,{...anklePose,x:ankleDX,y:ankleDY},ankleX,ankleY,ankleSlope);
  }
  ctx.translate(ankleX+ankleDX,ankleY+ankleDY);ctx.rotate(anklePose.angle*rad);ctx.translate(-ankleX,-ankleY);
  ctx.beginPath();ctx.moveTo(0,ankleEdge(0));ctx.lineTo(width,ankleEdge(width));
  ctx.lineTo(width,height);ctx.lineTo(0,height);ctx.closePath();ctx.clip();
  ctx.drawImage(image,0,0,width,height);ctx.restore();
  ctx.strokeStyle='#ddffe3bb';ctx.lineWidth=.45;
  for(const [a,b,c] of lines){
    ctx.beginPath();ctx.moveTo(...a);ctx.lineTo(...b);ctx.lineTo(...c);ctx.closePath();ctx.stroke();
  }
  ctx.restore();
};

function paintComparison(){
  const time=el('time').valueAsNumber;
  pose.pieceTransforms=sampleClip(time);
  pose.pieceTransforms[8].angle+=el('bend').valueAsNumber;
  el('timeValue').textContent=time.toFixed(2)+' วิ';
  el('bendValue').textContent=el('bend').value+'°';
  el('spanValue').textContent=el('span').value;
  const focus=el('focus').checked;
  for(const id of ['before','after']){
    const canvas=el(id),ctx=canvas.getContext('2d'),w=canvas.width,h=canvas.height;
    ctx.clearRect(0,0,w,h);
    ctx.fillStyle='#30393c';ctx.fillRect(0,0,w,h);
    ctx.strokeStyle='#56635f55';ctx.beginPath();
    for(let p=24;p<w;p+=24){ctx.moveTo(p,0);ctx.lineTo(p,h);}
    for(let p=24;p<h;p+=24){ctx.moveTo(0,p);ctx.lineTo(w,p);}
    ctx.stroke();
    ctx.save();
    if(focus)ctx.translate(-12,-299);
    meshView=id==='after';
    renderExplorer(ctx,false,focus?2.63:.86,w,h);
    ctx.restore();
  }
  meshView=false;
}

el('play').onclick=()=>{
  playingWalk=!playingWalk;
  el('play').textContent=playingWalk?'หยุด':'เล่น walk1';
  el('play').setAttribute('aria-pressed',String(playingWalk));
  if(!playingWalk){cancelAnimationFrame(playbackFrame);return;}
  const start=performance.now();
  const offset=el('time').valueAsNumber;
  nextDraw=0;
  function tick(now){
    if(!playingWalk)return;
    if(now>=nextDraw){
      el('time').value=(offset+(now-start)/1000)%pose.duration;
      paintComparison();
      nextDraw=now+36;
    }
    playbackFrame=requestAnimationFrame(tick);
  }
  playbackFrame=requestAnimationFrame(tick);
};
for(const id of ['time','bend','span','wire','focus'])el(id).addEventListener('input',paintComparison);

Promise.all([...pieceImages.values()].map(image=>image.decode())).then(()=>{
  const coverage=document.createElement('canvas');
  coverage.width=kneeArt.w;coverage.height=kneeArt.h;
  const ctx=coverage.getContext('2d',{willReadFrequently:true});
  ctx.drawImage(pieceImages.get(6),0,0,coverage.width,coverage.height);
  mask=ctx.getImageData(0,0,coverage.width,coverage.height).data;
  const sample=walk1Project.keys.slice(0,-1).reduce((a,b)=>Math.abs(b.parts[8]?.angle||0)>Math.abs(a.parts[8]?.angle||0)?b:a);
  el('time').value=sample.time;
  for(const id of ['play','time','bend','span'])el(id).disabled=false;
  el('notice').textContent='ทดลองเฉพาะเข่าขาใกล้ ข้อเท้าใช้รอยต่อเดิม';
  paintComparison();
}).catch(error=>{el('notice').textContent='โหลดดราฟต์ไม่สำเร็จ · '+error.message;});
