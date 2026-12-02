'use strict';

const el=id=>document.getElementById(id);
const clamp=(n,min,max)=>Math.min(max,Math.max(min,n));
const rad=Math.PI/180;
const defaultLayers=[
  {id:3,label:'แขนมือเปล่า',x:38,y:-55,w:90,h:135,px:.30,py:.21},
  {id:5,label:'ขาไกล',x:27,y:41,w:97,h:146,px:.42,py:.11},
  {id:6,label:'ขาใกล้',x:-22,y:43,w:98,h:147,px:.68,py:.11},
  {id:2,label:'ลำตัว',x:0,y:0,w:186,h:170,px:.50,py:.65},
  {id:4,label:'แขนถือมีด',x:-34,y:-47,w:157,h:105,px:.36,py:.15},
  {id:1,label:'ศีรษะ',x:5,y:-91,w:183,h:167,px:.53,py:.91}
];
const pieces=[...defaultLayers];
const baseDepth=Object.fromEntries(defaultLayers.map(({id},index)=>[id,index*10]));
const pieceImages=new Map(pieces.map(({id})=>{
  const image=new Image();
  image.src=explorerArt[id];
  return [id,image];
}));
const head=explorerHeads.byBody.female[4];
assets=[{id:head.id,slot:1,image:head.image,px:head.px,py:head.py,size:100*head.width/183}];
const presets=[idle1Project,walk1Project,attack1Project,beginnerSitProject,combo1Project];
const storageKey='reo.poseStudio.depthLibraryDraft.v1';
const starter={
  projects:[{id:'explorer',name:'นักสำรวจผมเงิน',motions:presets.map(preset=>({
    id:preset.id,name:preset.name,presetId:preset.id,depth:{}
  }))}],
  projectId:'explorer',motionId:idle1Project.id
};
const view=el('view');
let model=structuredClone(starter);
let pose={},left=false,currentAction=null;
try{
  const saved=JSON.parse(localStorage.getItem(storageKey)||'null');
  if(Array.isArray(saved?.projects))model=saved;
}catch{}

function saveDraft(){
  try{localStorage.setItem(storageKey,JSON.stringify(model));}
  catch{el('notice').textContent='เบราว์เซอร์เก็บดราฟต์ไม่ได้';}
}

const selectedProject=()=>model.projects.find(project=>project.id===model.projectId);
const selectedMotion=()=>selectedProject()?.motions.find(motion=>motion.id===model.motionId);

function drawPreview(){
  const clip=selectedMotion();
  const preset=presets.find(item=>item.id===clip?.presetId);
  const motionDepth=id=>clip?.depth[id]??baseDepth[id];
  pieces.sort((a,b)=>motionDepth(a.id)-motionDepth(b.id)||baseDepth[a.id]-baseDepth[b.id]);
  const time=el('time').valueAsNumber;
  el('clock').textContent=time.toFixed(2)+' วิ';
  const brush=view.getContext('2d'),w=view.width,h=view.height;
  brush.clearRect(0,0,w,h);
  const scale=.91;
  const floor=h/2+196*scale;
  brush.fillStyle='#1c272a';
  brush.fillRect(0,floor,w,h-floor);
  brush.fillStyle='#526566';
  brush.fillRect(0,Math.round(floor),w,1);
  if(!clip)return;
  pose={model:'explorer',assetSlots:{1:head.id},duration:preset?.duration??.5,keys:preset?.keys??[],
    bridgeOverrides:preset?.bridgeOverrides};
  pose.pieceTransforms=sampleClip(time);
  brush.save();
  if(left){brush.translate(w,0);brush.scale(-1,1);}
  renderExplorer(brush,false,scale,w,h);
  brush.restore();
}

function refresh(){
  const project=selectedProject(),clip=selectedMotion();
  const preset=presets.find(item=>item.id===clip?.presetId);
  const motions=project?.motions??[];
  showRows('projectList',model.projects,model.projectId,item=>{
    model.projectId=item.id;
    model.motionId=item.motions[0]?.id;
    selectClip();
  },item=>item.motions.length+' ท่า','ยังไม่มีโปรเจกต์');
  showRows('motionList',motions,model.motionId,item=>{
    model.motionId=item.id;
    selectClip();
  },item=>{
    const source=presets.find(preset=>preset.id===item.presetId);
    return (source?.duration??.5)+' วิ';
  },'ยังไม่มีโมชัน');
  el('projectCount').value=model.projects.length;
  el('motionCount').value=motions.length;
  el('removeProject').disabled=el('addMotion').disabled=!project;
  el('removeMotion').disabled=el('resetDepth').disabled=!clip;
  el('time').disabled=!preset;
  el('time').max=preset?.duration??.5;
  for(const input of el('layers').querySelectorAll('input')){
    const id=Number(input.dataset.layer);
    input.value=clip?.depth[id]??baseDepth[id];
    input.disabled=!clip;
  }
  drawPreview();
}

function selectClip(){
  el('time').value='0';
  refresh();
  saveDraft();
}

function showRows(listId,items,selected,choose,detail,empty){
  const list=el(listId);
  list.replaceChildren();
  for(const item of items){
    const button=document.createElement('button');
    const note=document.createElement('small');
    note.textContent=detail(item);
    button.type='button';
    button.setAttribute('aria-pressed',String(selected===item.id));
    button.append(item.name,note);
    button.onclick=()=>choose(item);
    list.append(button);
  }
  if(!items.length)list.textContent=empty;
}

for(const layer of [...defaultLayers].reverse()){
  const row=el('layers').insertRow();
  const label=row.insertCell(),cell=row.insertCell();
  label.textContent=layer.label;
  const input=document.createElement('input');
  input.type='number';input.min=-99;input.max=99;input.step=1;
  input.disabled=true;
  input.dataset.layer=layer.id;
  input.setAttribute('aria-label','Depth '+layer.label);
  input.oninput=()=>{
    if(!Number.isFinite(input.valueAsNumber))return;
    selectedMotion().depth[layer.id]=clamp(Math.round(input.valueAsNumber),-99,99);
    drawPreview();
    saveDraft();
  };
  input.onchange=()=>{input.value=selectedMotion().depth[layer.id]??baseDepth[layer.id];};
  cell.append(input);
}

for(const [button,operation,kind] of [
  ['addProject','add','project'],['removeProject','remove','project'],
  ['addMotion','add','motion'],['removeMotion','remove','motion']
]){
  el(button).onclick=()=>{
    currentAction={operation,kind};
    const adding=operation==='add',project=kind==='project';
    const name=project?'โปรเจกต์':'โมชัน';
    const selected=project?selectedProject():selectedMotion();
    el('changeTitle').textContent=adding?'เพิ่ม'+name:'ลบ '+selected.name;
    el('nameRow').hidden=!adding;
    el('entryName').required=adding;
    el('entryName').value='';
    el('deleteDetail').hidden=adding;
    el('deleteDetail').textContent=project?'ลบโปรเจกต์และโมชันในโปรเจกต์นี้ออกจากดราฟต์':'ลบโมชันนี้ออกจากโปรเจกต์ในดราฟต์';
    el('commit').textContent=adding?'เพิ่ม':'ลบ';
    el('changeDialog').showModal();
    if(adding)el('entryName').focus();
    else el('dismiss').focus();
  };
}

el('dismiss').onclick=()=>el('changeDialog').close();
el('changeForm').onsubmit=event=>{
  event.preventDefault();
  const {operation,kind}=currentAction;
  const project=selectedProject();
  if(operation==='add'){
    const name=el('entryName').value.trim();
    if(!name){el('entryName').focus();return;}
    const id=newProjectId();
    if(kind==='project'){
      model.projects.push({id,name,motions:[]});
      model.projectId=id;
      model.motionId=null;
    }else{
      project.motions.push({id,name,depth:{}});
      model.motionId=id;
    }
  }else if(kind==='project'){
    model.projects=model.projects.filter(item=>item.id!==model.projectId);
    model.projectId=model.projects[0]?.id;
    model.motionId=selectedProject()?.motions[0]?.id;
  }else{
    project.motions=project.motions.filter(item=>item.id!==model.motionId);
    model.motionId=project.motions[0]?.id;
  }
  el('changeDialog').close();
  selectClip();
};

el('flip').onclick=()=>{
  left=!left;
  el('flip').textContent=left?'หันขวา':'หันซ้าย';
  el('flip').setAttribute('aria-pressed',String(left));
  drawPreview();
};
el('time').oninput=drawPreview;
el('resetDepth').onclick=()=>{selectedMotion().depth={};refresh();saveDraft();};

Promise.all([...pieceImages.values(),head.image].map(image=>image.decode())).then(()=>{
  el('notice').textContent='รายการที่สร้างและค่า Depth ใช้สำหรับทดลองในดราฟต์นี้';
  el('addProject').disabled=false;
  refresh();
}).catch(error=>{el('notice').textContent='โหลดภาพไม่สำเร็จ · '+error.message;});
