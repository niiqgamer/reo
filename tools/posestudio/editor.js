'use strict';

const assetKey='reo.poseStudio.assets.v1';
const themeKey='reo.poseStudio.theme';
const numericFields=[['x','X',-500,500],['y','Y',-500,500],['angle','หมุน °',-360,360],['size','ขนาด %',10,400]];
const defaultPivot=[26,4];
const rootPivot=()=>pose.rootPivot??(activeMasterRig()?[0,0]:defaultPivot);
const rigPivot=id=>id===2?rootPivot():pose.rigPivots?.[id]??[0,0];
const rigTargets={
  headTop:{label:'ยอดศีรษะ',parent:1,x:.53,y:.23},
  bladeTip:{label:'ปลายมีด',parent:9,x:.955,y:.475}
};
function setRigPivot(id,point){
  const value=point.map(n=>clamp(n,-160,160));
  if(id===2){pose.rootPivot=value;return;}
  pose.rigPivots??={};
  pose.rigPivots[id]=value;
}
const limbJoints=[
  {id:7,part:4,label:'ข้อศอกแขนถือมีด',x:.22,y:.53,slope:-.30,patch:.11},
  {id:9,part:4,label:'ข้อมือแขนถือมีด',x:.31,y:.73,slope:-.55,patch:.09},
  {id:10,part:3,label:'ข้อศอกแขนมือเปล่า',x:.46,y:.49,slope:-.15,patch:.15},
  {id:11,part:3,label:'ข้อมือแขนมือเปล่า',x:.67,y:.70,slope:-.25,patch:.12},
  {id:8,part:6,label:'เข่าขาใกล้',x:.51,y:.48,slope:-.12,patch:.13},
  {id:12,part:6,label:'ข้อเท้าขาใกล้',x:.45,y:.68,slope:-.05,patch:.12},
  {id:13,part:5,label:'เข่าขาไกล',x:.52,y:.43,slope:-.10,patch:.13},
  {id:14,part:5,label:'ข้อเท้าขาไกล',x:.48,y:.67,slope:-.08,patch:.12}
];
const weaponPiece={id:15,label:'อาวุธ'};
const masterRigFor=id=>typeof masterRigs==='undefined'?undefined:masterRigs.get(id);
const activeMasterRig=()=>masterRigFor(pose.rigId);
const activePieces=()=>activeMasterRig()?.sprites??pieces;
const activeJoints=()=>{
  const rig=activeMasterRig();
  return rig?limbJoints.map(joint=>({...joint,...rig.joints[joint.id]})):limbJoints;
};
const rigTarget=id=>rigTargets[id]&&{...rigTargets[id],...activeMasterRig()?.targets[id]};
const jointAvailable=joint=>!pose.assetSlots?.[joint.part];
const jointGroup=joint=>[3,4].includes(joint.part)?'arms':'legs';
const bridgeFields=[
  ['width','bridgeWidth',50,300],
  ['thickness','bridgeThickness',50,300],
  ['reach','bridgeReach',0,80]
];
const meshFields=[['front','meshFront',12,44],['back','meshBack',12,44]];
let bridgePanelOpen=false,bridgeJointId=8;
let inspectorGroup=document.getElementById('motionPanel')?'motions':'pieces';
let floorGuide=true,gridGuide=false;
let assets=[], activePiece=1, zoom=1, pan=[0,0], rigVisible=true, rigMode='move';
let clipTime=0, playing=false, playbackId, explorerHandles=[], explorerScale=1;

function pieceTransform(id, frame=pose){
  return {x:0,y:0,angle:frame.pieceAngles?.[id]||0,size:100,orbitX:0,orbitY:0,...frame.pieceTransforms?.[id]};
}

function rotatePoint([x,y],angle){
  const cos=Math.cos(angle*rad),sin=Math.sin(angle*rad);
  return [x*cos-y*sin,x*sin+y*cos];
}

function changeTransform(id, values){
  const previous=pieceTransform(id);
  if(Object.entries(values).every(([field,value])=>previous[field]===value))return;
  if(values.angle!==undefined||(id!==2&&values.size!==undefined)){
    const pivot=rigPivot(id);
    const scale=id===2?1:previous.size/100;
    const nextScale=id===2?1:(values.size??previous.size)/100;
    const [oldX,oldY]=rotatePoint(pivot.map(v=>v*scale),previous.angle);
    const [newX,newY]=rotatePoint(pivot.map(v=>v*nextScale),values.angle??previous.angle);
    values={...values,orbitX:previous.orbitX+oldX-newX,orbitY:previous.orbitY+oldY-newY};
  }
  pose.pieceTransforms??={};
  pose.pieceTransforms[id]={...previous,...values};
}

function captureFrame(){
  return Object.fromEntries([...activePieces(),...limbJoints].map(({id})=>[id,pieceTransform(id)]));
}

const duration=()=>pose.duration??.5;
const keys=()=>pose.keys??[];
function keyAtTime(){
  let nearest;
  let distance=.005;
  for(const key of keys()){
    const gap=Math.abs(key.time-clipTime);
    if(gap<distance){nearest=key;distance=gap;}
  }
  return nearest;
}

function updateCurrentKey(){
  const key=keyAtTime();
  const parts=captureFrame();
  if(key){key.parts=parts;return false;}
  const time=clamp(Number(clipTime.toFixed(6)),0,duration());
  pose.keys=[...keys(),{time,parts}].sort((a,b)=>a.time-b.time);
  return true;
}

function sampleClip(time){
  const frames=keys();
  if(!frames.length)return pose.pieceTransforms;
  const right=frames.findIndex(key=>key.time>=time);
  const b=frames[right<0?frames.length-1:right];
  const a=right<=0||b.time===time?b:frames[right-1];
  const fraction=a===b?0:(time-a.time)/(b.time-a.time);
  return Object.fromEntries([...activePieces(),...limbJoints].map(({id})=>{
    const start=pieceTransform(id,{pieceTransforms:a.parts}),end=pieceTransform(id,{pieceTransforms:b.parts});
    return [id,Object.fromEntries(Object.keys(start).map(field=>[field,start[field]+(end[field]-start[field])*fraction]))];
  }));
}

function seek(time){
  clipTime=clamp(time,0,duration());
  if(keys().length)pose.pieceTransforms=sampleClip(clipTime);
  sync();
}

function explorerAsset(id,clip=pose){
  return assets.find(asset=>asset.id===clip.assetSlots?.[id]&&(!asset.rigId||asset.rigId===clip.rigId));
}

function masterPieceImage(rig,piece){
  if(!rig.images.has(piece.id)){
    const image=new Image();
    image.onload=draw;
    image.onerror=()=>status('โหลดภาพ '+rig.name+' ไม่สำเร็จ');
    image.src=piece.src;
    rig.images.set(piece.id,image);
  }
  return rig.images.get(piece.id);
}

function explorerImages(clip=pose){
  const rig=masterRigFor(clip.rigId);
  const images=(rig?.sprites??pieces).map(piece=>explorerAsset(piece.id,clip)?.image||
    (rig?masterPieceImage(rig,piece):pieceImages.get(piece.id)));
  const backHair=explorerAsset(1,clip)?.backImage;
  if(backHair)images.push(backHair);
  return images;
}

function spriteGroundOffset(brush,width,height,groundLine,foreground){
  let top=height,bottom=-1;
  for(const layer of foreground?[brush,foreground]:[brush]){
    const pixels=layer.getImageData(0,0,width,height).data;
    for(let i=3;i<pixels.length;i+=4){
      if(pixels[i]<=20)continue;
      const y=Math.floor(i/(width*4));
      top=Math.min(top,y);
      bottom=Math.max(bottom,y);
    }
  }
  return bottom<0?0:clamp(groundLine-bottom,-top,height-1-bottom);
}

function defaultLayerDepth(id){
  return activePieces().findIndex(piece=>piece.id===id)*10;
}

function layerDepth(id){
  const value=pose.layerDepth?.[id];
  return Number.isFinite(value)?value:defaultLayerDepth(id);
}

function orderedLayers(){
  return activePieces().map((piece,index)=>({piece,index}))
    .filter(({piece})=>piece.id!==weaponPiece.id||!pose.weaponHidden)
    .sort((a,b)=>layerDepth(a.piece.id)-layerDepth(b.piece.id)||a.index-b.index);
}

function sheetCanvas(width,height){
  const canvas=document.createElement('canvas');
  canvas.width=width;canvas.height=height;
  return canvas;
}

function fittedSheetFrame(count,includeEnd,resolution,width,height,groundLine){
  const measure=sheetCanvas(704,704);
  const brush=measure.getContext('2d',{willReadFrequently:true});
  const center=measure.width/2;
  const factor=4,padding=8;
  let horizontal=width/2,vertical=height/2;
  for(let i=0;i<count;i++){
    pose.pieceTransforms=sampleClip(duration()*i/Math.max(1,includeEnd?count-1:count));
    brush.clearRect(0,0,measure.width,measure.height);
    renderExplorer(brush,false,.30*resolution/factor,measure.width,measure.height);
    const pixels=brush.getImageData(0,0,measure.width,measure.height).data;
    let left=measure.width,right=-1,top=measure.height,bottom=-1;
    for(let i=3;i<pixels.length;i+=4){
      if(!pixels[i])continue;
      const pixel=(i-3)/4,x=pixel%measure.width,y=Math.floor(pixel/measure.width);
      left=Math.min(left,x);right=Math.max(right,x);
      top=Math.min(top,y);bottom=Math.max(bottom,y);
    }
    if(right<0)continue;
    if(left===0||top===0||right===measure.width-1||bottom===measure.height-1){
      throw Error('ชิ้นส่วนอยู่ไกลจากกรอบส่งออกมากเกินไปที่เฟรม '+(i+1));
    }
    const shift=groundLine===undefined?0:groundLine*resolution-height/2-(bottom-center)*factor;
    horizontal=Math.max(horizontal,Math.max(center-left,right+1-center)*factor+padding);
    vertical=Math.max(vertical,Math.abs((top-center)*factor+shift)+padding,
      Math.abs((bottom+1-center)*factor+shift)+padding);
  }
  return {
    width:horizontal>width/2?Math.ceil(horizontal/8)*16:width,
    height:vertical>height/2?Math.ceil(vertical/8)*16:height
  };
}

function opaqueFrameEdge(brush,width,height){
  const edges=[[0,0,width,1],[0,height-1,width,1],[0,0,1,height],[width-1,0,1,height]];
  return edges.some(edge=>{
    const data=brush.getImageData(...edge).data;
    for(let i=3;i<data.length;i+=4)if(data[i]>20)return true;
    return false;
  });
}

function renderGameSheet(count=Math.min(100,Math.max(1,Math.round(duration()*10))),includeEnd=false,resolution=1,cellWidth=128,groundLine,cellHeight=144,layerExport,frameMode){
  if(explorerImages().some(image=>!image.naturalWidth))throw Error('รอให้ภาพตัวละครโหลดครบก่อนส่งออก');
  const baseHeight=cellHeight*resolution;
  let width=cellWidth*resolution,height=baseHeight;
  const savedTransforms=pose.pieceTransforms;
  try{
    if(frameMode==='fit')({width,height}=fittedSheetFrame(count,includeEnd,resolution,width,height,groundLine));
  }finally{pose.pieceTransforms=savedTransforms;}
  if(width*count>32767||height*2>32767||width*count*height*2>128000000){
    throw Error('แผ่นเฟรมใหญ่เกินไปสำหรับไฟล์เดียว · ลดระยะขยับหรือความยาวคลิป');
  }
  const sheet=sheetCanvas(width*count,height*2);
  sheet.dataset.frameSize=width+' × '+height+' px';
  const ctx=sheet.getContext('2d');
  const headFrames=layerExport?.headFrames;
  const needsForeground=layerExport&&orderedLayers().at(-1).piece.id!==1;
  const frontContext=needsForeground?sheetCanvas(sheet.width,sheet.height).getContext('2d'):null;
  if(layerExport)layerExport.foreground=frontContext?.canvas??null;
  function drawTile(context,tile,i,offset){
    context.drawImage(tile,i*width,offset);
    context.save();context.translate((i+1)*width,height);context.scale(-1,1);
    context.drawImage(tile,0,offset);context.restore();
  }
  const sameEndpoints=includeEnd&&count>1&&JSON.stringify(sampleClip(0))===JSON.stringify(sampleClip(duration()));
  try{
    for(let i=0;i<count;i++){
      if(sameEndpoints&&i===count-1){
        ctx.putImageData(ctx.getImageData(0,0,width,height*2),i*width,0);
        if(frontContext)frontContext.putImageData(frontContext.getImageData(0,0,width,height*2),i*width,0);
        if(headFrames)headFrames.push(headFrames[0]);
        break;
      }
      pose.pieceTransforms=sampleClip(duration()*i/Math.max(1,includeEnd?count-1:count));
      const tile=sheetCanvas(width,height);
      const brush=tile.getContext('2d',{willReadFrequently:groundLine!==undefined||Boolean(frameMode)});
      renderExplorer(brush,false,.30*resolution,width,height,headFrames);
      const frontBrush=frontContext?sheetCanvas(width,height).getContext('2d',{willReadFrequently:groundLine!==undefined}):null;
      if(frontBrush)renderExplorer(frontBrush,false,.30*resolution,width,height,null,true);
      if(frameMode&&!headFrames&&opaqueFrameEdge(brush,width,height)){
        throw Error('ภาพชนขอบช่องที่เฟรม '+(i+1)+(frameMode==='fixed'?' · ใช้เมนูไฟล์เพื่อดาวน์โหลดแผ่นเฟรมแบบพอดีภาพ':''));
      }
      const offset=groundLine===undefined?0:spriteGroundOffset(brush,width,height,groundLine*resolution+(height-baseHeight)/2,frontBrush);
      if(headFrames)headFrames[i][5]+=offset;
      drawTile(ctx,tile,i,offset);
      if(frontBrush)drawTile(frontContext,frontBrush.canvas,i,offset);
    }
  }finally{
    if(savedTransforms)pose.pieceTransforms=savedTransforms;
    else delete pose.pieceTransforms;
  }
  return sheet;
}

function stopPlayback(){
  playing=false;
  cancelAnimationFrame(playbackId);
}

function syncTimeline(){
  el('timeline').hidden=pose.model!=='explorer';
  if(pose.model!=='explorer')return;
  el('clipDuration').value=duration();
  el('scrub').max=duration();
  el('scrub').value=clipTime;
  el('timeLabel').textContent=clipTime.toFixed(2)+' / '+duration().toFixed(2)+' วิ';
  el('playClip').textContent=playing?'หยุด':'เล่น';
  el('playClip').disabled=!keys().length;
  const currentKey=keyAtTime();
  el('removeKey').disabled=!currentKey||playing;
  el('addKey').disabled=playing;
  el('clipDuration').disabled=playing;
  const track=el('keyTrack');
  const signature=[duration(),...keys().map(key=>key.time)].join(',');
  if(track.dataset.signature!==signature){
    track.replaceChildren(new Option('ไปที่คีย์เฟรม',''));
    const marks=el('keyMarks');
    marks.replaceChildren();
    for(const {time} of keys()){
      const mark=document.createElement('span');
      mark.style.left=(time/duration()*100)+'%';
      marks.append(mark);
      track.add(new Option('◆ '+time.toFixed(2)+' วิ',time));
    }
    track.dataset.signature=signature;
  }
  track.value=currentKey?String(currentKey.time):'';
  track.disabled=!keys().length;
}

function drawGuides(ctx,scale,w,h){
  if(!floorGuide&&!gridGuide)return;
  const ox=w/2+pan[0],floor=h/2+(22+(activeMasterRig()?.floor??174))*scale+pan[1];
  ctx.save();
  ctx.lineWidth=w/view.clientWidth;
  if(gridGuide){
    const step=25*scale;
    ctx.strokeStyle='#82948e66';ctx.beginPath();
    for(let x=((ox%step)+step)%step;x<w;x+=step){ctx.moveTo(x,0);ctx.lineTo(x,h);}
    for(let y=((floor%step)+step)%step;y<h;y+=step){ctx.moveTo(0,y);ctx.lineTo(w,y);}
    ctx.stroke();
  }
  if(floorGuide){
    ctx.strokeStyle='#a38253';ctx.beginPath();ctx.moveTo(0,floor);ctx.lineTo(w,floor);ctx.stroke();
  }
  ctx.restore();
}

function bridgeJoint(ctx,image,width,joint,motion,cx,cy,slope){
  const radius=width*joint.patch;
  const length=Math.hypot(motion.x,motion.y);
  const gap=length+radius*Math.abs(Math.sin(motion.angle*rad/2))*2;
  const settings=bridgeSettings(joint.id);
  if(pose.joinEnabled!==false&&gap<=settings.reach){
    // Stretch a narrow strip of the original fabric across the two cut edges.
    const angle=Math.atan2(motion.y,motion.x);
    const halfWidth=radius*settings.width/100+length/2;
    const halfThickness=(Math.max(1,radius*.48)+gap*.12)*settings.thickness/100;
    ctx.save();ctx.translate(cx+motion.x/2,cy+motion.y/2);ctx.rotate(length?angle:Math.atan(slope));
    ctx.beginPath();ctx.ellipse(0,0,halfWidth,halfThickness,0,0,Math.PI*2);ctx.clip();
    ctx.drawImage(image,(joint.x-joint.patch)*image.naturalWidth,(joint.y-.025)*image.naturalHeight,
      joint.patch*2*image.naturalWidth,.05*image.naturalHeight,-halfWidth,-halfThickness,2*halfWidth,2*halfThickness);
    ctx.restore();
  }
}

function bridgeSettings(id){
  const override=pose.bridgeOverrides?.[id];
  const value=(key,fallback,min,max)=>Number.isFinite(override?.[key])?clamp(override[key],min,max):fallback;
  return {
    width:value('width',100,50,300),
    thickness:value('thickness',100,50,300),
    reach:value('reach',pose.joinReach??16,0,80)
  };
}

function syncBridgeControls(){
  if(!el('bridgePanel'))return;
  const open=bridgePanelOpen&&pose.model==='explorer';
  el('bridgePanel').hidden=!open;
  el('bridgeSettings').setAttribute('aria-expanded',String(open));
  if(!open)return;
  const joints=activeJoints().filter(jointAvailable);
  const joint=joints.find(j=>j.id===activePiece)??joints.find(j=>j.id===bridgeJointId)??joints[0];
  bridgeJointId=joint?.id??null;
  const mesh=el('meshEnabled')&&joint?jointMeshSettings(bridgeJointId):null;
  el('bridgeJointName').textContent=joint?.label||'รอยต่อ';
  el('bridgeFields').hidden=!joint||Boolean(mesh?.enabled);
  el('bridgeUnavailable').hidden=Boolean(joint);
  el('bridgeEnabled').checked=pose.joinEnabled!==false;
  el('bridgePrev').disabled=joints.length<2;
  el('bridgeNext').disabled=joints.length<2;
  const changes=mesh?.enabled?pose.meshJoints?.[bridgeJointId]:pose.bridgeOverrides?.[bridgeJointId];
  el('bridgeReset').disabled=!joint||playing||!changes||Boolean(mesh?.enabled&&changes.front===undefined&&changes.back===undefined);
  if(el('meshEnabled')){
    el('meshTools').hidden=!joint;
    el('meshEnabled').checked=mesh?.enabled||false;
    el('meshEnabled').disabled=playing;
    el('meshAll').disabled=playing||joints.every(j=>jointMeshSettings(j.id).enabled);
    el('meshFields').hidden=!mesh?.enabled;
    el('meshWireRow').hidden=!mesh?.enabled;
    el('bridgeEnabledRow').hidden=Boolean(mesh?.enabled);
    if(mesh)setJointInputs(meshFields,mesh);
  }
  if(!joint)return;
  setJointInputs(bridgeFields,bridgeSettings(bridgeJointId));
}

function setJointInputs(fields,settings){
  for(const [field,id] of fields){
    const input=el(id),range=el(id+'Range');
    if(input!==document.activeElement)input.value=settings[field];
    range.value=settings[field];
    input.disabled=range.disabled=playing;
  }
}

function initBridgeControls(){
  if(!el('bridgePanel'))return;
  function choose(joint){
    if(!joint)return;
    bridgeJointId=activePiece=joint.id;
    inspectorGroup=jointGroup(joint);
  }
  el('bridgeSettings').onclick=()=>{
    bridgePanelOpen=!bridgePanelOpen;
    if(bridgePanelOpen){
      stopPlayback();
      const available=activeJoints().filter(jointAvailable);
      choose(available.find(j=>j.id===activePiece)??available.find(j=>j.id===bridgeJointId)??available[0]);
    }
    sync();
  };
  el('bridgeClose').onclick=()=>{bridgePanelOpen=false;sync();el('bridgeSettings').focus();};
  for(const [id,step] of [['bridgePrev',-1],['bridgeNext',1]]){
    el(id).onclick=()=>{
      const available=activeJoints().filter(jointAvailable);
      const index=available.findIndex(j=>j.id===bridgeJointId);
      choose(available[(index+step+available.length)%available.length]);
      sync();
    };
  }
  initJointFields(bridgeFields,'bridgeOverrides',bridgeSettings);
  el('bridgeEnabled').onchange=e=>setJointBridges(e.target.checked);
  if(el('meshEnabled')){
    initJointFields(meshFields,'meshJoints',jointMeshSettings);
    el('meshEnabled').onchange=e=>{
      if(bridgeJointId===null)return;
      const before=copy(pose);
      pose.meshJoints??={};
      pose.meshJoints[bridgeJointId]={...pose.meshJoints[bridgeJointId],enabled:e.target.checked};
      record(before);
    };
    el('meshAll').onclick=()=>{
      const before=copy(pose);
      pose.meshJoints??={};
      for(const joint of activeJoints().filter(jointAvailable)){
        pose.meshJoints[joint.id]={...pose.meshJoints[joint.id],enabled:true};
      }
      record(before);
    };
    el('meshWire').onchange=draw;
  }
  el('bridgeReset').onclick=()=>{
    const before=copy(pose);
    if(el('meshEnabled')&&jointMeshSettings(bridgeJointId).enabled){
      pose.meshJoints[bridgeJointId]={enabled:true};
    }else if(pose.bridgeOverrides?.[bridgeJointId]){
      delete pose.bridgeOverrides[bridgeJointId];
      if(!Object.keys(pose.bridgeOverrides).length)delete pose.bridgeOverrides;
    }
    record(before);
  };
}

function initJointFields(fields,collection,getSettings){
  for(const [field,id,min,max] of fields){
    const input=el(id),range=el(id+'Range');
    for(const control of [input,range]){
      let before;
      function update(){
        if(bridgeJointId===null||!Number.isFinite(control.valueAsNumber))return;
        const value=clamp(control.valueAsNumber,min,max);
        if(value===getSettings(bridgeJointId)[field])return;
        before??=copy(pose);
        pose[collection]??={};
        pose[collection][bridgeJointId]??={};
        pose[collection][bridgeJointId][field]=value;
        syncBridgeControls();
        draw();
      }
      control.oninput=update;
      control.onchange=()=>{
        update();
        input.value=getSettings(bridgeJointId)[field];
        if(before)record(before);
        before=null;
      };
    }
  }
}

function setJointBridges(enabled){
  const before=copy(pose);pose.joinEnabled=enabled;record(before);
}

function drawLimb(ctx,image,width,height,left,top,joints,points,parent,wireId){
  if(typeof drawMeshLimb==='function'&&drawMeshLimb(ctx,image,width,height,left,top,joints,points,parent,wireId))return;
  function drawSection(upper,lower){
    ctx.save();
    if(upper||lower){
      ctx.beginPath();
      ctx.moveTo(0,upper?upper(0):0);
      ctx.lineTo(width,upper?upper(width):0);
      ctx.lineTo(width,lower?lower(width):height);
      ctx.lineTo(0,lower?lower(0):height);
      ctx.closePath();ctx.clip();
    }
    ctx.drawImage(image,0,0,width,height);
    ctx.restore();
  }
  ctx.save();ctx.translate(left,top);
  let previousEdge;
  for(const joint of joints){
    const {id}=joint,motion=pieceTransform(id);
    const cx=width*joint.x,cy=height*joint.y,slope=joint.slope*height/width;
    const [px,py]=rigPivot(id),inverse=ctx.getTransform().inverse();
    const x=motion.x+motion.orbitX,y=motion.y+motion.orbitY;
    if(x||y||motion.angle){
      const edge=u=>cy+(u-cx)*slope;
      drawSection(previousEdge,edge);
      bridgeJoint(ctx,image,width,joint,{...motion,x,y},cx,cy,slope);
      ctx.translate(cx+x,cy+y);
      ctx.rotate(motion.angle*rad);
      ctx.translate(-cx,-cy);
      previousEdge=edge;
    }
    addRigHandle(ctx,points,id,parent,cx+px,cy+py,inverse);
    parent=id;
  }
  if(parent===9&&!activeMasterRig())addRigTarget(ctx,points,'bladeTip',width,height);
  drawSection(previousEdge);
  ctx.restore();
}

function addRigHandle(ctx,points,id,parent,x,y,inverse){
  const matrix=ctx.getTransform();
  const point=new DOMPoint(x,y).matrixTransform(matrix);
  points.push({id,parent,point:[point.x,point.y],inverse,pivotInverse:matrix.inverse()});
}

function addRigTarget(ctx,points,id,width,height){
  const {parent,x,y}=rigTarget(id),[px,py]=rigPivot(id);
  addRigHandle(ctx,points,id,parent,width*x+px,height*y+py);
}

function rigColor(id){
  if(id==='bladeTip'||id===weaponPiece.id)return '#f6d372';
  if([4,6,7,8,9,12].includes(id))return '#f4ac62';
  if([3,5,10,11,13,14].includes(id))return '#81c9ed';
  return '#f1f1ea';
}

function moveToPiece(ctx,piece,transform){
  if(piece.id===2)return;
  ctx.translate(piece.x+transform.x+transform.orbitX,piece.y+transform.y+transform.orbitY);
  ctx.rotate(transform.angle*rad);
}

function applyWeaponParent(ctx,arm,joints){
  const transform=pieceTransform(arm.id);
  moveToPiece(ctx,arm,transform);
  ctx.scale(transform.size/100,transform.size/100);
  if(!joints.length)return arm.id;

  // Carry the attachment through the arm's elbow and wrist transforms.
  const anchorX=arm.w*arm.px,anchorY=arm.h*arm.py;
  ctx.translate(-anchorX,-anchorY);
  for(const joint of joints){
    const motion=pieceTransform(joint.id);
    const cx=arm.w*joint.x,cy=arm.h*joint.y;
    ctx.translate(cx+motion.x+motion.orbitX,cy+motion.y+motion.orbitY);
    ctx.rotate(motion.angle*rad);
    ctx.translate(-cx,-cy);
  }
  ctx.translate(anchorX,anchorY);
  return joints.at(-1).id;
}

function renderExplorer(ctx,editing,scale,w,h,headFrames,foreground=false,equipmentPreview){
  const images=explorerImages();
  const ready=images.every(image=>image.naturalWidth);
  if(editing){explorerHandles=[];el('preview').disabled=!ready;}
  if(editing)drawGuides(ctx,scale,w,h);
  if(!ready)return;
  explorerScale=editing?scale:explorerScale;
  const root=pieceTransform(2);
  ctx.save();
  ctx.translate(w/2+(editing?pan[0]:0),h/2+22*scale+(editing?pan[1]:0));
  ctx.scale(scale,scale);
  ctx.translate(root.x+root.orbitX,root.y+root.orbitY);
  ctx.rotate(root.angle*rad);
  const points=[];
  const ordered=orderedLayers();
  const body=activePieces();
  const joints=activeJoints().filter(joint=>!explorerAsset(joint.part));
  const rightArm=body.find(piece=>piece.id===4);
  const headIndex=ordered.findIndex(({piece})=>piece.id===1);
  const headAsset=explorerAsset(1);
  if(!foreground&&headAsset?.backImage){
    const head=ordered[headIndex].piece, motion=pieceTransform(1);
    const width=head.w*headAsset.size/100;
    const height=width*headAsset.image.naturalHeight/headAsset.image.naturalWidth;
    ctx.save();
    moveToPiece(ctx,head,motion);
    ctx.scale(motion.size/100,motion.size/100);
    // The neck stays anchored while the ends trail the tilt of the rig.
    ctx.transform(1,0,clamp(-(root.angle+motion.angle)*rad*.3,-.08,.08),1,0,0);
    ctx.drawImage(headAsset.backImage,-width*headAsset.px,-height*headAsset.py,width,height);
    ctx.restore();
  }
  for(const [drawIndex,{index,piece}] of ordered.entries()){
    if(foreground&&drawIndex<=headIndex)continue;
    if(headFrames&&drawIndex>headIndex)break;
    const {id}=piece,transform=pieceTransform(id);
    ctx.save();
    const isWeapon=id===weaponPiece.id;
    const parent=isWeapon?applyWeaponParent(ctx,rightArm,joints.filter(joint=>joint.part===4)):2;
    const inverse=ctx.getTransform().inverse();
    moveToPiece(ctx,piece,transform);
    if(id===2)addRigHandle(ctx,points,id,2,...rootPivot(),inverse);
    const asset=explorerAsset(id),image=images[index];
    ctx.scale(transform.size/100,transform.size/100);
    if(id===1&&headFrames){
      const {a,b,c,d,e,f}=ctx.getTransform();
      headFrames.push([a,b,c,d,e,f]);
      ctx.restore();
      continue;
    }
    if(id!==2)addRigHandle(ctx,points,id,parent,...rigPivot(id),inverse);
    const width=asset?piece.w*asset.size/100:piece.w;
    const height=asset?width*image.naturalHeight/image.naturalWidth:piece.h;
    const left=-width*(asset?.px??piece.px),top=-height*(asset?.py??piece.py);
    const pieceJoints=joints.filter(joint=>joint.part===id);
    const wireId=editing&&!playing&&bridgePanelOpen&&el('meshWire')?.checked?bridgeJointId:null;
    if(pieceJoints.length)drawLimb(ctx,image,width,height,left,top,pieceJoints,points,id,wireId);
    else{
      if(isWeapon&&equipmentPreview?.drawSword)equipmentPreview.drawSword(ctx,piece);
      else ctx.drawImage(image,left,top,width,height);
      if(id===1||isWeapon){
        ctx.translate(left,top);
        addRigTarget(ctx,points,id===1?'headTop':'bladeTip',width,height);
      }
    }
    ctx.restore();
    if(id===3&&equipmentPreview?.drawShield&&pieceJoints.length){
      const wrist=pieceJoints.at(-1);
      ctx.save();
      applyWeaponParent(ctx,piece,pieceJoints);
      ctx.translate(piece.w*(wrist.x-piece.px),piece.h*(wrist.y-piece.py));
      equipmentPreview.drawShield(ctx);
      ctx.restore();
    }
  }
  ctx.restore();
  if(!editing||!rigVisible||playing)return;
  explorerHandles=points;
  const ratio=w/view.clientWidth;
  ctx.lineWidth=1.5*ratio;
  for(const {id,point,parent} of points){
    if(id===parent)continue;
    ctx.strokeStyle=rigColor(id);
    ctx.beginPath();ctx.moveTo(...points.find(p=>p.id===parent).point);ctx.lineTo(...point);ctx.stroke();
  }
  for(const {id,point} of points){
    const selected=id===activePiece;
    ctx.strokeStyle=rigColor(id);
    ctx.beginPath();ctx.arc(...point,(selected?5.5:4.3)*ratio,0,2*Math.PI);
    ctx.fillStyle=selected?rigColor(id):'#263032';ctx.fill();ctx.stroke();
    if(selected&&rigMode==='rotate'&&!rigTargets[id]){
      ctx.beginPath();ctx.arc(...point,24*ratio,0,2*Math.PI);ctx.stroke();
    }
  }
}

function startExplorerDrag(x,y,ratio,pointerType){
  if(playing)return;
  const distance=handle=>Math.hypot(x-handle.point[0],y-handle.point[1]);
  const hit=[...explorerHandles]
    .filter(handle=>rigMode!=='move'||!rigTargets[handle.id])
    .sort((a,b)=>distance(a)-distance(b))[0];
  const ringHit=rigMode==='rotate'&&explorerHandles.find(
    p=>p.id===activePiece&&!rigTargets[p.id]&&Math.abs(distance(p)-24*ratio)<7*ratio);
  const hitDistance=(pointerType==='touch'?15:9)*ratio;
  const handle=hit&&distance(hit)<Math.min(hitDistance,ringHit?6*ratio:Infinity)?hit:ringHit;
  if(!handle)return {mode:'pan',origin:[x,y],initial:[...pan]};
  activePiece=handle.id;
  const target=rigTarget(handle.id);
  const joint=limbJoints.find(joint=>joint.id===(target?.parent??handle.id));
  inspectorGroup=joint?jointGroup(joint):'pieces';
  sync();
  if(rigMode==='pivot')return {mode:'pivot',handle,origin:[x,y],initial:[...rigPivot(handle.id)]};
  const control=target?explorerHandles.find(point=>point.id===target.parent):handle;
  return {mode:rigMode,handle:control,origin:[x,y],initial:pieceTransform(control.id)};
}

function moveExplorerDrag(action,x,y){
  const dx=x-action.origin[0],dy=y-action.origin[1];
  if(action.mode==='pan'){
    pan=[action.initial[0]+dx,action.initial[1]+dy];
  }else if(action.mode==='pivot'){
    const {a,b,c,d}=action.handle.pivotInverse;
    setRigPivot(action.handle.id,[action.initial[0]+a*dx+c*dy,action.initial[1]+b*dx+d*dy]);
  }else{
    const {id,point}=action.handle;
    if(action.mode==='move'){
      const inverse=action.handle.inverse;
      const localX=id===2?dx/explorerScale:inverse.a*dx+inverse.c*dy;
      const localY=id===2?dy/explorerScale:inverse.b*dx+inverse.d*dy;
      changeTransform(id,{x:clamp(action.initial.x+localX,-500,500),y:clamp(action.initial.y+localY,-500,500)});
    }else if(Math.hypot(dx,dy)>2){
      const current=Math.atan2(y-point[1],x-point[0]);
      const start=action.last??(Math.hypot(action.origin[0]-point[0],action.origin[1]-point[1])>3
        ?Math.atan2(action.origin[1]-point[1],action.origin[0]-point[0]):current);
      const delta=current-start;
      action.last=current;
      action.turn=(action.turn||0)+Math.atan2(Math.sin(delta),Math.cos(delta))/rad;
      changeTransform(id,{angle:clamp(action.initial.angle+action.turn,-360,360)});
    }
  }
  syncPieceRows();
  draw();
}

function syncPieceRows(){
  const rig=activeMasterRig();
  const body=activePieces();
  const joints=activeJoints();
  const labels=new Map([...body,...joints].map(part=>[part.id,part.label]));
  const showingMotions=inspectorGroup==='motions';
  const showingDepth=inspectorGroup==='depth';
  const showingList=showingMotions||showingDepth;
  for(const id of ['pieceRows','inspectorTools','pivotFields'])el(id).hidden=showingList;
  if(el('motionPanel'))el('motionPanel').hidden=!showingMotions;
  if(el('depthPanel')){
    el('depthPanel').hidden=!showingDepth;
    for(const input of el('depthRows').querySelectorAll('input')){
      const id=Number(input.dataset.layer),label=labels.get(id);
      const row=input.closest('tr');
      row.hidden=!label;
      if(!label)continue;
      if(row.firstElementChild.textContent!==label){
        row.firstElementChild.textContent=label;
        input.setAttribute('aria-label','Depth '+label);
      }
      input.disabled=playing;
      if(input!==document.activeElement)input.value=layerDepth(id);
    }
    el('resetDepth').disabled=playing||!pose.layerDepth;
  }
  const weapon=el('showWeapon');
  if(weapon){
    weapon.parentElement.hidden=!rig||inspectorGroup!=='pieces';
    weapon.checked=!pose.weaponHidden;
    weapon.disabled=playing;
  }
  document.querySelector('.piece-columns')?.toggleAttribute('hidden',showingList);
  if(!rig&&activePiece===weaponPiece.id)activePiece=1;
  const selectedJoint=joints.find(joint=>joint.id===(rigTarget(activePiece)?.parent??activePiece));
  if(selectedJoint&&!jointAvailable(selectedJoint))activePiece=selectedJoint.part;
  for(const row of el('pieceRows').children){
    const id=Number(row.dataset.piece),transform=pieceTransform(id);
    const joint=joints.find(joint=>joint.id===id),label=labels.get(id);
    row.hidden=!label||(joint?inspectorGroup!==jointGroup(joint)||!jointAvailable(joint):inspectorGroup!=='pieces');
    if(!label)continue;
    const renamed=row.firstElementChild.textContent!==label;
    if(renamed){
      row.firstElementChild.textContent=label;
      row.querySelector('button')?.setAttribute('aria-label','เปลี่ยนภาพ '+label);
    }
    row.dataset.selected=id===activePiece;
    for(const input of row.querySelectorAll('input')){
      input.disabled=playing;
      if(renamed){
        const title=input.type==='range'?'แถบขนาด':numericFields.find(([field])=>field===input.dataset.field)[1];
        input.setAttribute('aria-label',label+' '+title);
      }
      if(input.type==='range'||input!==document.activeElement)input.value=Number(transform[input.dataset.field].toFixed(2));
    }
  }
  el('joinEnabled').checked=pose.joinEnabled!==false;
  el('joinReach').value=pose.joinReach??16;
  el('joinValue').textContent=el('joinReach').value;
  const selectedLabel=rigTarget(activePiece)?.label??labels.get(activePiece);
  el('pivotName').textContent=selectedLabel;
  for(const [index,id] of ['pivotX','pivotY'].entries()){
    const input=el(id);
    input.disabled=playing;
    input.setAttribute('aria-label','ตำแหน่งจุด '+selectedLabel+' '+(index?'Y':'X'));
    if(input!==document.activeElement)input.value=Number(rigPivot(activePiece)[index].toFixed(2));
  }
  el('resetPivot').disabled=playing;
  for(const button of el('inspectorGroups').children){
    button.setAttribute('aria-pressed',String(button.dataset.group===inspectorGroup));
  }
  el('noJointArt').hidden=showingList||inspectorGroup==='pieces'||joints.some(joint=>jointGroup(joint)===inspectorGroup&&jointAvailable(joint));
  syncBridgeControls();
}

function imageForAsset(asset){
  const image=new Image();
  image.onload=draw;
  image.src=asset.src;
  if(!asset.backSrc)return {...asset,image};
  const backImage=new Image();
  backImage.onload=draw;
  backImage.src=asset.backSrc;
  return {...asset,image,backImage};
}

function showAssets(slot,resetSettings=true){
  const rig=activeMasterRig();
  const body=activePieces();
  const dropdown=el('assetSlot');
  const piece=body.find(p=>p.id===slot)??body.find(p=>p.id===1);
  slot=piece.id;
  dropdown.replaceChildren(...[...body].sort((a,b)=>a.id-b.id).map(part=>new Option(part.label,part.id)));
  el('assetSlot').value=slot;
  if(resetSettings){
    el('assetSize').value=100;
    el('assetX').value=Math.round(piece.px*100);
    el('assetY').value=Math.round(piece.py*100);
    el('assetMessage').textContent='';
  }
  const list=el('assetList');
  list.replaceChildren();
  const choices=assets.filter(asset=>asset.slot===slot&&
    (asset.rigId?asset.rigId===pose.rigId:!rig||!asset.bundled));
  if(rig||slot!==1||typeof explorerHeads==='undefined')choices.unshift({src:piece.src??explorerArt[slot],name:'ภาพเริ่มต้น'});
  for(const asset of choices){
    const button=document.createElement('button'), image=new Image();
    image.src=asset.src;
    image.alt='';
    button.append(image,document.createTextNode(asset.name));
    button.setAttribute('aria-pressed',String((asset.id||undefined)===pose.assetSlots?.[slot]));
    button.onclick=()=>{
      const before=copy(pose);
      pose.assetSlots??={};
      if(asset.id)pose.assetSlots[slot]=asset.id;
      else delete pose.assetSlots[slot];
      record(before);
      el('assetPage').close();
    };
    list.append(button);
  }
}

async function importAsset(event){
  event.preventDefault();
  const file=el('assetFile').files[0],slot=Number(el('assetSlot').value);
  const size=el('assetSize').valueAsNumber,px=el('assetX').valueAsNumber/100,py=el('assetY').valueAsNumber/100;
  const message=el('assetMessage'),submit=event.submitter;
  if(!file)return;
  submit.disabled=true;
  try{
    if(file.type&&file.type!=='image/png')throw Error('เลือกไฟล์ PNG');
    const url=URL.createObjectURL(file);
    const image=new Image();
    image.src=url;
    const canvas=document.createElement('canvas');
    try{
      await image.decode();
      const scale=Math.min(1,900/Math.max(image.naturalWidth,image.naturalHeight));
      canvas.width=Math.max(1,Math.round(image.naturalWidth*scale));
      canvas.height=Math.max(1,Math.round(image.naturalHeight*scale));
      canvas.getContext('2d').drawImage(image,0,0,canvas.width,canvas.height);
    }finally{URL.revokeObjectURL(url);}
    const asset={id:newProjectId(),slot,size,px,py,name:file.name,src:canvas.toDataURL('image/webp',.93)};
    const next=[...assets.filter(entry=>!entry.bundled).map(({image,backImage,...entry})=>entry),asset];
    localStorage.setItem(assetKey,JSON.stringify(next));
    assets.push(imageForAsset(asset));
    el('assetFile').value='';
    showAssets(Number(el('assetSlot').value),false);
    message.textContent='เพิ่มเข้าคลังแล้ว · '+file.name;
  }catch(error){
    message.textContent=error.name==='QuotaExceededError'?'พื้นที่เก็บภาพในเบราว์เซอร์เต็ม':'เปิดหรือบันทึกภาพ PNG ไม่สำเร็จ';
  }finally{submit.disabled=false;}
}

function initDepthControls(){
  const rows=el('depthRows');
  if(!rows)return;
  for(const piece of [...pieces,weaponPiece].reverse()){
    const row=rows.insertRow();
    row.insertCell().textContent=piece.label;
    const input=document.createElement('input');
    input.type='number';input.min=-99;input.max=99;input.step=1;
    input.dataset.layer=piece.id;
    input.setAttribute('aria-label','Depth '+piece.label);
    input.onchange=()=>{
      const before=copy(pose);
      if(Number.isFinite(input.valueAsNumber)){
        const value=clamp(Math.round(input.valueAsNumber),-99,99);
        const defaultValue=defaultLayerDepth(piece.id);
        pose.layerDepth??={};
        if(value===defaultValue)delete pose.layerDepth[piece.id];
        else pose.layerDepth[piece.id]=value;
        if(!Object.keys(pose.layerDepth).length)delete pose.layerDepth;
      }
      input.value=layerDepth(piece.id);
      record(before);
    };
    row.insertCell().append(input);
  }
  el('resetDepth').onclick=()=>{
    const before=copy(pose);
    delete pose.layerDepth;
    record(before);
  };
}

const workspaceTabs=[['stageTab','stage'],['partsTab','parts'],['workTab','work']];

function selectWorkspace(panel){
  document.body.dataset.workspace=panel;
  for(const [id,value] of workspaceTabs)el(id)?.setAttribute('aria-pressed',String(panel===value));
}

function initEditor(){
  try{assets=JSON.parse(localStorage.getItem(assetKey)||'[]').map(imageForAsset);}
  catch{status('อ่านคลังแอสเซ็ตไม่ได้');}
  if(typeof masterRigs!=='undefined'){
    for(const rig of masterRigs.values()){
      assets.unshift(...rig.headAssets.map(asset=>imageForAsset({...asset,bundled:true})));
    }
  }
  if(typeof explorerHeads!=='undefined'){
    const variants=Object.entries(explorerHeads.byBody).flatMap(([body,heads])=>
      heads.map((head,index)=>({
        id:body==='male'&&index===0?null:head.id,bundled:true,slot:1,
        name:(body==='male'?'ชาย ':'หญิง ')+(index+1),
        size:100*head.width/183,px:head.px,py:head.py,src:head.image.src,image:head.image
      })));
    assets.unshift(...variants);
    explorerHeads.ready.then(draw);
  }
  function theme(value){
    document.documentElement.dataset.theme=value;
    el('theme').textContent=value==='dim'?'Dim':'Light';
    el('theme').setAttribute('aria-pressed',String(value==='dim'));
  }
  let storedTheme;
  try{storedTheme=localStorage.getItem(themeKey);}catch{}
  theme(storedTheme==='light'?'light':'dim');
  el('theme').onclick=()=>{
    const next=document.documentElement.dataset.theme==='dim'?'light':'dim';
    theme(next);
    try{localStorage.setItem(themeKey,next);}catch{}
  };
  function setZoom(value,anchor){
    const next=clamp(value,.5,3);
    if(anchor&&pose.model==='explorer'){
      const ratio=next/zoom;
      const [x,y]=anchor;
      pan=[x-view.width/2-(x-view.width/2-pan[0])*ratio,
        y-view.height/2-(y-view.height/2-pan[1])*ratio];
    }
    zoom=next;
    el('zoomReset').textContent=Math.round(zoom*100)+'%';
    draw();
  }
  el('zoomOut').onclick=()=>setZoom(zoom-.25);
  el('zoomIn').onclick=()=>setZoom(zoom+.25);
  el('zoomReset').onclick=()=>{pan=[0,0];setZoom(1);};
  view.addEventListener('wheel',event=>{
    event.preventDefault();
    if(drag||!event.deltaY)return;
    const unit=event.deltaMode===1?16:event.deltaMode===2?view.clientHeight:1;
    const delta=clamp(event.deltaY*unit,-160,160);
    setZoom(zoom*Math.exp(-delta*.0025),pointer(event));
  },{passive:false});
  for(const [id,toggle] of [['floorGuide',()=>floorGuide=!floorGuide],['gridGuide',()=>gridGuide=!gridGuide]]){
    el(id).onclick=()=>{el(id).setAttribute('aria-pressed',String(toggle()));draw();};
  }
  el('joinEnabled').onchange=e=>setJointBridges(e.target.checked);
  initBridgeControls();
  initDepthControls();
  el('joinReach').oninput=e=>{el('joinValue').textContent=e.target.value;};
  el('joinReach').onchange=e=>{
    const before=copy(pose);pose.joinReach=e.target.valueAsNumber;record(before);
  };
  el('rig').onclick=()=>{
    rigVisible=!rigVisible;
    el('rig').setAttribute('aria-pressed',String(rigVisible));
    draw();
  };
  const rigModes=[['moveRig','move'],['rotateRig','rotate'],['pivotRig','pivot']];
  for(const [button,mode] of rigModes){
    el(button).onclick=()=>{
      rigMode=mode;
      if(mode==='pivot'){
        rigVisible=true;
        el('rig').setAttribute('aria-pressed','true');
      }
      for(const [id,value] of rigModes)el(id).setAttribute('aria-pressed',String(mode===value));
      syncPieceRows();
      draw();
    };
  }
  for(const [index,id] of ['pivotX','pivotY'].entries()){
    const input=el(id);
    input.onchange=()=>{
      const value=input.valueAsNumber,before=copy(pose);
      if(Number.isFinite(value)){
        const point=[...rigPivot(activePiece)];
        point[index]=value;
        setRigPivot(activePiece,point);
      }
      input.value=Number(rigPivot(activePiece)[index].toFixed(2));
      record(before);
    };
  }
  el('resetPivot').onclick=()=>{
    const before=copy(pose);
    if(activePiece===2)delete pose.rootPivot;
    else if(pose.rigPivots)delete pose.rigPivots[activePiece];
    record(before);
  };
  for(const [id,panel] of workspaceTabs){
    const tab=el(id);
    if(tab)tab.onclick=()=>selectWorkspace(panel);
  }
  document.addEventListener('keydown',event=>{
    if(event.key==='Enter'&&event.target.matches('main input[type=number]')){
      event.preventDefault();
      event.target.blur();
    }
  });
  function openAssets(slot){
    stopPlayback();sync();
    showAssets(slot);
    el('assetPage').showModal();
  }
  for(const button of el('inspectorGroups').children){
    button.onclick=()=>{
      inspectorGroup=button.dataset.group;
      syncPieceRows();
      draw();
    };
  }
  const columnLabels=document.createElement('div');
  columnLabels.className='piece-columns';
  columnLabels.setAttribute('aria-hidden','true');
  for(const title of ['ชิ้นส่วน','X','Y','หมุน °','ขนาด %','']){
    const label=document.createElement('span');
    label.textContent=title;
    columnLabels.append(label);
  }
  el('pieceRows').before(columnLabels);
  for(const piece of [...pieces,weaponPiece,...limbJoints].sort((a,b)=>a.id-b.id)){
    const isJoint=Boolean(piece.part);
    const row=document.createElement('div'), name=document.createElement('strong'), button=document.createElement('button');
    row.className='piece-row';
    row.dataset.piece=piece.id;
    name.textContent=piece.label;
    button.textContent='เปลี่ยน';
    button.setAttribute('aria-label','เปลี่ยนภาพ '+piece.label);
    button.onclick=()=>openAssets(piece.id);
    row.append(name);
    if(!isJoint)row.append(button);
    else name.classList.add('joint-name');
    for(const [field,title,min,max] of numericFields.filter(([field])=>!isJoint||field!=='size')){
      const label=document.createElement('label'),input=document.createElement('input');
      label.textContent=title;
      input.dataset.field=field;
      input.type='number';input.min=min;input.max=max;input.step='any';
      input.setAttribute('aria-label',piece.label+' '+title);
      input.onfocus=()=>{activePiece=piece.id;syncPieceRows();draw();};
      input.onchange=()=>{
        const before=copy(pose),value=input.valueAsNumber;
        if(Number.isFinite(value))changeTransform(piece.id,{[field]:clamp(value,min,max)});
        input.value=pieceTransform(piece.id)[field];
        commitExplorer(before);
      };
      label.append(input);
      row.append(label);
    }
    if(!isJoint){
      const range=document.createElement('input');
      range.type='range';range.min=10;range.max=400;range.step=1;range.dataset.field='size';
      range.className='size-slider';
      range.setAttribute('aria-label','แถบขนาด '+piece.label);
      let before;
      range.oninput=()=>{
        before??=copy(pose);
        activePiece=piece.id;
        changeTransform(piece.id,{size:range.valueAsNumber});
        syncPieceRows();draw();
      };
      range.onchange=()=>{if(before)commitExplorer(before);before=null;};
      row.append(range);
    }
    el('pieceRows').append(row);
  }
  const weapon=el('showWeapon');
  if(weapon)weapon.onchange=()=>{
    const before=copy(pose);
    if(weapon.checked)delete pose.weaponHidden;
    else pose.weaponHidden=true;
    record(before);
  };
  el('assets').onclick=()=>{
    const id=rigTarget(activePiece)?.parent??activePiece;
    openAssets(limbJoints.find(joint=>joint.id===id)?.part??id);
  };
  el('assetSlot').onchange=e=>showAssets(Number(e.target.value));
  el('assetForm').onsubmit=importAsset;
  el('collection').onclick=()=>{
    stopPlayback();sync();
    el('projectState').value=pose.projectState||'working';
    showLibrary();
    el('collectionPage').showModal();
  };
  el('projectState').onchange=e=>{pose.projectState=e.target.value;el('save').click();};
  for(const button of document.querySelectorAll('[data-close]'))button.onclick=()=>el(button.dataset.close).close();
  el('scrub').oninput=e=>{stopPlayback();seek(e.target.valueAsNumber);};
  el('scrub').onchange=rememberWorkspace;
  el('keyTrack').onchange=e=>{
    if(e.target.value!==''){stopPlayback();seek(Number(e.target.value));rememberWorkspace();}
  };
  el('clipDuration').onchange=e=>{
    const before=copy(pose);
    const minimum=Math.max(.1,keys().at(-1)?.time||0);
    pose.duration=Math.round(clamp(e.target.valueAsNumber||duration(),minimum,60)*100)/100;
    clipTime=Math.min(clipTime,duration());
    record(before);
  };
  el('addKey').onclick=()=>{
    const before=copy(pose);
    updateCurrentKey();
    record(before);
  };
  el('removeKey').onclick=()=>{
    const before=copy(pose);
    pose.keys=keys().filter(key=>key!==keyAtTime());
    seek(clipTime);
    record(before);
  };
  el('playClip').onclick=()=>{
    if(playing){stopPlayback();sync();return;}
    const offset=clipTime>=duration()?0:clipTime;
    const start=performance.now();
    playing=true;
    sync();
    function step(now){
      const time=offset+(now-start)/1000;
      const length=duration();
      if(time>=length&&pose.loop!==true)stopPlayback();
      seek(pose.loop===true?time%length:time);
      if(playing)playbackId=requestAnimationFrame(step);
    }
    playbackId=requestAnimationFrame(step);
  };
}

function commitExplorer(before){
  const changed=JSON.stringify(before)!==JSON.stringify(pose);
  const created=changed&&updateCurrentKey();
  record(before,created?'เพิ่มคีย์ที่ '+clipTime.toFixed(2)+' วิ':'อัปเดตคีย์');
}

function newProjectId(){
  return crypto.randomUUID?.()??Array.from(crypto.getRandomValues(new Uint32Array(4)),n=>n.toString(16).padStart(8,'0')).join('');
}
