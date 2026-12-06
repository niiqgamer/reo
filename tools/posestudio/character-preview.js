'use strict';

{
  const dialog=el('characterPreview');
  const bodyChoice=el('previewBody');
  const hairChoice=el('previewHair');
  const weaponChoice=el('previewWeapon');
  const offhandChoice=el('previewOffhand');
  const motionChoice=el('previewMotion');
  const play=el('playCharacterPreview');
  const canvas=el('characterPreviewView');
  const context=canvas.getContext('2d');
  const zoomOut=el('previewZoomOut');
  const zoomIn=el('previewZoomIn');
  const zoomReset=el('previewZoomReset');
  const feedback=el('characterPreviewStatus');
  const swordGripPanel=el('previewSwordGrip');
  const shieldGripPanel=el('previewShieldGrip');
  const swordSize=el('previewSwordSize');
  const shieldSize=el('previewShieldSize');
  const defaultSwordGrip=[.20,.22];
  const defaultShieldGrip=[.45,.43];
  const swordGrip=[...defaultSwordGrip];
  const shieldGrip=[...defaultShieldGrip];
  const motions=[
    ['idle','Idle (ยืนพัก)'],['walk-draft','เดิน'],['sit-draft','นั่ง'],
    ['pickup-draft','ก้มหยิบ'],['attack-draft','โจมตี'],['combo-1-draft','คอมโบ-1']
  ];
  let templates=new Map();
  let previewPose=null;
  let previewEquipment=null;
  let time=0;
  let frame=0;
  let zoom=1;
  let panX=0;
  let panY=0;
  let drag=null;
  let equipmentScale=[1,1];
  const sword=new Image();
  const fighterSword=new Image();
  const fighterShield=new Image();
  const shieldAtlas=new Image();
  sword.src='../../dist/sprites/paper-doll/a/weapon-sword.png';
  fighterSword.src='../../dist/sprites/paper-doll/a/fighter-sword-lv10.png';
  fighterShield.src='../../dist/sprites/paper-doll/a/fighter-shield-lv10.png';
  shieldAtlas.src='../../dist/sprites/equipment-basics/equipment-fighter-lv10.png';
  const shieldOutline=new Path2D('M 725 488 Q 736 480 751 480 Q 765 479 775 474 Q 785 479 800 480 Q 815 481 825 488 L 822 511 Q 816 554 775 580 Q 738 559 728 521 Z');

  function drawSword(ctx,piece,image){
    const tip=masterRigFor(pose.rigId).targets.bladeTip;
    ctx.rotate(Math.atan2((tip.y-piece.py)*piece.h,(tip.x-piece.px)*piece.w));
    const custom=image===fighterSword;
    const width=(custom?132:124)*equipmentScale[0];
    const height=width*image.naturalHeight/image.naturalWidth;
    const [gripX,gripY]=custom?swordGrip:[.15,.50];
    // The Lv.10 blade points down-right in its PNG. Align that axis to the rig.
    if(custom)ctx.rotate(-Math.atan2(height*(.94-defaultSwordGrip[1]),width*(.84-defaultSwordGrip[0])));
    ctx.drawImage(image,-width*gripX,-height*gripY,width,height);
  }

  function drawShield(ctx){
    // The atlas includes a background. Clip to the existing shield's silhouette.
    ctx.translate(9,11);
    ctx.scale(.58*equipmentScale[1],.64*equipmentScale[1]);
    ctx.translate(-775,-518);
    ctx.clip(shieldOutline);
    ctx.drawImage(shieldAtlas,724,473,103,109,724,473,103,109);
  }

  function drawFighterShield(ctx){
    const height=86*equipmentScale[1];
    const width=height*fighterShield.naturalWidth/fighterShield.naturalHeight;
    ctx.drawImage(fighterShield,9-width*shieldGrip[0],11-height*shieldGrip[1],width,height);
  }

  bodyChoice.replaceChildren(...[...masterRigs].map(([id,rig])=>new Option(rig.name,id)));

  function stopPreview(){
    cancelAnimationFrame(frame);
    frame=0;
    play.textContent='เล่น';
  }

  function drawPreview(){
    // The existing renderer reads the active pose. Restore it before returning to the editor.
    const editorPose=pose;
    try{
      pose=previewPose;
      pose.pieceTransforms=sampleClip(time);
      context.clearRect(0,0,canvas.width,canvas.height);
      context.save();
      context.translate(canvas.width/2+panX,canvas.height/2+panY);
      context.scale(zoom,zoom);
      context.translate(-canvas.width/2,-canvas.height/2);
      renderExplorer(context,false,Math.min(canvas.width,canvas.height)/550,
        canvas.width,canvas.height,undefined,false,previewEquipment);
    }finally{
      context.restore();
      pose=editorPose;
    }
  }

  function canvasScale(){
    return Math.min(canvas.clientWidth/canvas.width,canvas.clientHeight/canvas.height);
  }

  function updateView(){
    const percent=Math.round(zoom*100)+'%';
    zoomReset.textContent=percent;
    zoomReset.setAttribute('aria-label','คืนขนาดและตำแหน่งภาพ ('+percent+')');
    zoomOut.disabled=zoom===1;
    zoomIn.disabled=zoom===4;
    if(!play.disabled)drawPreview();
  }

  function changeZoom(step,x=0,y=0){
    const next=clamp(zoom+step,1,4);
    if(next===zoom)return;
    const factor=next/zoom;
    panX=x+(panX-x)*factor;
    panY=y+(panY-y)*factor;
    zoom=next;
    updateView();
  }

  function bindGripControls(panel,grip,defaults){
    const inputs=[...panel.querySelectorAll('input')];
    const syncInputs=()=>inputs.forEach((input,axis)=>{input.value=Math.round(grip[axis]*100);});
    const redraw=()=>{
      if(play.disabled)return;
      stopPreview();
      drawPreview();
    };
    for(const input of inputs){
      input.oninput=()=>{
        if(!Number.isFinite(input.valueAsNumber))return;
        grip[Number(input.dataset.axis)]=clamp(input.valueAsNumber,0,100)/100;
        redraw();
      };
      input.onchange=syncInputs;
    }
    panel.querySelector('button').onclick=()=>{
      grip.splice(0,grip.length,...defaults);
      syncInputs();
      redraw();
    };
    syncInputs();
  }

  function syncEquipmentSize(panel,index){
    const percent=Math.round(equipmentScale[index]*100);
    panel.querySelector('input').value=percent;
    panel.querySelector('output').value=percent+'%';
  }

  function bindEquipmentSize(panel,index){
    const input=panel.querySelector('input');
    input.oninput=()=>{
      equipmentScale[index]=input.valueAsNumber/100;
      syncEquipmentSize(panel,index);
      if(!play.disabled)drawPreview();
    };
  }

  async function loadPreview(nextTime){
    stopPreview();
    context.clearRect(0,0,canvas.width,canvas.height);
    play.disabled=true;
    previewPose=null;
    swordGripPanel.hidden=weaponChoice.value!=='fighter-sword-lv10';
    shieldGripPanel.hidden=offhandChoice.value!=='fighter-shield-lv10';
    const template=templates.get(motionChoice.value);
    if(!template){
      feedback.textContent='ไม่มีท่าแม่แบบของตัวละครนี้';
      return;
    }
    const clip=copy(template.pose);
    clip.assetSlots??={};
    if(hairChoice.value)clip.assetSlots[1]=hairChoice.value;
    else delete clip.assetSlots[1];
    clip.weaponHidden=weaponChoice.value==='none';
    const swordImage=weaponChoice.value==='fighter-sword-lv10'?fighterSword:
      weaponChoice.value==='sword'?sword:null;
    const shieldImage=offhandChoice.value==='fighter-shield-lv10'?fighterShield:
      offhandChoice.value==='shield'?shieldAtlas:null;
    swordSize.hidden=!swordImage;
    shieldSize.hidden=!shieldImage;
    previewEquipment={
      drawSword:swordImage?(ctx,piece)=>drawSword(ctx,piece,swordImage):null,
      drawShield:shieldImage===fighterShield?drawFighterShield:shieldImage?drawShield:null
    };
    previewPose=clip;
    time=clamp(nextTime,0,clip.duration);
    feedback.textContent='กำลังโหลดภาพตัวละคร…';
    try{
      const images=explorerImages(clip);
      if(swordImage)images.push(swordImage);
      if(shieldImage)images.push(shieldImage);
      await Promise.all(images.map(image=>image.decode()));
      if(!dialog.open||previewPose!==clip)return;
      drawPreview();
      feedback.textContent='';
      play.disabled=false;
    }catch{
      if(dialog.open&&previewPose===clip)feedback.textContent='โหลดภาพตัวละครไม่สำเร็จ';
    }
  }

  let equippedRigId;
  function chooseBody(){
    const rigId=bodyChoice.value;
    const rig=masterRigFor(rigId);
    if(rigId!==equippedRigId){
      const previousRig=masterRigFor(equippedRigId);
      if(rig.previewEquipmentScale!==previousRig?.previewEquipmentScale){
        equipmentScale=rig.previewEquipmentScale?[...rig.previewEquipmentScale]:[1,1];
        syncEquipmentSize(swordSize,0);
        syncEquipmentSize(shieldSize,1);
      }
      if(rig.previewEquipmentScale&&!previousRig?.previewEquipmentScale){
        weaponChoice.value='none';
        offhandChoice.value='none';
      }else if(rig.defaultWeaponHidden&&weaponChoice.value==='knife')weaponChoice.value='none';
      equippedRigId=rigId;
    }
    hairChoice.replaceChildren(new Option('ทรง 1 (Master)',''),...rig.headAssets.map(head=>
      new Option(head.name.split(' · ').at(-1),head.id)));
    const selectedMotion=motionChoice.value;
    const available=new Map(motionTemplates().map(entry=>[entry.id,entry]));
    templates=new Map();
    const options=[];
    for(const [motion,label] of motions){
      const id='reo-explorer-'+rigId+'-'+motion;
      const template=available.get(id+'-r2')??available.get(id);
      if(!template)continue;
      templates.set(motion,template);
      options.push(new Option(label,motion));
    }
    motionChoice.replaceChildren(...options);
    motionChoice.disabled=!options.length;
    if(templates.has(selectedMotion))motionChoice.value=selectedMotion;
    loadPreview(0);
  }

  el('openCharacterPreview').onclick=()=>{
    stopPlayback();
    dialog.showModal();
    chooseBody();
  };
  dialog.onclose=()=>{
    stopPreview();
    previewPose=null;
  };
  bodyChoice.onchange=chooseBody;
  bindGripControls(swordGripPanel,swordGrip,defaultSwordGrip);
  bindGripControls(shieldGripPanel,shieldGrip,defaultShieldGrip);
  bindEquipmentSize(swordSize,0);
  bindEquipmentSize(shieldSize,1);
  motionChoice.onchange=()=>loadPreview(0);
  hairChoice.onchange=weaponChoice.onchange=()=>loadPreview(time);
  offhandChoice.onchange=()=>loadPreview(time);
  zoomOut.onclick=()=>changeZoom(-.25);
  zoomIn.onclick=()=>changeZoom(.25);
  zoomReset.onclick=()=>{
    zoom=1;
    panX=panY=0;
    updateView();
  };
  canvas.addEventListener('wheel',event=>{
    if(!event.deltaY)return;
    event.preventDefault();
    const rect=canvas.getBoundingClientRect();
    const scale=canvasScale();
    changeZoom(-Math.sign(event.deltaY)*.25,
      (event.clientX-rect.left-rect.width/2)/scale,(event.clientY-rect.top-rect.height/2)/scale);
  },{passive:false});
  canvas.onpointerdown=event=>{
    if(event.button!==0||drag)return;
    canvas.setPointerCapture(event.pointerId);
    drag={id:event.pointerId,x:event.clientX,y:event.clientY,panX,panY};
    canvas.classList.add('is-panning');
  };
  canvas.onpointermove=event=>{
    if(drag?.id!==event.pointerId)return;
    const scale=canvasScale();
    panX=drag.panX+(event.clientX-drag.x)/scale;
    panY=drag.panY+(event.clientY-drag.y)/scale;
    if(!play.disabled)drawPreview();
  };
  canvas.onlostpointercapture=event=>{
    if(drag?.id!==event.pointerId)return;
    drag=null;
    canvas.classList.remove('is-panning');
  };
  play.onclick=()=>{
    if(frame){stopPreview();return;}
    const clip=previewPose;
    if(time>=clip.duration)time=0;
    const started=performance.now()-time*1000;
    play.textContent='พัก';
    function tick(now){
      const elapsed=(now-started)/1000;
      time=clip.loop?elapsed%clip.duration:Math.min(elapsed,clip.duration);
      drawPreview();
      if(!clip.loop&&time>=clip.duration)stopPreview();
      else frame=requestAnimationFrame(tick);
    }
    frame=requestAnimationFrame(tick);
  };
}
