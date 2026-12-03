'use strict';

const collectionKey='reo.poseStudio.collection.v2';
const legacyCollectionKey='reo.poseStudio.v1';
const workspaceKey='reo.poseStudio.workspace.v1';
const starterProject={id:'reo-explorer-project',name:'นักสำรวจผมเงิน'};
let collectionState=emptyCollection(), library=collectionState.entries, activeProjectId=starterProject.id;

function emptyCollection(){
  return {projects:[starterProject],entries:[],installedPresets:[]};
}

function readCollection(){
  const saved=localStorage.getItem(collectionKey);
  if(saved){
    const data=JSON.parse(saved);
    if(!Array.isArray(data.projects)||!Array.isArray(data.entries)||!Array.isArray(data.installedPresets))throw Error();
    return data;
  }
  const entries=JSON.parse(localStorage.getItem(legacyCollectionKey)||'[]');
  if(!Array.isArray(entries))throw Error();
  return {...emptyCollection(),entries:entries.map(entry=>({...entry,projectId:starterProject.id}))};
}

function useCollection(data){
  collectionState=data;
  library=data.entries;
}

function writeCollection(data){
  localStorage.setItem(collectionKey,JSON.stringify(data));
  useCollection(data);
}

function rememberWorkspace(){
  try{
    localStorage.setItem(workspaceKey,JSON.stringify({projectId:activeProjectId,id:savedId,time:clipTime}));
  }catch{}
}

function projectEntries(projectId=activeProjectId){
  return library.filter(entry=>entry.projectId===projectId);
}

function saveToCollection({thumbnail,message}={}){
  const name=el('name').value.trim()||'ท่าใหม่';
  const id=savedId||newProjectId();
  try{
    const stored=readCollection();
    const previous=stored.entries.find(entry=>entry.id===id);
    const project=stored.projects.find(item=>item.id===(previous?.projectId??activeProjectId))??
      stored.projects[0]??{id:newProjectId(),name:starterProject.name};
    const projects=stored.projects.length?stored.projects:[project];
    const entry={id,projectId:project.id,name,pose:copy(pose),time:clipTime,thumbnail:thumbnail??previous?.thumbnail};
    if(previous?.exported&&isCharacterWork(entry))entry.exported=true;
    const entries=previous?stored.entries.map(item=>item.id===id?entry:item):[entry,...stored.entries];
    writeCollection({...stored,projects,entries});
    activeProjectId=project.id;savedId=id;
    rememberWorkspace();
    if(!previous||previous.name!==name||thumbnail||previous.pose.projectState!==pose.projectState||
       isCharacterWork(previous)!==isCharacterWork(entry)||
       Boolean(previous.pose.keys?.length)!==Boolean(pose.keys?.length))showLibrary();
    else{
      const card=[...el('motionList').children].find(button=>button.dataset.projectId===id);
      if(card)card.querySelector('small').textContent=motionDescription(entry.pose);
    }
    if(message)status(message+' · '+name);
    return true;
  }catch{
    status('บันทึกในเครื่องไม่สำเร็จ · เก็บสำเนาได้จากเมนูไฟล์');
    return false;
  }
}

function fillProjectSelect(select){
  select.replaceChildren(...collectionState.projects.map(project=>new Option(project.name,project.id)));
  if(!select.options.length)select.add(new Option('ยังไม่มีโปรเจกต์',''));
  select.value=activeProjectId??'';
  select.disabled=!collectionState.projects.length;
}

function switchProject(id){
  activeProjectId=id;
  openPose(projectEntries().find(canOpenPose)??null);
  showLibrary();
}

function initLibraryControls(){
  const dialog=el('libraryAction');
  const input=el('libraryName'),message=el('libraryActionStatus');
  let action,target;

  el('motionProject').onchange=event=>switchProject(event.target.value);
  el('collectionProject').onchange=event=>switchProject(event.target.value);
  for(const id of ['addProject','removeProject','addMotion','removeMotion','removeCharacterWork']){
    el(id).onclick=()=>{
      stopPlayback();sync();
      action=id;
      const removing=id.startsWith('remove');
      const project=id.endsWith('Project');
      target=project?collectionState.projects.find(item=>item.id===activeProjectId):library.find(item=>item.id===savedId);
      el('libraryActionTitle').textContent=removing?'ลบ '+target.name:project?'เพิ่มโปรเจกต์':'เพิ่มโมชัน';
      el('libraryNameRow').hidden=removing;
      el('libraryActionDetail').hidden=!removing;
      el('libraryActionDetail').textContent=project?
        'ลบโปรเจกต์และท่าทั้งหมดในโปรเจกต์ออกจากคอลเลกชัน':
        id==='removeCharacterWork'?'ลบงานตัวละครนี้ออกจากคอลเลกชัน':'ลบโมชันนี้ออกจากคอลเลกชัน';
      input.required=!removing;
      input.value='';
      message.textContent='';
      el('applyLibraryAction').textContent=removing?'ลบ':'เพิ่ม';
      dialog.showModal();
      (removing?el('cancelLibraryAction'):input).focus();
    };
  }
  el('cancelLibraryAction').onclick=()=>dialog.close();
  el('libraryActionForm').onsubmit=event=>{
    event.preventDefault();
    const name=input.value.trim();
    try{
      const stored=readCollection();
      if(action==='addProject'){
        if(!name||stored.projects.some(project=>project.name===name)){
          message.textContent='กรอกชื่อโปรเจกต์ที่ยังไม่มีในคลัง';input.focus();return;
        }
        const project={id:newProjectId(),name};
        writeCollection({...stored,projects:[...stored.projects,project]});
        switchProject(project.id);
      }else if(action==='addMotion'){
        if(!stored.projects.some(project=>project.id===activeProjectId))throw Error();
        if(!name||stored.entries.some(entry=>entry.projectId===activeProjectId&&entry.name.toLowerCase()===name.toLowerCase())){
          message.textContent='กรอกชื่อโมชันที่ยังไม่มีในโปรเจกต์';input.focus();return;
        }
        const nextPose=pose.model==='explorer'?copy(pose):neutral('explorer');
        const frame=pose.model==='explorer'?captureFrame():{};
        nextPose.duration=.5;
        nextPose.keys=[{time:0,parts:frame}];
        nextPose.pieceTransforms=frame;
        delete nextPose.projectState;
        delete nextPose.characterWork;
        delete nextPose.loop;
        const entry={id:newProjectId(),projectId:activeProjectId,name,time:0,pose:nextPose};
        writeCollection({...stored,entries:[entry,...stored.entries]});
        openPose(entry);
        showLibrary();
      }else if(action==='removeProject'){
        const projects=stored.projects.filter(project=>project.id!==target.id);
        const entries=stored.entries.filter(entry=>entry.projectId!==target.id);
        writeCollection({...stored,projects,entries});
        switchProject(projects[0]?.id??null);
      }else{
        writeCollection({...stored,entries:stored.entries.filter(entry=>entry.id!==target.id)});
        if(savedId===target.id)openPose(projectEntries().find(entry=>!isCharacterWork(entry)&&entry.pose.keys?.length&&canOpenPose(entry))??null);
        showLibrary();
      }
      dialog.close();
      status(action.startsWith('add')?'เพิ่มแล้ว · '+name:'ลบจากคอลเลกชันแล้ว · '+target.name);
    }catch{message.textContent='บันทึกการเปลี่ยนแปลงในคอลเลกชันไม่สำเร็จ';}
  };
}
