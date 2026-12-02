'use strict';

let selectedSharedTemplateId=null;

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
  return {sourceId:source.id,sourceName:source.name,...(head?{headId:head.id}:{rigId:source.pose.rigId})};
}

function workCharacterOptions(template){
  const rig=masterRigFor(template?.pose.rigId);
  if(rig)return [{id:template.pose.rigId,name:rig.name}];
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
  chooser.value=options.some(({id})=>id===selected)?selected:options.length===1?options[0].id:'boy-2';
  chooser.disabled=el('startCharacterWork').disabled=!source||!activeProjectId;
  el('moveCharacterWork').hidden=!legacyCharacterWork();
  el('removeCharacterWork').disabled=!works.some(entry=>entry.id===savedId);
  list.replaceChildren();
  for(const entry of works){
    const card=document.createElement('article');
    card.className='work-card';
    const done=entry.pose.projectState==='done';
    const head=Object.values(explorerHeads.byBody).flat().find(item=>item.id===entry.pose.characterWork.headId);
    const image=new Image();
    image.alt='';
    const thumbnail=head?.image.src??motionThumbnail(entry);
    if(thumbnail)image.src=thumbnail;
    else image.hidden=true;
    card.append(image);
    const title=document.createElement('button');
    const state=document.createElement('small');
    title.textContent=entry.name;
    title.setAttribute('aria-pressed',String(entry.id===savedId));
    state.textContent=done?'เสร็จแล้ว':'กำลังทำ';
    title.append(state);
    title.onclick=()=>{openSavedPose(entry.id);selectWorkspace('stage');};
    card.append(title);
    const action=document.createElement('button');
    action.className='work-action';
    action.textContent=done?'ดาวน์โหลด Sprite Sheet':'ทำเสร็จแล้ว';
    action.onclick=()=>done?downloadCharacterWork(entry.id,action):finishCharacterWork(entry.id);
    card.append(action);
    list.append(card);
  }
  if(!works.length)list.textContent='สร้างงานจากท่าแม่แบบทางขวา';
}

function finishCharacterWork(id){
  try{
    const stored=readCollection();
    const entry=stored.entries.find(item=>item.id===id&&isCharacterWork(item));
    if(!entry)return;
    entry.pose.projectState='done';
    writeCollection(stored);
    if(savedId===id)pose.projectState='done';
    showLibrary();
    status('เก็บงานเสร็จแล้ว · '+entry.name);
  }catch{status('บันทึกสถานะงานไม่สำเร็จ');}
}

async function downloadCharacterWork(id,button){
  const entry=library.find(item=>item.id===id&&isCharacterWork(item));
  if(!entry?.pose.keys?.length){status('เพิ่มคีย์เฟรมก่อนดาวน์โหลด');return;}
  button.disabled=true;
  try{
    const size=await downloadPoseSheet(entry);
    status('ดาวน์โหลดแล้ว · '+size+' ต่อเฟรม');
  }catch(error){status(error.message);}
  finally{button.disabled=false;}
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
      const {head,name}=option;
      const work=characterWorkData(template,head);
      if(!stored.projects.some(project=>project.id===activeProjectId))throw Error();
      const existing=stored.entries.find(entry=>entry.projectId===activeProjectId&&
        entry.pose.characterWork?.sourceId===template.id&&
        (head?entry.pose.characterWork.headId===head.id:entry.pose.characterWork.rigId===work.rigId));
      if(existing){
        useCollection(stored);
        openPose(existing);
        selectWorkspace('stage');
        status('เปิดงานเดิม · '+existing.name);
        return;
      }
      const nextPose=copy(template.pose);
      if(head){
        nextPose.assetSlots??={};
        if(head.id==='boy-1')delete nextPose.assetSlots[1];
        else nextPose.assetSlots[1]=head.id;
      }
      nextPose.projectState='working';
      nextPose.characterWork=work;
      const entry={id:newProjectId(),projectId:activeProjectId,pose:nextPose,time:0,
        name:head?name+' + '+template.name:template.name};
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
