'use strict';

const masterPartIds = {head:1,torso:2,'left-arm':3,'right-arm':4,'left-leg':5,'right-leg':6,weapon:weaponPiece.id};
const masterPartLabels = {
  head:'ศีรษะ',torso:'ลำตัว','left-arm':'แขนซ้าย','right-arm':'แขนขวา',
  'left-leg':'ขาซ้าย','right-leg':'ขาขวา',weapon:weaponPiece.label
};
const masterJointParts = {
  7:'right-arm',9:'right-arm',10:'left-arm',11:'left-arm',
  8:'right-leg',12:'right-leg',13:'left-leg',14:'left-leg'
};
const masterRigSettings = {
  male:{
    name:'ชาย v.2', headTop:[426,8], bladeTip:[390,1379],
    joints:{
      7:[278,917,.47],9:[200,1015,.43],10:[690,922,-.51],11:[746,1046,-.49],
      8:[426,1297,-.08],12:[324,1453,-.16],13:[658,1294,-.05],14:[613,1455,-.15]
    }
  },
  female:{
    name:'หญิง v.2', headTop:[394,14], bladeTip:[397,1330],
    joints:{
      7:[344,875,.50],9:[276,989,.50],10:[641,883,-.51],11:[684,1017,-.53],
      8:[415,1244,-.08],12:[333,1410,-.15],13:[558,1241,-.05],14:[534,1415,-.15]
    }
  }
};

const fighterEquipmentScale = [1.25,1.35];
const masterArmorVariants = {
  'orbital-guard':{name:'Orbital Guard'},
  'fighter-c':{name:'Fighter C',reuseBeginnerMotion:true,previewEquipmentScale:fighterEquipmentScale},
  'fighter-brass':{name:'Fighter Brass',scale:.44,previewEquipmentScale:fighterEquipmentScale}
};

function makeMasterRig(sex, armor, variant='orbital-guard') {
  const settings = masterRigSettings[sex];
  const {drawOrder,parts:beginnerParts,headVariants=[]} = masterRigData[sex];
  const rigId = sex+'-v2'+(armor ? '-'+variant : '');
  const armorSettings = armor ? masterArmorVariants[variant] : {};
  const name = armor ? armorSettings.name+' / '+(sex==='male' ? 'Male' : 'Female') : settings.name;
  const parts = {...beginnerParts,...armor?.parts};
  const scale = armorSettings.scale ?? .25;
  const position = part => [part.offset.x + part.pivot.x, part.offset.y + part.pivot.y];
  if (armor) {
    const weapon = parts.weapon;
    parts.weapon = {...weapon,offset:{x:armor.grip[0]-weapon.pivot.x,y:armor.grip[1]-weapon.pivot.y}};
  }
  const [rootX,rootY] = position(parts.torso);
  const [armX,armY] = position(parts['right-arm']);
  const sprites = drawOrder.map(name => {
    const {size,pivot,src} = parts[name];
    const [x,y] = position(parts[name]);
    const isWeapon = name === 'weapon';
    return {
      id:masterPartIds[name], label:masterPartLabels[name], src,
      x:(x - (isWeapon ? armX : rootX)) * scale,
      y:(y - (isWeapon ? armY : rootY)) * scale,
      w:size.width * scale, h:size.height * scale,
      px:pivot.x / size.width, py:pivot.y / size.height
    };
  });
  function relativePoint(name, [x,y]) {
    const {offset,size} = parts[name];
    return {x:(x - offset.x)/size.width,y:(y - offset.y)/size.height};
  }
  const joints = Object.fromEntries(Object.entries({...settings.joints,...armor?.joints}).map(([id, [x,y,slope]]) => {
    const name = masterJointParts[id];
    const {size} = parts[name];
    return [id,{...relativePoint(name,[x,y]),slope:slope*size.width/size.height,separateWeapon:true}];
  }));
  const floor = Math.max(...['left-leg','right-leg'].map(name => parts[name].offset.y + parts[name].size.height));
  const headAssets = (armor?.parts.head ? [] : headVariants).map(({number,src,backSrc,width,pivot,size})=>({
    id:rigId+'-hair-'+number, rigId, slot:1, name:settings.name+' · ทรง '+number,
    src, size:100*width/parts.head.size.width, px:pivot[0]/size[0], py:pivot[1]/size[1],
    ...(backSrc ? {backSrc} : {})
  }));
  return [rigId,{
    name, sex, defaultWeaponHidden:Boolean(armor),
    ...(armorSettings.reuseBeginnerMotion ? {motionSource:sex+'-v2'} : {}),
    previewEquipmentScale:armorSettings.previewEquipmentScale,
    sprites, joints, floor:(floor-rootY)*scale, images:new Map(),
    headAssets,
    targets:{
      headTop:{parent:1,...relativePoint('head',armor?.headTop??settings.headTop)},
      bladeTip:{parent:weaponPiece.id,x:(settings.bladeTip[0]-beginnerParts.weapon.offset.x)/parts.weapon.size.width,
        y:(settings.bladeTip[1]-beginnerParts.weapon.offset.y)/parts.weapon.size.height}
    }
  }];
}

const masterRigs = typeof masterRigData==='undefined'?new Map():new Map(
  Object.keys(masterRigSettings).map(sex=>makeMasterRig(sex))
    .concat(typeof orbitalGuardData==='undefined'?[]:
      Object.entries(orbitalGuardData).map(([sex,armor])=>makeMasterRig(sex,armor)))
    .concat(typeof fighterCData==='undefined'?[]:
      Object.entries(fighterCData).map(([sex,armor])=>makeMasterRig(sex,armor,'fighter-c')))
    .concat(typeof fighterBrassData==='undefined'?[]:
      Object.entries(fighterBrassData).map(([sex,armor])=>makeMasterRig(sex,armor,'fighter-brass')))
);
