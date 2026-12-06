'use strict';
const el = id => document.getElementById(id);
const rad = Math.PI / 180;
const clamp = (n, min, max) => Math.max(min, Math.min(max, n));
const add = (a,b) => a.map((v,i) => v+b[i]);
function rotate([x,y,z], [a,b,c]) {
  const [sx,sy,sz] = [a,b,c].map(v => Math.sin(v*rad));
  const [cx,cy,cz] = [a,b,c].map(v => Math.cos(v*rad));
  [y,z] = [y*cx-z*sx,y*sx+z*cx];
  [x,z] = [x*cy+z*sy,-x*sy+z*cy];
  return [x*cz-y*sz,x*sz+y*cz,z];
}
// Each part inherits its parent's joint transform. Dimensions are in rig space.
const parts = [];
function part(key,label,parent,offset,center,radii,color) {
  parts.push({key,label,parent,offset,center,radii,color});
}
const wood=[202,158,111], ivory=[231,204,166], green=[104,146,123];
part('hips','เชิงกราน',null,[0,0,0],[0,0,0],[.34,.24,.23],green);
part('chest','ลำตัว','hips',[0,.13,0],[0,.37,0],[.41,.48,.24],ivory);
part('head','ศีรษะ','chest',[0,.84,0],[0,.23,0],[.225,.30,.22],wood);
for (const [side,s,label] of [['R',-1,'ขวา'],['L',1,'ซ้าย']]) {
  part('arm'+side,'ไหล่'+label,'chest',[s*.42,.65,0],[s*.045,-.24,0],[.12,.29,.13],wood);
  part('elbow'+side,'ศอก'+label,'arm'+side,[s*.09,-.50,0],[0,-.23,0],[.10,.265,.105],ivory);
  part('hand'+side,'ข้อมือ'+label,'elbow'+side,[0,-.46,0],[0,-.095,0],[.082,.145,.09],wood);
  part('leg'+side,'สะโพก'+label,'hips',[s*.18,-.12,0],[0,-.34,0],[.153,.39,.16],wood);
  part('knee'+side,'เข่า'+label,'leg'+side,[0,-.69,0],[0,-.30,0],[.119,.34,.12],ivory);
  part('foot'+side,'ข้อเท้า'+label,'knee'+side,[0,-.63,0],[0,-.045,.10],[.12,.10,.22],green);
}
const neutral = (model='explorer') => ({model,facing:0,offsets:{},angles:Object.fromEntries(parts.map(p=>[p.key,[0,0,0]])),yaw:24,pitch:7});
let pose=neutral(), selected='elbowR', axis=0, markers=[], ring, drag, savedId=null;
const past=[], future=[], sliders=[];
function status(message){el('status').textContent=message;el('status').title=message;}
try{useCollection(readCollection());}
catch{status('อ่านคอลเลกชันบนเครื่องไม่ได้');}
const copy = value => JSON.parse(JSON.stringify(value));

function motionKeysHash(keys){
  let hash=2166136261;
  for(const char of JSON.stringify(keys))hash=Math.imul(hash^char.charCodeAt(0),16777619);
  return hash>>>0;
}

function installMotionProjects(){
  const masters=typeof masterRigs==='undefined'?[]:[...masterRigs].map(([rigId,rig])=>({
    id:'reo-explorer-'+rigId,rigId,name:rig.name,duration:.5,keys:[{time:0,parts:{}}]
  }));
  if(typeof masterIdleProjects==='function')masters.unshift(...masterIdleProjects());
  if(typeof masterMotionDrafts==='function')masters.push(...masterMotionDrafts());
  const projects=[
    ...masters,
    typeof idle1Project==='undefined'?null:idle1Project,
    typeof attack1Project==='undefined'?null:attack1Project,
    typeof walk1Project==='undefined'?null:walk1Project,
    typeof beginnerSitProject==='undefined'?null:beginnerSitProject,
    typeof combo1Project==='undefined'?null:combo1Project
  ];
  const next=copy(collectionState);
  const installed=new Set(next.installedPresets);
  let changed=false;
  for(const project of projects.filter(Boolean)){
    const index=next.entries.findIndex(entry=>entry.id===project.id);
    const existing=next.entries[index];
    const {id,name,duration,keys,thumbnail,bridgeOverrides,rigId,loop,previewTime=0,replacesKeysHashes=[]}=project;
    if(!existing&&installed.has(id))continue;
    if(!installed.has(id)){installed.add(id);changed=true;}
    let entryId=id,entryName=name,replaceExisting=Boolean(existing);
    if(project.previousKeysHash!==undefined){
      const revisionId=id+'-r2';
      if(installed.has(revisionId))continue;
      installed.add(revisionId);
      changed=true;
      if(existing){
        const old=existing.pose;
        if(old.rigId===rigId&&old.keys?.length&&old.duration===old.keys.at(-1).time&&
           motionKeysHash(old.keys)===project.previousKeysHash){
          next.entries[index]={...existing,time:0,pose:{...old,duration,keys:copy(keys),
            ...(project.layerDepth?{layerDepth:{...project.layerDepth,...old.layerDepth}}:{}),
            pieceTransforms:copy(keys[0].parts)}};
          continue;
        }
        // Keep the edited clip under its original ID so workspace references still open it.
        entryId=revisionId;
        entryName=name+' · รอบ 2';
        replaceExisting=false;
      }
    }
    if(replaceExisting){
      if(rigId)continue;
      const previous=existing.pose;
      const stock=previous?.model==='explorer'&&!previous.characterWork&&existing.name===name&&previous.duration===duration&&
        !previous.rootPivot&&!Object.keys(previous.rigPivots||{}).length&&
        !Object.keys(previous.assetSlots||{}).length&&!Object.keys(previous.bridgeOverrides||{}).length&&
        !Object.keys(previous.meshJoints||{}).length&&!Object.keys(previous.layerDepth||{}).length&&
        previous.joinEnabled===undefined&&previous.joinReach===undefined;
      if(!stock||!previous.keys||!replacesKeysHashes.includes(motionKeysHash(previous.keys)))continue;
    }
    const preview=keys.find(key=>key.time===previewTime)||keys[0];
    if(!next.projects.length||(rigId&&!next.projects.some(item=>item.id===starterProject.id)))next.projects.push(starterProject);
    const entry={id:entryId,projectId:rigId?starterProject.id:existing?.projectId??next.projects[0].id,name:entryName,thumbnail,time:preview.time,pose:{
      ...neutral(),
      ...(rigId?{rigId}:{}),
      ...(masterRigFor(rigId)?.defaultWeaponHidden?{weaponHidden:true}:{}),
      ...(loop?{loop:true}:{}),
      ...(existing?.pose.projectState?{projectState:existing.pose.projectState}:{}),
      ...(bridgeOverrides?{bridgeOverrides:copy(bridgeOverrides)}:{}),
      ...(project.layerDepth?{layerDepth:copy(project.layerDepth)}:{}),
      duration,keys:copy(keys),pieceTransforms:copy(preview.parts)
    }};
    if(replaceExisting)next.entries[index]=entry;
    else if(rigId)next.entries.splice(masters.indexOf(project),0,entry);
    else next.entries.push(entry);
    changed=true;
  }
  if(installMasterHairWorks(next,installed,masters.filter(project=>!masterRigFor(project.rigId)?.defaultWeaponHidden)))changed=true;
  if(!changed)return;
  next.installedPresets=[...installed];
  try{writeCollection(next);}
  catch{useCollection(next);status('เปิดโมชันได้ แต่บันทึกลงพื้นที่ของเบราว์เซอร์ไม่สำเร็จ');}
}
// Back-to-front layering, with attachment points in the torso's local space.
const pieces=[
  {id:3,label:'แขนมือเปล่า',x:38,y:-55,w:90,h:135,px:.30,py:.21},
  {id:5,label:'ขาไกล',x:27,y:41,w:97,h:146,px:.42,py:.11},
  {id:6,label:'ขาใกล้',x:-22,y:43,w:98,h:147,px:.68,py:.11},
  {id:2,label:'ลำตัว',x:0,y:0,w:186,h:170,px:.50,py:.65},
  {id:4,label:'แขนถือมีด',x:-34,y:-47,w:157,h:105,px:.36,py:.15},
  {id:1,label:'ศีรษะ',x:5,y:-91,w:183,h:167,px:.53,py:.91}
];
const pieceImages=new Map();
for(const piece of pieces){
  const image=new Image();image.src=explorerArt[piece.id];pieceImages.set(piece.id,image);
}
function record(before,detail) {
  if(JSON.stringify(before)!==JSON.stringify(pose)){
    past.push({pose:before,time:clipTime}); if(past.length>100) past.shift(); future.length=0;
    saveToCollection({message:detail?detail+' · บันทึกแล้ว':'บันทึกอัตโนมัติแล้ว'});
  }
  sync();
}
function sync(){
  if(typeof refreshReoPublish==='function')refreshReoPublish();
  const reo=pose.model==='reo';
  const explorer=pose.model==='explorer';
  el('model').value=pose.model||'dummy';
  el('explorerPanel').hidden=!explorer;
  for(const id of ['rig','moveRig','rotateRig','pivotRig','floorGuide','gridGuide'])el(id).hidden=!explorer;
  syncPieceRows();syncTimeline();
  el('reoPanel').hidden=!reo;el('dummyPanel').hidden=reo||explorer;
  el('facing').value=pose.facing||0;
  for(const button of document.querySelectorAll('[data-angle]'))button.hidden=reo||explorer;
  if(el('bridgeSettings'))el('bridgeSettings').hidden=!explorer;
  el('joint').value=selected;
  sliders.forEach((input,i)=>{input.value=pose.angles[selected][i];el('out'+i).value=input.value+'°';});
  el('undo').disabled=!past.length;el('redo').disabled=!future.length;
  draw();
}
el('model').onchange=e=>{
  stopPlayback();
  if(savedId){openPose(null);return;}
  const before=copy(pose);pose.model=e.target.value;pose.offsets??={};pose.facing??=0;record(before);
};
['หน้า','หน้าเฉียงขวา','ขวา','หลังเฉียงขวา','หลัง','หลังเฉียงซ้าย','ซ้าย','หน้าเฉียงซ้าย'].forEach((label,i)=>el('facing').add(new Option(label,i)));
el('facing').onchange=e=>{const before=copy(pose);pose.facing=Number(e.target.value);record(before);};
for(const p of parts) el('joint').add(new Option(p.label,p.key));
el('joint').onchange=e=>{selected=e.target.value;sync();};
['ก้ม / เงย · X','บิด · Y','เอียง · Z'].forEach((title,i)=>{
  const label=document.createElement('label'),input=document.createElement('input'),out=document.createElement('output');
  input.type='range';input.min=-180;input.max=180;input.id='axis'+i;label.htmlFor=input.id;
  label.textContent=title;out.id='out'+i;label.append(out);
  el('sliders').append(label,input);sliders.push(input);
  let before;
  input.onfocus=()=>{axis=i;draw();};
  input.oninput=()=>{before??=copy(pose);axis=i;pose.angles[selected][i]=Number(input.value);sync();};
  input.onchange=()=>{if(before)record(before);before=null;};
});
function meshes(){
  const frames={}, shapes=[];
  for(const p of parts){
    const parent=frames[p.parent]||{at:[0,0,0],basis:[[1,0,0],[0,1,0],[0,0,1]]};
    const transform=(v,basis)=>[0,1,2].map(i=>v.reduce((sum,n,j)=>sum+n*basis[j][i],0));
    const at=add(parent.at,transform(p.offset,parent.basis));
    const basis=[[1,0,0],[0,1,0],[0,0,1]].map(v=>transform(rotate(v,pose.angles[p.key]),parent.basis));
    frames[p.key]={at,basis};
    const world=v=>add(at,transform(v,basis));
    shapes.push({p,at,world});
  }
  return shapes;
}
const sphere=[];
for(let j=0;j<=10;j++){
  const lat=Math.PI*(j/10-.5);
  sphere.push(Array.from({length:20},(_,i)=>{const lon=i*Math.PI/10;return [Math.cos(lat)*Math.cos(lon),Math.sin(lat),Math.cos(lat)*Math.sin(lon)];}));
}
function render(canvas,editing){
  const ctx=canvas.getContext('2d'),w=canvas.width,h=canvas.height;
  const magnification=editing?zoom:1;
  if(pose.model==='explorer'){
    ctx.clearRect(0,0,w,h);
    renderExplorer(ctx,editing,Math.min(w/550,h/550)*magnification,w,h);
    return;
  }
  if(pose.model==='reo'){
    const scale=Math.min(w/425,h/430)*magnification,sx=pose.facing>4?-scale:scale;
    ctx.clearRect(0,0,w,h);
    ctx.save();ctx.translate(w/2,h/2);ctx.scale(sx,scale);ctx.translate(-209,-215);
    const handles=editorialAvatar.drawStudioMale(ctx,pose.facing,pose.offsets);
    ctx.restore();
    if(editing){
      markers=[];
      el('preview').disabled=!handles;
      for(const [key,[x,y]] of Object.entries(handles||{})){
        const point=[w/2+(x-209)*sx,h/2+(y-215)*scale];
        markers.push({key,point,sx,scale});
        ctx.beginPath();ctx.arc(...point,5*w/canvas.clientWidth,0,2*Math.PI);
        ctx.fillStyle='#fff9';ctx.fill();ctx.strokeStyle='#365847';ctx.lineWidth=w/canvas.clientWidth;ctx.stroke();
      }
    }
    return;
  }
  if(editing)el('preview').disabled=false;
  const scale=Math.min(w/3.55,h/3.75)*magnification;
  const project=v=>{
    const [x,y,z]=rotate(rotate(add(v,[0,.10,0]),[0,pose.yaw,0]),[pose.pitch,0,0]);
    return [w/2+x*scale,h/2-y*scale,z];
  };
  ctx.clearRect(0,0,w,h);
  const faces=[],points=[];
  for(const {p,at,world} of meshes()){
    const rows=sphere.map(row=>row.map(v=>project(world(add(p.center,v.map((n,i)=>n*p.radii[i]))))));
    points.push({key:p.key,point:project(at)});
    for(let j=0;j<10;j++)for(let i=0;i<20;i++){
      const k=(i+1)%20;
      const quad=[rows[j][i],rows[j+1][i],rows[j+1][k],rows[j][k]];
      const [a,b,c,d]=quad;
      const dx=b[0]-d[0],dy=b[1]-d[1],dz=(b[2]-d[2])*scale;
      const ex=c[0]-a[0],ey=c[1]-a[1],ez=(c[2]-a[2])*scale;
      const nx=dy*ez-dz*ey,ny=dz*ex-dx*ez,nz=dx*ey-dy*ex;
      if(nz>=0)continue;
      const light=.66+.32*Math.max(0,(nx*.38+ny*.55-nz*.74)/Math.hypot(nx,ny,nz));
      faces.push({quad,z:quad.reduce((sum,v)=>sum+v[2],0)/4,color:'rgb('+p.color.map(n=>Math.round(n*light)).join(',')+')'});
    }
  }
  faces.sort((a,b)=>a.z-b.z);
  for(const face of faces){
    ctx.beginPath();face.quad.forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y));ctx.closePath();
    ctx.fillStyle=ctx.strokeStyle=face.color;ctx.lineWidth=.7;ctx.fill();ctx.stroke();
  }
  if(!editing)return;
  const ratio=w/canvas.clientWidth;
  markers=points.sort((a,b)=>a.point[2]-b.point[2]);
  for(const {key,point:[x,y]} of markers){
    ctx.beginPath();ctx.arc(x,y,4*ratio,0,2*Math.PI);ctx.fillStyle=key===selected?'#ebff89':'#fff9';ctx.fill();ctx.strokeStyle='#426351';ctx.lineWidth=ratio;ctx.stroke();
    if(key===selected)ring={x,y,r:23*ratio};
  }
  ctx.beginPath();ctx.arc(ring.x,ring.y,ring.r,0,2*Math.PI);ctx.strokeStyle=['#ac633d','#458563','#667eae'][axis];ctx.lineWidth=2*ratio;ctx.stroke();
}
const view=el('view');
function draw(){
  const ratio=Math.min(window.devicePixelRatio||1,2);
  const w=Math.round(view.clientWidth*ratio),h=Math.round(view.clientHeight*ratio);
  if(!w||!h)return;
  if(view.width!==w||view.height!==h){view.width=w;view.height=h;}
  render(view,true);
}
function pointer(e){const rect=view.getBoundingClientRect(),r=view.width/rect.width;return [(e.clientX-rect.left)*r,(e.clientY-rect.top)*r,r];}
view.onpointerdown=e=>{
  if(drag)return;
  const [x,y,r]=pointer(e);
  if(pose.model==='explorer'){
    const action=startExplorerDrag(x,y,r,e.pointerType);
    if(action){drag={id:e.pointerId,action,before:copy(pose)};view.setPointerCapture(e.pointerId);}
    return;
  }
  const target=markers.slice().reverse().find(m=>Math.hypot(x-m.point[0],y-m.point[1])<8*r);
  if(pose.model==='reo'){
    if(target){drag={id:e.pointerId,x,y,target,before:copy(pose)};view.setPointerCapture(e.pointerId);}
    return;
  }
  if(target){selected=target.key;sync();return;}
  const turn=Math.abs(Math.hypot(x-ring.x,y-ring.y)-ring.r)<7*r;
  drag={id:e.pointerId,x,y,r,turn,before:copy(pose),last:Math.atan2(y-ring.y,x-ring.x),delta:0};view.setPointerCapture(e.pointerId);
};
view.onpointermove=e=>{
  if(drag?.id!==e.pointerId)return;
  const [x,y]=pointer(e);
  if(drag.action){moveExplorerDrag(drag.action,x,y);return;}
  if(drag.target){
    const {key,sx,scale}=drag.target,initial=drag.before.offsets[key]||[0,0];
    pose.offsets[key]=[clamp(initial[0]+(x-drag.x)/sx,-125,125),clamp(initial[1]+(y-drag.y)/scale,-145,145)];
    draw();return;
  }
  if(drag.turn){
    const angle=Math.atan2(y-ring.y,x-ring.x),diff=angle-drag.last;
    drag.delta+=Math.atan2(Math.sin(diff),Math.cos(diff))/rad;drag.last=angle;
    pose.angles[selected][axis]=clamp(Math.round(drag.before.angles[selected][axis]+drag.delta),-180,180);
  }else{
    pose.yaw=drag.before.yaw+(x-drag.x)/drag.r*.5;
    pose.pitch=clamp(drag.before.pitch+(y-drag.y)/drag.r*.35,-85,85);
  }
  sync();
};
view.onpointerup=view.onlostpointercapture=e=>{
  if(drag?.id!==e.pointerId)return;
  const {before,action}=drag;drag=null;
  if(action?.mode==='pivot')record(before);
  else if(action)commitExplorer(before);
  else record(before);
};
for(const button of document.querySelectorAll('[data-angle]'))button.onclick=()=>{
  const before=copy(pose);pose.yaw=Number(button.dataset.angle);pose.pitch=pose.yaw===32?8:0;record(before);
};
el('reset').onclick=()=>{const before=copy(pose);pose.angles[selected]=[0,0,0];record(before);};
function travel(from,to){
  if(!from.length)return;
  stopPlayback();
  to.push({pose:copy(pose),time:clipTime});
  const previous=from.pop();
  pose=previous.pose;clipTime=Math.min(previous.time,duration());
  saveToCollection({message:'บันทึกอัตโนมัติแล้ว'});sync();
}
el('undo').onclick=()=>travel(past,future);el('redo').onclick=()=>travel(future,past);
function canOpenPose(entry){
  return !entry.pose.rigId||Boolean(masterRigFor(entry.pose.rigId));
}
function openPose(entry){
  stopPlayback();pan=[0,0];
  selectedSharedTemplateId=null;
  if(entry?.projectId)activeProjectId=entry.projectId;
  pose=entry?copy(entry.pose):neutral(el('model').value);savedId=entry?.id||null;el('name').value=entry?.name||'ท่าใหม่';
  if(pose.characterWork?.headId)el('workCharacter').value=pose.characterWork.headId;
  clipTime=clamp(entry?.time||0,0,duration());
  if(keys().length)pose.pieceTransforms=sampleClip(clipTime);
  rememberWorkspace();
  past.length=future.length=0;status('');sync();showMotionList();
}
function openSavedPose(id){
  const entry=library.find(item=>item.id===id);
  if(entry)openPose(entry);
}
function motionThumbnail(entry){
  return entry.thumbnail??masterRigFor(entry.pose.rigId)?.sprites.find(piece=>piece.id===1).src;
}
function showLibrary(){
  const entries=projectEntries().filter(entry=>!isCharacterWork(entry)&&canOpenPose(entry));
  fillProjectSelect(el('collectionProject'));
  el('removeProject').disabled=!activeProjectId;
  el('projectState').disabled=!savedId;
  el('projectState').value=pose.projectState||'working';
  el('library').replaceChildren();
  for(const state of ['working','done']){
    for(const entry of entries.filter(item=>(item.pose.projectState||'working')===state)){
      const button=document.createElement('button');
      const thumbnail=motionThumbnail(entry);
      if(thumbnail){const image=new Image();image.src=thumbnail;image.alt='';button.append(image);}
      button.append(document.createTextNode(entry.name));
      const label=document.createElement('small');
      label.textContent=state==='done'?'เสร็จแล้ว':'กำลังทำ';
      button.append(label);
      button.onclick=()=>{el('collectionPage').close();openSavedPose(entry.id);};
      el('library').append(button);
    }
  }
  if(!entries.length)el('library').textContent='ยังไม่มีท่าที่บันทึกในโปรเจกต์';
  showMotionList();
}

function motionDescription(clip){
  return (clip.duration??.5)+' วิ · '+clip.keys.length+' คีย์';
}
function showMotionList(){
  if(!el('motionList'))return;
  const motions=motionTemplates();
  fillProjectSelect(el('motionProject'));
  el('addMotion').disabled=!activeProjectId;
  el('removeMotion').disabled=!motions.some(entry=>entry.id===savedId&&entry.projectId===activeProjectId);
  const list=el('motionList');
  const scrollTop=list.scrollTop;
  list.replaceChildren();
  for(const entry of motions){
    const button=document.createElement('button');
    button.dataset.projectId=entry.id;
    const thumbnail=motionThumbnail(entry);
    if(thumbnail){
      const image=new Image();image.src=thumbnail;image.alt='';button.append(image);
    }
    const caption=document.createElement('span');
    caption.textContent=entry.name;
    const detail=document.createElement('small');
    const shared=entry.projectId!==activeProjectId;
    detail.textContent=motionDescription(entry.pose)+(shared?' · แม่แบบร่วม':'');
    caption.append(detail);button.append(caption);
    button.setAttribute('aria-pressed',String(entry.id===currentTemplateId()));
    button.onclick=()=>{
      if(!shared){openSavedPose(entry.id);return;}
      selectedSharedTemplateId=entry.id;
      showMotionList();
      status('เลือกแม่แบบ · '+entry.name);
    };
    list.append(button);
  }
  if(!motions.length)list.textContent='ยังไม่มีโมชันที่บันทึก';
  list.scrollTop=scrollTop;
  showCharacterWork();
}
el('fresh').onclick=()=>openPose(null);
el('name').onchange=()=>{saveToCollection({message:'บันทึกอัตโนมัติแล้ว'});sync();};
el('save').onclick=()=>{
  stopPlayback();sync();
  const thumbnail=document.createElement('canvas');thumbnail.width=144;thumbnail.height=108;
  render(thumbnail,false);
  saveToCollection({thumbnail:thumbnail.toDataURL('image/webp',.7),message:'บันทึกใน PoseStudio แล้ว'});
};
el('preview').onclick=()=>{
  stopPlayback();sync();
  const canvas=document.createElement('canvas');canvas.height=1200;canvas.width=Math.max(1,Math.round(1200*view.width/view.height));
  if(el('fileStatus'))el('fileStatus').textContent='';
  render(canvas,false);el('result').src=canvas.toDataURL('image/png');el('dialog').showModal();
  for(const id of ['downloadSheet','downloadClip']){
    if(el(id))el(id).hidden=pose.model!=='explorer'||!keys().length;
  }
};
el('download').onclick=()=>{const link=document.createElement('a');link.href=el('result').src;link.download=(el('name').value.trim()||'pose')+'.png';link.click();};
function downloadFile(blob,name){
  const link=document.createElement('a'),url=URL.createObjectURL(blob);
  link.href=url;link.download=name;link.click();
  setTimeout(()=>URL.revokeObjectURL(url),1000);
}
function motionData(){
  const name=el('name').value.trim()||'motion';
  const selected=Object.values(pose.assetSlots||{});
  return {
    name,id:savedId,time:clipTime,pose:{...copy(pose),duration:duration()},
    assets:assets.filter(asset=>selected.includes(asset.id)).map(({image,backImage,bundled,...asset})=>asset)
  };
}
el('downloadClip')?.addEventListener('click',()=>{
  const data=motionData();
  downloadFile(new Blob([JSON.stringify(data)],{type:'application/json'}),data.name+'.json');
});
function motionSheet(name,layerExport,frameMode,sourceName){
  const masterSlot=pose.rigId&&pose.characterWork?.sourceId.match(
    /-(idle|walk|sit|pickup|attack|combo-1)(?:-draft)?(?:-r2)?$/)?.[1];
  if(frameMode==='fit'&&masterSlot){
    const frames={idle:28,walk:24,sit:25,pickup:13,attack:23,'combo-1':51};
    return renderGameSheet(frames[masterSlot],!pose.loop,2,128,undefined,144,layerExport,frameMode);
  }
  const clip=name.toLowerCase();
  const source=sourceName?.toLowerCase();
  const formats={
    idle1:[28,false,128,undefined,144],
    attack1:[17,true,144,undefined,144],
    walk1:[24,false,128,undefined,144],
    'beginner-sit':[17,true,128,129,144],
    combo1:[41,true,144,undefined,184]
  };
  const format=Object.keys(formats).find(key=>frameMode==='fit'&&source?
    source===key||source.startsWith(key+'-'):clip===key||(frameMode==='fit'&&clip.startsWith(key+'-')));
  const [count,end,width,ground,height]=formats[format]??[undefined,false,128,undefined,144];
  return renderGameSheet(count,end,format||frameMode?2:1,width,ground,height,layerExport,frameMode);
}

async function downloadPoseSheet(entry){
  await Promise.all(explorerImages(entry.pose).map(image=>image.decode()));
  const previous=pose;
  let sheet;
  try{
    pose=entry.pose;
    sheet=motionSheet(entry.name,undefined,'fit',entry.pose.characterWork?.sourceName);
  }finally{pose=previous;}
  downloadFile(await pngBlob(sheet),entry.name+'-sheet.png');
  return sheet.dataset.frameSize;
}

el('downloadSheet')?.addEventListener('click',async()=>{
  const message=el('fileStatus'),button=el('downloadSheet');
  const data=motionData();
  button.disabled=true;
  try{
    const size=await downloadPoseSheet(data);
    message.textContent='ดาวน์โหลดแล้ว · ขนาดต่อเฟรม '+size;
    if(data.id&&isCharacterWork(data)){
      try{markCharacterWorkExported(data.id);}
      catch{message.textContent+=' · บันทึกสถานะ Export ไม่สำเร็จ';}
    }
  }catch(error){message.textContent=error.message;}
  finally{button.disabled=false;}
});
el('close').onclick=()=>el('dialog').close();
initEditor();
initLibraryControls();
initCharacterWork();
installMotionProjects();
try{
  const workspace=JSON.parse(localStorage.getItem(workspaceKey)||'null');
  activeProjectId=collectionState.projects.find(project=>project.id===workspace?.projectId)?.id??
    collectionState.projects[0]?.id??null;
  const entry=library.find(item=>item.id===workspace?.id);
  if(entry&&canOpenPose(entry))openPose({...entry,time:Number.isFinite(workspace.time)?workspace.time:entry.time});
}catch{}
window.addEventListener('pagehide',rememberWorkspace);
new ResizeObserver(draw).observe(view);showLibrary();sync();
editorialAvatar.ready.then(draw);
Promise.all([...pieceImages.values()].map(image=>image.decode())).then(draw).catch(()=>status('โหลดภาพนักสำรวจผมเงินไม่สำเร็จ'));
