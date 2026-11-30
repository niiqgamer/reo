'use strict';
const idleDuration=2.8;
const idleFrames=Array.from({length:15},(_,i)=>{
  const time=i/5;
  const phase=2*Math.PI*time/idleDuration;
  const breath=(1-Math.cos(phase))/2;
  const sway=Math.sin(phase);
  const delayed=(1-Math.cos(phase-.43))/2;
  pose=neutral('explorer');
  const rootAngle=-.7+1.35*sway;
  changeTransform(2,{x:.8*sway,y:1.15-2.55*breath,angle:rootAngle});
  changeTransform(1,{x:.32*sway,y:-.42*delayed,angle:.6-.76*sway});
  changeTransform(3,{angle:-2.5+.85*sway+.55*delayed});
  changeTransform(4,{angle:1.8+.95*sway-.95*delayed});
  changeTransform(10,{angle:-2+.75*delayed});
  changeTransform(7,{angle:2.8+1.15*delayed});
  changeTransform(9,{angle:-1.3-.85*sway});
  const root=pieceTransform(2);
  // Counter the torso motion at the hips so the two boots stay planted.
  for(const leg of pieces.filter(p=>p.id===5||p.id===6)){
    const anchor=rotatePoint([leg.x-root.x-root.orbitX,leg.y-root.y-root.orbitY],-rootAngle);
    changeTransform(leg.id,{x:anchor[0]-leg.x,y:anchor[1]-leg.y,angle:-rootAngle});
  }
  return {time,parts:captureFrame()};
});
idleFrames.at(-1).parts=copy(idleFrames[0].parts);
pose=neutral('explorer');
pose.duration=idleDuration;
pose.keys=idleFrames;
rigVisible=false;
el('rig').setAttribute('aria-pressed','false');
el('name').value='Idle · ยืนพัก';
seek(0);
