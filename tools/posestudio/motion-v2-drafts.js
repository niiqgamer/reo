'use strict';

const masterLegJoints={5:[13,14],6:[8,12]};

function masterLeg(rig,id){
  const hip=rig.sprites.find(part=>part.id===id);
  const [kneeId,ankleId]=masterLegJoints[id];
  const point=jointId=>{
    const joint=rig.joints[jointId];
    return [(joint.x-hip.px)*hip.w,(joint.y-hip.py)*hip.h];
  };
  const knee=point(kneeId),ankle=point(ankleId);
  const lower=[ankle[0]-knee[0],ankle[1]-knee[1]];
  const bend=Math.sign(knee[0]*lower[1]-knee[1]*lower[0])||1;
  return {id,hip,kneeId,ankleId,knee,ankle,lower,bend};
}

function aimMasterLeg(parts,leg,footX,footY,footAngle){
  const {id,hip,kneeId,ankleId,knee,ankle,lower,bend}=leg;
  const root=parts[2];
  const target=rotatePoint([hip.x+ankle[0]+footX-root.x,hip.y+ankle[1]+footY-root.y],-root.angle);
  const [x,y]=[target[0]-hip.x,target[1]-hip.y];
  const upperLength=Math.hypot(...knee),lowerLength=Math.hypot(...lower);
  const distance=clamp(Math.hypot(x,y),Math.abs(upperLength-lowerLength)+.01,upperLength+lowerLength);
  const upperAngle=Math.atan2(y,x)-bend*Math.acos(clamp(
    (upperLength**2+distance**2-lowerLength**2)/(2*upperLength*distance),-1,1));
  const lowerAngle=upperAngle+bend*Math.acos(clamp(
    (distance**2-upperLength**2-lowerLength**2)/(2*upperLength*lowerLength),-1,1));
  const hipAngle=(upperAngle-Math.atan2(knee[1],knee[0]))/rad;
  const kneeAngle=(lowerAngle-Math.atan2(lower[1],lower[0]))/rad-hipAngle;
  parts[id]={angle:hipAngle};
  parts[kneeId]={angle:kneeAngle};
  parts[ankleId]={angle:footAngle-root.angle-hipAngle-kneeAngle};
}

function walkMasterPose(phase,legs){
  const wave=Math.sin(phase*2*Math.PI);
  const stride=24,stance=.56;
  const pitch=3+1.4*wave;
  const parts={
    2:{x:1.5*wave,y:7+5*Math.cos(phase*4*Math.PI),angle:pitch},
    1:{y:-.8*Math.sin(phase*4*Math.PI),angle:-pitch+.6*wave},
    3:{angle:4-18*Math.cos(phase*2*Math.PI)},
    4:{angle:2+9*Math.cos(phase*2*Math.PI)},
    7:{angle:4+3*wave},
    9:{angle:-3*wave},
    10:{angle:5+3*wave}
  };
  for(const [index,leg] of legs.entries()){
    const step=(phase+index*.5)%1;
    if(step<stance){
      aimMasterLeg(parts,leg,stride*(1-2*step/stance),0,0);
    }else{
      const swing=(step-stance)/(1-stance);
      const lift=Math.sin(Math.PI*swing)**1.2;
      aimMasterLeg(parts,leg,-stride*Math.cos(Math.PI*swing),-20*lift,10*lift*Math.cos(Math.PI*swing));
    }
  }
  return parts;
}

// Offset the phases so the hips, feet and upper body do not move as one block.
function sitMasterPose(phase,rig,legs){
  const ease=(start,end)=>{
    const t=clamp((phase-start)/(end-start),0,1);
    return t*t*(3-2*t);
  };
  const squat=ease(0,.50),seat=ease(.30,.86),relax=ease(.77,1);
  const lean=12*squat-17*seat+2*relax;
  const parts={
    2:{x:-14*squat-12*seat,y:32*squat+(rig.floor-72)*seat-2*relax,angle:lean},
    1:{angle:-lean*.62+3*squat-2*relax},
    3:{angle:-17*squat-6*seat},
    10:{angle:-14*squat-9*seat},
    4:{angle:-17*squat-41*seat+3*relax},
    7:{angle:-30*squat-12*seat+3*relax},
    9:{angle:7*seat},
    [weaponPiece.id]:{angle:22*squat+23*seat}
  };
  // The far heel slides out while the near knee remains raised in front of the chest.
  aimMasterLeg(parts,legs[0],76*ease(.31,.84),-4*seat,-17*seat);
  aimMasterLeg(parts,legs[1],57*ease(.13,.55),-2*seat,-5*seat);
  return parts;
}

// ก้มหยิบ (B): squat by 42% of the clip, hold the free hand at the ground until 62%, then stand.
// The game plays it once per picked item (pickupDuration 300 ms in dist/ground-items.js).
function pickupMasterPose(phase,legs){
  const ease=(start,end)=>{
    const t=clamp((phase-start)/(end-start),0,1);
    return t*t*(3-2*t);
  };
  const d=ease(0,.42)-ease(.62,1);
  const parts={
    2:{x:6*d,y:86*d,angle:18*d},
    1:{angle:14*d},
    3:{angle:-34*d},
    10:{angle:-10*d},
    4:{angle:-12*d},
    7:{angle:-24*d},
    [weaponPiece.id]:{angle:-30*d}
  };
  aimMasterLeg(parts,legs[0],12*d,0,0);
  aimMasterLeg(parts,legs[1],-6*d,0,0);
  return parts;
}

// Foot targets are relative to standing ground contact. The front boot stays at
// its new contact point while the hips and knife continue driving forward.
const masterStrikeForms={
  //                torso x/y/tilt      shoulder/elbow/wrist   guard   front foot x/y/tilt     rear foot x/y/tilt
  rest:    {body:[0,0,0],    arm:[0,0,0],     guard:0,   front:[0,0,0],     rear:[0,0,0]},
  load:    {body:[-9,7,-5],  arm:[16,-46,0],  guard:-18, front:[0,0,0],     rear:[0,0,0],     aim:14},
  step:    {body:[-3,10,-3], arm:[13,-74,0],  guard:-27, front:[23,-24,-9], rear:[0,0,0],     aim:4},
  reach:   {body:[9,9,-1],   arm:[16,-114,0], guard:-27, front:[45,-14,-7], rear:[0,0,0],     aim:1},
  stamp:   {body:[17,17,2],  arm:[16,-127,0], guard:-18, front:[48,0,0],    rear:[0,0,0],     aim:0},
  drive:   {body:[30,17,7],  arm:[-45,-64,2], guard:5,   front:[48,0,0],    rear:[2,-2,-3],   aim:0},
  thrust:  {body:[44,12,12], arm:[-99,-10,3], guard:26,  front:[48,0,0],    rear:[8,-4,-8],   aim:0},
  recoil:  {body:[34,16,7],  arm:[-68,-38,3], guard:16,  front:[48,0,0],    rear:[5,-2,-4],   aim:3},
  release: {body:[17,10,3],  arm:[-24,-40,2], guard:-2,  front:[35,-12,-5],rear:[0,0,0],     aim:18},
  close:   {body:[4,4,1],    arm:[-4,-14,0],  guard:0,   front:[7,-5,-3],   rear:[0,0,0],     aim:40},
  coil:    {body:[32,32,10], arm:[-44,-12,4], guard:16,  front:[48,0,0],    rear:[6,-2,-5],   aim:49},
  takeoff: {body:[44,-6,3],  arm:[-96,-13,2], guard:-11, front:[52,-8,10],  rear:[15,-14,16], aim:0},
  rising:  {body:[53,-49,-4],arm:[-119,-10,0],guard:-22, front:[70,-71,8],  rear:[20,-77,22], aim:-44},
  apex:    {body:[59,-72,-8],arm:[-132,-12,0],guard:-15, front:[82,-103,9], rear:[27,-91,20], aim:-70},
  cocked:  {body:[62,-67,-9],arm:[-138,-12,0],guard:-9,  front:[85,-90,4],  rear:[32,-86,15], aim:-81},
  falling: {body:[66,-41,2], arm:[-129,-7,2], guard:6,   front:[85,-47,1],  rear:[39,-61,12], aim:-43},
  chop:    {body:[73,14,16], arm:[-75,-4,9],  guard:28,  front:[90,0,0],    rear:[40,-7,-7],  aim:58},
  absorb:  {body:[72,30,19], arm:[-56,-3,12], guard:31,  front:[90,0,0],    rear:[40,0,0],    aim:71},
  stand:   {body:[58,14,8],  arm:[-38,-7,8],  guard:15,  front:[80,-10,-5], rear:[40,0,0],    aim:47},
  retreat: {body:[34,7,4],   arm:[-21,-8,4],  guard:8,   front:[45,0,0],    rear:[23,-13,-8], aim:40},
  reset:   {body:[11,6,1],   arm:[-7,-6,0],   guard:3,   front:[17,-13,-6],rear:[0,0,0],     aim:43}
};

const masterThrustTiming=[
  [0,'rest'],[.09,'load'],[.18,'step'],[.23,'reach'],[.28,'stamp'],[.32,'drive'],[.38,'thrust'],[.43,'thrust']
];
const masterAttackTiming=[...masterThrustTiming,[.52,'recoil'],[.66,'release'],[.76,'close'],[.83,'rest']];
const masterComboTiming=[...masterThrustTiming,[.54,'recoil'],[.66,'coil'],[.73,'takeoff'],
  [.84,'rising'],[.96,'apex'],[1.04,'cocked'],[1.13,'falling'],[1.21,'chop'],[1.29,'absorb'],
  [1.37,'absorb'],[1.54,'stand'],[1.70,'retreat'],[1.87,'reset'],[2,'rest']];

function strikeMasterPose(form,legs,bladeAngle){
  const {body:[x,y,pitch],arm:[shoulder,elbow,wrist],guard,aim,front,rear}=form;
  const parts={
    2:{x,y,angle:pitch},1:{angle:-pitch*.68},3:{angle:guard},4:{angle:shoulder},
    7:{angle:elbow},9:{angle:wrist},10:{angle:guard*.4},
    [weaponPiece.id]:{angle:aim===undefined?0:aim-bladeAngle-pitch-shoulder-elbow-wrist}
  };
  aimMasterLeg(parts,legs[0],...front);
  aimMasterLeg(parts,legs[1],...rear);
  return parts;
}

function sampledMasterMotion(duration,intervals,sample){
  return Array.from({length:intervals+1},(_,index)=>({
    time:Number((duration*index/intervals).toFixed(4)),
    parts:sample(index/intervals)
  }));
}

function masterMotionDrafts(){
  const previousKeys={
    'male-v2':{sit:3643459493,attack:42278707,'combo-1':663818811},
    'female-v2':{sit:1368449351,attack:2616968650,'combo-1':4233013207}
  };
  return [...masterRigs].flatMap(([rigId,rig])=>{
    const source=masterRigs.get(rig.motionSource)??rig;
    const legs=[masterLeg(source,5),masterLeg(source,6)];
    const weapon=source.sprites.find(part=>part.id===weaponPiece.id);
    const tip=source.targets.bladeTip;
    const bladeAngle=Math.atan2((tip.y-weapon.py)*weapon.h,(tip.x-weapon.px)*weapon.w)/rad;
    const strikeKeys=timing=>timing.map(([time,form])=>({
      time,parts:strikeMasterPose(masterStrikeForms[form],legs,bladeAngle)
    }));
    return [
      {id:'walk',title:'เดิน',duration:.96,loop:true,keys:sampledMasterMotion(.96,24,phase=>walkMasterPose(phase%1,legs))},
      {id:'sit',title:'นั่ง',duration:.90,keys:sampledMasterMotion(.90,24,phase=>sitMasterPose(phase,source,legs))},
      {id:'pickup',title:'ก้มหยิบ',duration:.30,keys:sampledMasterMotion(.30,12,phase=>pickupMasterPose(phase,legs))},
      {id:'attack',title:'โจมตี',duration:.83,keys:strikeKeys(masterAttackTiming)},
      {id:'combo-1',title:'คอมโบ-1',duration:2,layerDepth:{15:70,4:80},keys:strikeKeys(masterComboTiming)}
    ].map(({id,title,...motion})=>({
      ...motion,rigId,previousKeysHash:previousKeys[rigId]?.[id],
      id:'reo-explorer-'+rigId+'-'+id+'-draft',name:rig.name+' – '+title+' (ดราฟต์)'
    }));
  });
}
