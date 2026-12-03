'use strict';

const reoFolderOptions={mode:'readwrite'};
const reoMotionSlots=new Set(['idle1','attack1','walk1','beginner-sit','combo1']);
let reoFolder=null,reoFolderReady=false,publishingMotion=false;

function isGameMotion(name,clip){
  return !clip.characterWork&&!clip.rigId&&reoMotionSlots.has(name.toLowerCase());
}

function refreshReoPublish(){
  const button=el('publishMotion');
  const playable=isGameMotion(el('name').value.trim(),pose);
  button.hidden=pose.model!=='explorer';
  button.disabled=!reoFolderReady||publishingMotion||!keys().length;
  button.textContent=publishingMotion?'กำลังส่ง…':playable?'ส่งออกชุด v.1':'เก็บที่ REO';
  button.title=playable?'บันทึกคลิปและแผ่นเฟรมรุ่นแรก':'เก็บไฟล์คลิปและแผ่นเฟรมในโฟลเดอร์ REO';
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

function pngBlob(canvas){
  return new Promise((resolve,reject)=>canvas.toBlob(
    blob=>blob?resolve(blob):reject(Error('สร้างแผ่นเฟรมไม่สำเร็จ')),'image/png'));
}

function sheetBlob(data,layerExport){
  const current=pose;
  try{
    pose=data.pose;
    const mode=isGameMotion(data.name,data.pose)?'fixed':'fit';
    return pngBlob(motionSheet(data.name,layerExport,mode,data.pose.characterWork?.sourceName));
  }finally{pose=current;}
}

async function publishCurrentMotion(){
  if(!window.showDirectoryPicker){
    status('ใช้ Chrome หรือ Edge เพื่อส่งเข้าเกม · ดาวน์โหลดคลิปได้จากเมนูไฟล์');
    return;
  }
  stopPlayback();sync();
  const savedLocally=saveToCollection();
  const data=motionData();
  const slot=data.name.toLowerCase();
  const goesInGame=isGameMotion(data.name,data.pose);
  const base=goesInGame?slot:
    (data.pose.characterWork?'work-':'motion-')+
      (data.name.normalize('NFKC').replace(/[^\p{L}\p{M}\p{N}_-]+/gu,'-').slice(0,64)||'untitled');
  publishingMotion=true;refreshReoPublish();
  status('กำลังส่ง '+data.name+' เข้า REO…');
  let sourceWritten=false;
  try{
    const {studio,gameArt}=await destinationPaths();
    const sheet=await sheetBlob(data);
    const layers={headFrames:[]};
    const bodySheet=goesInGame?await sheetBlob(data,layers):null;
    const frontSheet=layers.foreground?await pngBlob(layers.foreground):null;
    const sources=await studio.getDirectoryHandle('motions',{create:true});
    await writeMotionFile(sources,base+'.json',JSON.stringify(data,null,2)+'\n');
    sourceWritten=true;
    await writeMotionFile(goesInGame?gameArt:sources,base+'-sheet.png',sheet);
    if(bodySheet){
      await writeMotionFile(gameArt,base+'-body.png',bodySheet);
      if(frontSheet)await writeMotionFile(gameArt,base+'-front.png',frontSheet);
      await writeMotionFile(gameArt,base+'-head.js',headFrameScript(base,layers.headFrames,Boolean(frontSheet)));
    }
    let message=goesInGame?'ส่งออกชุด v.1 แล้ว · '+data.name:'เก็บไฟล์ใน REO แล้ว · '+data.name;
    if(savedLocally&&isCharacterWork(data)){
      try{markCharacterWorkExported(data.id);}
      catch{message+=' · บันทึกสถานะ Export ไม่สำเร็จ';}
    }
    status(message);
  }catch(error){
    if(error.name==='AbortError'&&!sourceWritten){
      status(savedLocally?'บันทึกใน PoseStudio แล้ว · ยกเลิกการส่ง':'ยกเลิกการส่ง · ดาวน์โหลดคลิปได้จากเมนูไฟล์');
      return;
    }
    const detail=error.name==='NotAllowedError'||error.name==='SecurityError'?
      'เบราว์เซอร์ยังไม่อนุญาตให้เขียนโฟลเดอร์ REO':error.message;
    const saved=sourceWritten?'เก็บ JSON แล้ว · ':savedLocally?'บันทึกใน PoseStudio แล้ว · ':'';
    status(saved+'ส่งภาพไม่สำเร็จ · '+detail);
  }finally{publishingMotion=false;refreshReoPublish();}
}

function headFrameScript(slot,frames,foreground=false){
  const key=JSON.stringify(slot);
  return 'globalThis.explorerMotionHeads ??= {};\n'+
    'globalThis.explorerMotionHeads['+key+'] = '+JSON.stringify(frames)+';\n'+
    'globalThis.explorerMotionForeground ??= {};\n'+
    'globalThis.explorerMotionForeground['+key+'] = '+JSON.stringify(foreground)+';\n';
}

function readMotionRecord(data){
  const {name,pose:clip}=data||{};
  if(typeof name!=='string'||!name.trim()||clip?.model!=='explorer'||
     !Number.isFinite(clip.duration)||clip.duration<=0||clip.duration>60||
     !Array.isArray(clip.keys)||!clip.keys.length||!clip.angles||!Array.isArray(data.assets)){
    throw Error('เลือกไฟล์ JSON ที่ส่งออกจาก PoseStudio');
  }
  const rig=masterRigFor(clip.rigId);
  if(clip.rigId&&!rig)throw Error('PoseStudio รุ่นนี้ยังไม่มีตัวละครของคลิป');
  const clipPieces=rig?.sprites??pieces;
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
  if(clip.layerDepth!==undefined&&(!clip.layerDepth||typeof clip.layerDepth!=='object'||
      Array.isArray(clip.layerDepth)||Object.entries(clip.layerDepth).some(([id,value])=>
        !clipPieces.some(piece=>String(piece.id)===id)||!Number.isInteger(value)||value< -99||value>99))){
    throw Error('ค่า Depth ของชิ้นส่วนไม่ถูกต้อง');
  }
  if(clip.characterWork!==undefined){
    const work=clip.characterWork;
    const matchingCharacter=rig?work?.rigId===clip.rigId&&
      (work.headId===undefined||rig.headAssets.some(head=>head.id===work.headId)):
      Object.values(explorerHeads.byBody).flat().some(head=>head.id===work?.headId);
    if(!work||typeof work.sourceId!=='string'||typeof work.sourceName!=='string'||
        !work.sourceName.trim()||!matchingCharacter){
      throw Error('ข้อมูลแม่แบบหรือตัวละครของงานไม่ถูกต้อง');
    }
  }
  const images=data.assets.map(asset=>{
    const embeddedImage=/^data:image\/(?:png|webp);base64,[A-Za-z0-9+/=]+$/;
    if(typeof asset?.id!=='string'||typeof asset.name!=='string'||
       !clipPieces.some(piece=>piece.id===asset.slot)||!Number.isFinite(asset.size)||asset.size<=0||
       ![asset.px,asset.py].every(n=>Number.isFinite(n)&&n>=0&&n<=1)||
       !embeddedImage.test(asset.src)||
       (asset.backSrc!==undefined&&(asset.slot!==1||!embeddedImage.test(asset.backSrc)))){
      throw Error('ข้อมูลภาพประกอบในไฟล์ไม่ถูกต้อง');
    }
    return asset;
  });
  const time=Number.isFinite(data.time)?clamp(data.time,0,clip.duration):0;
  return {entry:{id:typeof data.id==='string'?data.id:null,name,pose:clip,time},images};
}

async function openMotionFile(file){
  const message=el('fileStatus');
  try{
    const {entry,images}=readMotionRecord(JSON.parse(await file.text()));
    const additions=images.filter(image=>!assets.some(asset=>asset.id===image.id));
    if(additions.length){
      const entries=assets.filter(asset=>!asset.bundled).map(({image,backImage,...asset})=>asset);
      localStorage.setItem(assetKey,JSON.stringify([...entries,...additions]));
      assets.push(...additions.map(imageForAsset));
    }
    const siblings=projectEntries();
    const saved=siblings.find(item=>item.id===entry.id) ??
      siblings.find(item=>item.name.toLowerCase()===entry.name.toLowerCase());
    if(!saved&&library.some(item=>item.id===entry.id))entry.id=null;
    if(saved){
      const comparable=({pieceTransforms,...settings})=>JSON.stringify(settings);
      if(comparable(saved.pose)===comparable(entry.pose))entry.id=saved.id;
      else{
        const base=entry.name.slice(0,50);
        entry.id=null;
        for(let i=1;;i++){
          const suffix=i===1?' (จากไฟล์)':' (จากไฟล์ '+i+')';
          entry.name=base+suffix;
          const duplicate=siblings.find(item=>item.name===entry.name);
          if(!duplicate)break;
          if(comparable(duplicate.pose)===comparable(entry.pose)){entry.id=duplicate.id;break;}
        }
      }
    }
    openPose(entry);
    el('dialog').close();
    saveToCollection({message:'เปิดคลิปและบันทึกในคอลเลกชันแล้ว'});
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
