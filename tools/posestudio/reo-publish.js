'use strict';

const reoFolderOptions={mode:'readwrite'};
const reoMotionSlots=new Set(['idle1','attack1','walk1','beginner-sit','combo1']);
let reoFolder=null,reoFolderReady=false,publishingMotion=false;

function refreshReoPublish(){
  el('publishMotion').disabled=!reoFolderReady||publishingMotion||pose.model!=='explorer'||!keys().length;
}

function folderDatabase(){
  return new Promise((resolve,reject)=>{
    const request=indexedDB.open('reo.posestudio.workspace',1);
    request.onupgradeneeded=()=>request.result.createObjectStore('settings');
    request.onsuccess=()=>resolve(request.result);
    request.onerror=()=>reject(request.error);
  });
}

async function storedReoFolder(folder){
  const database=await folderDatabase();
  try{
    return await new Promise((resolve,reject)=>{
      const reading=folder===undefined;
      const transaction=database.transaction('settings',reading?'readonly':'readwrite');
      const settings=transaction.objectStore('settings');
      const request=reading?settings.get('projectFolder'):
        folder?settings.put(folder,'projectFolder'):settings.delete('projectFolder');
      transaction.oncomplete=()=>resolve(request.result);
      transaction.onabort=transaction.onerror=()=>reject(transaction.error||request.error);
    });
  }finally{database.close();}
}

async function reoPaths(root){
  try{
    const dist=await root.getDirectoryHandle('dist');
    await dist.getFileHandle('game.js');
    const tools=await root.getDirectoryHandle('tools');
    const studio=await tools.getDirectoryHandle('posestudio');
    await studio.getFileHandle('studio.js');
    const sprites=await dist.getDirectoryHandle('sprites');
    return {studio,gameArt:await sprites.getDirectoryHandle('editorial-avatar')};
  }catch(error){
    if(error.name==='NotFoundError'||error.name==='TypeMismatchError'){
      throw Error('เลือกโฟลเดอร์ REO ที่มีทั้ง dist และ tools');
    }
    throw error;
  }
}

async function destinationPaths(){
  if(reoFolder){
    const permission=await reoFolder.queryPermission(reoFolderOptions);
    if(permission==='granted'||await reoFolder.requestPermission(reoFolderOptions)==='granted'){
      return reoPaths(reoFolder);
    }
    reoFolder=null;
    await storedReoFolder(null).catch(()=>{});
    throw Error('ยังไม่ได้สิทธิ์เขียนไฟล์ กดส่งอีกครั้งเพื่อเลือกโฟลเดอร์ REO');
  }
  const folder=await window.showDirectoryPicker({id:'reo-project',...reoFolderOptions});
  const paths=await reoPaths(folder);
  reoFolder=folder;
  await storedReoFolder(folder).catch(()=>{});
  return paths;
}

async function writeMotionFile(directory,name,data){
  const file=await directory.getFileHandle(name,{create:true});
  const writer=await file.createWritable({mode:'exclusive'});
  try{
    await writer.write(data);
    await writer.close();
  }catch(error){
    await writer.abort().catch(()=>{});
    throw error;
  }
}

function sheetBlob(data){
  const current=pose;
  try{
    pose=data.pose;
    const sheet=motionSheet(data.name);
    return new Promise((resolve,reject)=>sheet.toBlob(
      blob=>blob?resolve(blob):reject(Error('สร้างแผ่นเฟรมไม่สำเร็จ')),'image/png'));
  }finally{pose=current;}
}

async function publishCurrentMotion(){
  const message=el('publishStatus');
  if(!window.showDirectoryPicker){
    message.textContent='เปิด PoseStudio ใน Chrome หรือ Edge เพื่อเลือกโฟลเดอร์ REO หรือใช้ปุ่มดาวน์โหลดในเมนู PNG';
    return;
  }
  stopPlayback();sync();
  const data=motionData();
  const slot=data.name.toLowerCase();
  const goesInGame=reoMotionSlots.has(slot);
  const base=goesInGame?slot:
    'motion-'+(data.name.normalize('NFKC').replace(/[^\p{L}\p{M}\p{N}_-]+/gu,'-').slice(0,64)||'untitled');
  publishingMotion=true;refreshReoPublish();
  message.textContent='กำลังส่ง '+data.name+' เข้า REO…';
  let sourceWritten=false;
  try{
    const {studio,gameArt}=await destinationPaths();
    const sheet=await sheetBlob(data);
    const sources=await studio.getDirectoryHandle('motions',{create:true});
    await writeMotionFile(sources,base+'.json',JSON.stringify(data,null,2)+'\n');
    sourceWritten=true;
    await writeMotionFile(goesInGame?gameArt:sources,base+'-sheet.png',sheet);
    message.textContent=goesInGame?'ส่งเข้าเกมแล้ว · '+data.name+' · รีโหลดเกมเพื่อดู':
      'เก็บคลิปและแผ่นเฟรมใน REO แล้ว · เกมยังไม่มีท่าสำหรับ '+data.name;
  }catch(error){
    if(error.name==='AbortError'&&!sourceWritten){message.textContent='ยกเลิกการเลือกโฟลเดอร์';return;}
    const detail=error.name==='NotAllowedError'||error.name==='SecurityError'?
      'เบราว์เซอร์ยังไม่อนุญาตให้เขียนโฟลเดอร์ REO':error.message;
    message.textContent=(sourceWritten?'เก็บคีย์เฟรมแล้ว แต่เขียนแผ่นเฟรมไม่สำเร็จ · ':'ส่งคลิปไม่สำเร็จ · ')+detail;
  }finally{publishingMotion=false;refreshReoPublish();}
}

function readMotionRecord(data){
  const {name,pose:clip}=data||{};
  if(typeof name!=='string'||!name.trim()||clip?.model!=='explorer'||
     !Number.isFinite(clip.duration)||clip.duration<=0||clip.duration>60||
     !Array.isArray(clip.keys)||!clip.keys.length||!clip.angles||!Array.isArray(data.assets)){
    throw Error('เลือกไฟล์ JSON ที่ส่งออกจาก PoseStudio');
  }
  let previous=-1;
  for(const key of clip.keys){
    if(!Number.isFinite(key?.time)||key.time<0||key.time<=previous||key.time>clip.duration||
       !key.parts||typeof key.parts!=='object')throw Error('เวลาในคีย์เฟรมไม่ถูกต้อง');
    for(const transform of Object.values(key.parts)){
      if(!transform||typeof transform!=='object'||Object.values(transform).some(n=>!Number.isFinite(n))){
        throw Error('ค่าข้อต่อในคีย์เฟรมไม่ถูกต้อง');
      }
    }
    previous=key.time;
  }
  const images=data.assets.map(asset=>{
    if(typeof asset?.id!=='string'||typeof asset.name!=='string'||
       !pieces.some(piece=>piece.id===asset.slot)||!Number.isFinite(asset.size)||asset.size<=0||
       ![asset.px,asset.py].every(n=>Number.isFinite(n)&&n>=0&&n<=1)||
       !/^data:image\/(?:png|webp);base64,[A-Za-z0-9+/=]+$/.test(asset.src)){
      throw Error('ข้อมูลภาพประกอบในไฟล์ไม่ถูกต้อง');
    }
    return asset;
  });
  return {entry:{id:typeof data.id==='string'?data.id:null,name,pose:clip,time:0},images};
}

async function openMotionFile(file){
  const message=el('publishStatus');
  try{
    const {entry,images}=readMotionRecord(JSON.parse(await file.text()));
    const additions=images.filter(image=>!assets.some(asset=>asset.id===image.id));
    if(additions.length){
      const entries=assets.map(({image,...asset})=>asset);
      localStorage.setItem(assetKey,JSON.stringify([...entries,...additions]));
      assets.push(...additions.map(imageForAsset));
    }
    openPose(entry);
    seek(0);
    message.textContent='เปิดไฟล์แล้ว · '+entry.name;
  }catch(error){
    message.textContent='เปิดไฟล์โมชันไม่สำเร็จ · '+error.message;
  }
}

el('publishMotion').onclick=publishCurrentMotion;
el('openMotionFile').onclick=()=>el('motionFile').click();
el('motionFile').onchange=event=>{
  const [file]=event.target.files;
  event.target.value='';
  if(file)openMotionFile(file);
};
refreshReoPublish();
storedReoFolder().then(folder=>{reoFolder=folder;}).catch(()=>{}).finally(()=>{
  reoFolderReady=true;
  refreshReoPublish();
});
