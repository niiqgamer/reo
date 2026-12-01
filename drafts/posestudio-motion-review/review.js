'use strict';

const el=id=>document.getElementById(id);
const clamp=(n,min,max)=>Math.min(max,Math.max(min,n));
const rad=Math.PI/180;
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
const projects=[idle1Project,walk1Project,attack1Project,beginnerSitProject,combo1Project];
const notes={
  idle1:'สังเกตจังหวะหายใจ ศีรษะขึ้นก่อน แล้วศอกกับข้อมือค่อยตาม',
  walk1:'ดูแขนมือเปล่าตอนสลับก้าว และเข่าข้างที่กำลังยกเท้า',
  attack1:'ดูน้ำหนักตอนเตรียมแทง กับแขนมือเปล่าที่เหวี่ยงตามตอนมีดยื่นสุด',
  'Beginner-Sit':'ดูศีรษะกับแขนที่ช่วยทรงตัวตอนหย่อนสะโพก แล้วค่อยผ่อนเมื่อเหยียดขาสุด',
  combo1:'สังเกตแขนที่ถ่วงน้ำหนักในสามจังหวะแทง และการย่อตัวรับพื้นหลังกระโดด'
};
let project=projects[0], polishedKeys=[], pose={}, elapsed=0, running=false, facingLeft=false, lastTick;

const reviewMesh=Object.fromEntries(limbJoints.map(({id})=>[id,{enabled:true}]));
function reviewRig(){
  return {bridgeOverrides:project.bridgeOverrides,meshJoints:el('useMesh').checked?reviewMesh:{}};
}

function drawReview(){
  pose={model:'explorer',angles:{},duration:project.duration,...reviewRig()};
  const scale=project===combo1Project ? .68 : .85;
  const time=Math.min(elapsed,project.duration);
  for(const [canvas,keys] of [[el('original'),project.keys],[el('polished'),polishedKeys]]){
    pose.keys=keys;
    pose.pieceTransforms=sampleClip(time);
    const ctx=canvas.getContext('2d'),w=canvas.width,h=canvas.height;
    ctx.clearRect(0,0,w,h);
    const floor=h/2+196*scale;
    ctx.fillStyle='#273238';ctx.fillRect(0,floor,w,h-floor);
    ctx.fillStyle='#5b6e71';ctx.fillRect(0,Math.round(floor),w,1);
    ctx.save();
    if(facingLeft){ctx.translate(w,0);ctx.scale(-1,1);}
    renderExplorer(ctx,false,scale,w,h);
    ctx.restore();
  }
  el('time').value=time;
  el('clock').textContent=time.toFixed(2)+' วิ';
}

function updateWeight(){
  const weight=el('amount').valueAsNumber;
  polishedKeys=bakePolish(project,weight/100);
  el('weight').textContent=weight+'%';
  drawReview();
}

function selectClip(item){
  project=item; elapsed=0; lastTick=undefined;
  el('time').max=item.duration;
  el('note').textContent=notes[item.name];
  for(const button of el('clips').children)button.setAttribute('aria-pressed',String(button.textContent===item.name));
  updateWeight();
}

function setPlaying(value){
  running=value;
  lastTick=undefined;
  el('play').textContent=running?'หยุด':'เล่น';
  el('play').setAttribute('aria-pressed',String(running));
}

function animate(now){
  if(running){
    if(lastTick!==undefined)elapsed+=(now-lastTick)/1000*Number(el('speed').value);
    lastTick=now;
    // Give the final seated pose time to read before repeating the descent.
    const hold=project===beginnerSitProject ? .6 : 0;
    elapsed%=project.duration+hold;
    drawReview();
  }
  requestAnimationFrame(animate);
}

el('play').onclick=()=>{
  if(running)elapsed=el('time').valueAsNumber;
  setPlaying(!running);
};
el('time').oninput=()=>{setPlaying(false);elapsed=el('time').valueAsNumber;drawReview();};
el('useMesh').onchange=drawReview;
el('amount').oninput=()=>{elapsed=el('time').valueAsNumber;lastTick=undefined;updateWeight();};
el('flip').onclick=()=>{
  facingLeft=!facingLeft;
  el('flip').setAttribute('aria-pressed',String(facingLeft));
  el('flip').textContent=facingLeft?'หันขวา':'หันซ้าย';
  elapsed=el('time').valueAsNumber;lastTick=undefined;drawReview();
};
el('save').onclick=()=>{
  const name=project.name+'-review';
  const bones=['hips','chest','head',...['R','L'].flatMap(side=>
    ['arm','elbow','hand','leg','knee','foot'].map(bone=>bone+side))];
  const angles=Object.fromEntries(bones.map(bone=>[bone,[0,0,0]]));
  const clip={name,assets:[],pose:{model:'explorer',facing:0,angles,offsets:{},yaw:24,pitch:7,
    duration:project.duration,...reviewRig(),keys:polishedKeys,pieceTransforms:polishedKeys[0].parts}};
  const link=document.createElement('a');
  const url=URL.createObjectURL(new Blob([JSON.stringify(clip)],{type:'application/json'}));
  link.href=url;link.download=name+'.json';link.click();
  setTimeout(()=>URL.revokeObjectURL(url),1000);
};

Promise.all([...pieceImages.values()].map(image=>image.decode())).then(()=>{
  for(const item of projects){
    const button=document.createElement('button');
    button.textContent=item.name;button.onclick=()=>selectClip(item);
    el('clips').append(button);
  }
  el('controls').disabled=false;
  selectClip(project);setPlaying(!matchMedia('(prefers-reduced-motion: reduce)').matches);
  requestAnimationFrame(animate);
}).catch(error=>{el('note').textContent='โหลดตัวละครไม่สำเร็จ · '+error.message;});
