'use strict';

function masterIdlePose(phase,rig,isMale){
  const breathAt=time=>(1-Math.cos(2*Math.PI*time))/2;
  const breath=breathAt(phase);
  const delayedBreath=breathAt(phase-.075)-breathAt(-.075);
  const drift=Math.sin(2*Math.PI*phase)*Math.sin(Math.PI*phase)**2;
  const pitch=.64*breath+(isMale ? .42 : .54)*drift;
  const sway=(isMale ? .72 : .92)*drift;
  const rise=-(isMale?2.28:1.94)*breath;
  const parts={
    2:{x:sway,y:rise,angle:pitch,size:100+(isMale ? .85 : .75)*breath},
    1:{x:-.38*delayedBreath,y:-.32*delayedBreath,angle:-pitch+.58*delayedBreath},
    3:{angle:-1.34*breath+.50*drift},
    4:{angle:1.08*breath-.43*drift},
    [weaponPiece.id]:{angle:-.28*delayedBreath}
  };
  // Cancel the torso movement at the legs so both feet stay planted.
  for(const {id,x,y} of rig.sprites.filter(part=>part.id===5||part.id===6)){
    const [targetX,targetY]=rotatePoint([x-sway,y-rise],-pitch);
    parts[id]={x:targetX-x,y:targetY-y,angle:-pitch};
  }
  return parts;
}

const masterIdleDuration=2.8;
const masterIdleIntervals=40;
function masterIdleProjects(){
  return [...masterRigs].map(([rigId,rig])=>({
    id:'reo-explorer-'+rigId+'-idle',
    rigId,
    name:rig.name+' – Idle',
    loop:true,
    duration:masterIdleDuration,
    keys:Array.from({length:masterIdleIntervals+1},(_,frame)=>({
      time:Number((frame*masterIdleDuration/masterIdleIntervals).toFixed(2)),
      parts:masterIdlePose((frame%masterIdleIntervals)/masterIdleIntervals,rig,rigId==='male-v2')
    }))
  }));
}
