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
const templates=[idle1Project,walk1Project,attack1Project,beginnerSitProject,combo1Project];
const heads=Object.entries(explorerHeads.byBody).flatMap(([body,variants])=>variants.map((head,index)=>{
  const name=(body==='male'?'ชาย':'หญิง')+'ทรง '+(index+1);
  return {...head,name,slot:1,size:100*head.width/183};
}));
assets=heads;
const storeKey='reo.poseStudio.characterWorkDraft.v1';
let jobs=[],pose={},activeId=null,template=combo1Project,time=0,start;
try{
  const saved=JSON.parse(localStorage.getItem(storeKey)||'[]');
  if(Array.isArray(saved))jobs=saved;
}catch{}

const findJob=()=>jobs.find(job=>job.id===activeId);
const findHead=id=>heads.find(head=>head.id===id);
const filename=job=>job.source+'-'+job.headId;

function save(){
  try{localStorage.setItem(storeKey,JSON.stringify(jobs));}
  catch{el('notice').textContent='พื้นที่บันทึกดราฟต์ของเบราว์เซอร์ไม่พอ';}
}

function workPose(job){
  return {model:'explorer',duration:job.duration,keys:job.keys,bridgeOverrides:job.bridgeOverrides,assetSlots:{1:job.headId}};
}

function draw(){
  const job=findJob();
  const brush=el('view').getContext('2d'),{width,height}=brush.canvas;
  brush.clearRect(0,0,width,height);
  el('time').value=time;
  el('clock').textContent=time.toFixed(2)+' วิ';
  if(!job)return;
  const scale=.83,floor=height/2+196*scale;
  brush.fillStyle='#1d282b';brush.fillRect(0,floor,width,height-floor);
  brush.fillStyle='#58706f';brush.fillRect(0,floor,width,1);
  pose=workPose(job);
  pose.pieceTransforms=sampleClip(time);
  renderExplorer(brush,false,scale,width,height);
}

function stop(){
  start=undefined;
  el('play').textContent='เล่น';
  el('play').setAttribute('aria-pressed','false');
}

function open(job){
  stop();
  activeId=job.id;time=0;
  el('time').max=job.duration;
  el('time').disabled=el('play').disabled=false;
  el('finish').disabled=job.done;
  el('stageTitle').textContent=job.name;
  list();
  draw();
}

function list(){
  const work=el('workList');
  work.replaceChildren();
  for(const job of jobs){
    const row=document.createElement('article');
    row.className='job';
    const head=findHead(job.headId);
    const image=new Image();image.src=head.image.src;image.alt='';
    const pick=document.createElement('button');
    const state=document.createElement('small');
    state.textContent=job.done?'เสร็จแล้ว':'กำลังทำ';
    pick.className='pick';pick.append(job.name,state);
    pick.setAttribute('aria-pressed',String(job.id===activeId));
    pick.onclick=()=>open(job);
    row.append(image,pick);
    if(job.done){
      const download=document.createElement('button');
      download.className='export';download.textContent='ดาวน์โหลด Sprite Sheet';
      download.onclick=()=>exportSheet(job,download);
      row.append(download);
    }
    work.append(row);
  }
  if(!jobs.length)work.textContent='เลือกตัวละครและแม่แบบทางขวาเพื่อเริ่มงาน';
}

async function exportSheet(job,button){
  button.disabled=true;
  const previous=pose;
  try{
    pose=workPose(job);
    const combo=job.source==='combo1';
    const canvas=renderGameSheet(combo?41:undefined,combo,2,combo?144:128,undefined,combo?184:144,undefined,'fit');
    pose=previous;
    const blob=await new Promise(resolve=>canvas.toBlob(resolve,'image/png'));
    if(!blob)throw Error('สร้าง PNG ไม่สำเร็จ');
    const href=URL.createObjectURL(blob),link=document.createElement('a');
    link.href=href;link.download=filename(job)+'-sheet.png';link.click();
    setTimeout(()=>URL.revokeObjectURL(href),1000);
    el('notice').textContent='ดาวน์โหลดแล้ว · '+canvas.dataset.frameSize+' ต่อเฟรม';
  }catch(error){
    pose=previous;
    el('notice').textContent=error.message;
  }finally{button.disabled=false;}
}

for(const item of templates){
  const button=document.createElement('button');
  button.textContent=item.name;
  button.setAttribute('aria-pressed',String(item===template));
  button.onclick=()=>{
    template=item;
    for(const entry of el('templates').children)entry.setAttribute('aria-pressed',String(entry===button));
  };
  el('templates').append(button);
}
for(const head of heads)el('character').add(new Option(head.name,head.id));
el('character').value='boy-2';
el('create').onclick=()=>{
  const head=findHead(el('character').value);
  const existing=jobs.find(job=>job.headId===head.id&&job.source===template.name);
  if(existing){open(existing);return;}
  const job={id:newProjectId(),headId:head.id,source:template.name,name:head.name+' + '+template.name,
    done:false,duration:template.duration,keys:structuredClone(template.keys),bridgeOverrides:template.bridgeOverrides};
  jobs.unshift(job);
  save();
  open(job);
};
el('finish').onclick=()=>{
  const job=findJob();job.done=true;
  el('finish').disabled=true;
  save();list();
  el('notice').textContent='เก็บงานเสร็จแล้ว · '+job.name;
};
el('time').oninput=()=>{stop();time=el('time').valueAsNumber;draw();};
el('play').onclick=()=>{
  if(start!==undefined){stop();return;}
  const expectedStart=performance.now()-time*1000;
  start=expectedStart;
  el('play').textContent='หยุด';
  el('play').setAttribute('aria-pressed','true');
  function tick(now){
    if(start!==expectedStart)return;
    time=(now-start)/1000%findJob().duration;
    draw();
    requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
};
Promise.all([...pieceImages.values(),...heads.map(head=>head.image)].map(image=>image.decode())).then(()=>{
  el('character').disabled=el('create').disabled=false;
  el('notice').textContent='รายการในดราฟต์เก็บแยกจากคอลเลกชันตัวหลัก';
  if(jobs.length)open(jobs[0]);
  else{list();draw();}
}).catch(error=>{el('notice').textContent='โหลดภาพไม่สำเร็จ · '+error.message;});
