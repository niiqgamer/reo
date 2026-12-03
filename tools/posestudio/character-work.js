'use strict';

let selectedSharedTemplateId=null;
const exportingCharacterWorks=new Set();

function isCharacterWork(entry){
  return Boolean(entry?.pose?.characterWork);
}

function motionTemplates(){
  return library.filter(entry=>(entry.projectId===activeProjectId||entry.projectId===starterProject.id)&&
    !isCharacterWork(entry)&&entry.pose.model==='explorer'&&entry.pose.keys?.length&&canOpenPose(entry));
}

function currentTemplateId(){
  return selectedSharedTemplateId??pose.characterWork?.sourceId??savedId;
}

function sourceTemplate(){
  return motionTemplates().find(entry=>entry.id===currentTemplateId());
}

function legacyCharacterWork(){
  if(pose.characterWork||pose.rigId||!savedId)return null;
  const match=/^(.+?)-(m|f|boy-|girl-)([1-5])$/i.exec(el('name').value.trim());
  if(!match)return null;
  const [,name,prefix,number]=match;
  const source=motionTemplates().find(entry=>entry.id!==savedId&&entry.name.toLowerCase()===name.toLowerCase());
  if(!source)return null;
  const female=/^(f|girl-)$/i.test(prefix);
  const head=explorerHeads.byBody[female?'female':'male'][Number(number)-1];
  return characterWorkData(source,head);
}

function characterWorkData(source,head){
  return {
    sourceId:source.id,sourceName:source.name,
    ...(source.pose.rigId?{rigId:source.pose.rigId}:{}),
    ...(head?{headId:head.id}:{})
  };
}

function buildCharacterWork(template,{head,name},id,projectId){
  const nextPose=copy(template.pose);
  if(head){
    nextPose.assetSlots??={};
    if(head.id==='boy-1')delete nextPose.assetSlots[1];
    else nextPose.assetSlots[1]=head.id;
  }
  nextPose.projectState='working';
  nextPose.characterWork=characterWorkData(template,head);
  return {id,projectId,pose:nextPose,time:0,name:head?name+' + '+template.name:template.name};
}

function installMasterHairWorks(collection,installed,projects){
  let changed=false;
  for(const project of projects){
    const rig=masterRigFor(project.rigId);
    if(!rig?.headAssets.length||project.keys.length<2)continue;
    const template=collection.entries.find(entry=>entry.id===project.id+'-r2')??
      collection.entries.find(entry=>entry.id===project.id);
    if(!template)continue;
    for(const head of rig.headAssets){
      const id=project.id+'-'+head.id;
      if(installed.has(id))continue;
      installed.add(id);
      changed=true;
      const existing=collection.entries.some(entry=>entry.projectId===template.projectId&&
        entry.pose.characterWork?.sourceId===template.id&&entry.pose.characterWork.headId===head.id);
      if(!existing){
        collection.entries.push(buildCharacterWork(template,{head,name:head.name},id,template.projectId));
      }
    }
  }
  return changed;
}

function workCharacterOptions(template){
  const rig=masterRigFor(template?.pose.rigId);
  if(rig)return [
    {id:template.pose.rigId,name:rig.name},
    ...rig.headAssets.map(head=>({id:head.id,name:head.name,head}))
  ];
  return Object.entries(explorerHeads.byBody).flatMap(([body,heads])=>
    heads.map((head,index)=>({id:head.id,head,name:(body==='male'?'ชาย':'หญิง')+'ทรง '+(index+1)})));
}

function showCharacterWork(){
  const list=el('characterWorkList');
  if(!list)return;
  const works=projectEntries().filter(entry=>isCharacterWork(entry)&&canOpenPose(entry));
  const source=sourceTemplate();
  const chooser=el('workCharacter'),options=workCharacterOptions(source);
  const selected=chooser.value;
  if(options.length!==chooser.options.length||options.some(({id},index)=>id!==chooser.options[index].value)){
    chooser.replaceChildren(...options.map(({id,name})=>new Option(name,id)));
  }
  chooser.value=options.some(({id})=>id===selected)?selected:source?.pose.rigId??'boy-2';
  chooser.disabled=el('startCharacterWork').disabled=!source||!activeProjectId;
  el('moveCharacterWork').hidden=!legacyCharacterWork();
  el('removeCharacterWork').disabled=!works.some(entry=>entry.id===savedId);
  const scrollTop=list.scrollTop;
  list.replaceChildren();
  for(const entry of works){
    const card=document.createElement('article');
    card.className='work-card';
    card.dataset.workId=entry.id;
    const headId=entry.pose.characterWork.headId;
    const head=assets.find(asset=>asset.id===headId)??Object.values(explorerHeads.byBody).flat().find(item=>item.id===headId);
    const image=new Image();
    image.alt='';
    const thumbnail=head?.image.src??motionThumbnail(entry);
    if(thumbnail)image.src=thumbnail;
    else image.hidden=true;
    card.append(image);
    const title=document.createElement('button');
    const state=document.createElement('small');
    state.className='work-status';
    title.textContent=entry.name;
    title.setAttribute('aria-pressed',String(entry.id===savedId));
    title.append(state);
    title.onclick=()=>{openSavedPose(entry.id);selectWorkspace('stage');};
    card.append(title);
    const action=document.createElement('button');
    action.className='work-action';
    card.append(action);
    updateCharacterWorkCard(entry,card);
    list.append(card);
  }
  if(!works.length)list.textContent='สร้างงานจากท่าแม่แบบทางขวา';
  list.scrollTop=scrollTop;
}

function updateCharacterWorkCard(entry,card){
  card??=[...el('characterWorkList').children].find(item=>item.dataset.workId===entry.id);
  if(!card)return;
  const done=entry.pose.projectState==='done';
  const state=card.querySelector('.work-status');
  const action=card.querySelector('.work-action');
  card.dataset.state=entry.exported?'exported':done?'done':'working';
  state.textContent=entry.exported?'✓ Export แล้ว':done?'ทำเสร็จแล้ว':'กำลังทำ';
  action.textContent=done?'Export Sprite Sheet':'ทำเสร็จแล้ว';
  action.disabled=exportingCharacterWorks.has(entry.id);
  action.onclick=()=>done?downloadCharacterWork(entry.id):finishCharacterWork(entry.id);
}

function finishCharacterWork(id){
  try{
    const stored=readCollection();
    const entry=stored.entries.find(item=>item.id===id&&isCharacterWork(item));
    if(!entry)return;
    entry.pose.projectState='done';
    writeCollection(stored);
    if(savedId===id){
      pose.projectState='done';
      el('projectState').value='done';
    }
    updateCharacterWorkCard(entry);
    status('เก็บงานเสร็จแล้ว · '+entry.name);
  }catch{status('บันทึกสถานะงานไม่สำเร็จ');}
}

function markCharacterWorkExported(id){
  const stored=readCollection();
  const entry=stored.entries.find(item=>item.id===id&&isCharacterWork(item));
  if(!entry||entry.exported)return;
  entry.exported=true;
  writeCollection(stored);
  updateCharacterWorkCard(entry);
}

async function downloadCharacterWork(id){
  if(exportingCharacterWorks.has(id))return;
  const entry=library.find(item=>item.id===id&&isCharacterWork(item));
  if(!entry?.pose.keys?.length){status('เพิ่มคีย์เฟรมก่อนดาวน์โหลด');return;}
  exportingCharacterWorks.add(id);
  updateCharacterWorkCard(entry);
  try{
    const size=await downloadPoseSheet(entry);
    const message='ดาวน์โหลดแล้ว · '+size+' ต่อเฟรม';
    try{
      markCharacterWorkExported(id);
      status(message);
    }catch{status(message+' · บันทึกสถานะ Export ไม่สำเร็จ');}
  }catch(error){status(error.message);}
  finally{
    exportingCharacterWorks.delete(id);
    const current=library.find(item=>item.id===id&&isCharacterWork(item));
    if(current)updateCharacterWorkCard(current);
  }
}

function initCharacterWork(){
  const chooser=el('workCharacter');
  el('startCharacterWork').onclick=()=>{
    stopPlayback();
    const source=sourceTemplate();
    const option=workCharacterOptions(source).find(item=>item.id===chooser.value);
    if(!source||!option)return;
    try{
      const stored=readCollection();
      const template=stored.entries.find(entry=>entry.id===source.id&&!isCharacterWork(entry));
      if(!template?.pose.keys?.length){status('กรุณาเลือกท่าแม่แบบใหม่');return;}
      const {head}=option;
      const work=characterWorkData(template,head);
      if(!stored.projects.some(project=>project.id===activeProjectId))throw Error();
      const existing=stored.entries.find(entry=>entry.projectId===activeProjectId&&
        entry.pose.characterWork?.sourceId===template.id&&
        entry.pose.characterWork.headId===head?.id&&entry.pose.characterWork.rigId===work.rigId);
      if(existing){
        useCollection(stored);
        openPose(existing);
        selectWorkspace('stage');
        status('เปิดงานเดิม · '+existing.name);
        return;
      }
      const entry=buildCharacterWork(template,option,newProjectId(),activeProjectId);
      writeCollection({...stored,entries:[entry,...stored.entries]});
      openPose(entry);
      selectWorkspace('stage');
      status('สร้างงานตัวละครแล้ว · '+entry.name);
    }catch{status('สร้างงานตัวละครไม่สำเร็จ');}
  };
  el('moveCharacterWork').onclick=()=>{
    const work=legacyCharacterWork();
    if(!work)return;
    const before=copy(pose);
    pose.characterWork=work;
    record(before,'ย้ายคลิปไปงานตัวละครแล้ว');
  };
}
