'use strict';

const meshSpanMin=12;
const meshSpanMax=44;
const meshMaskCache=new WeakMap();

function jointMeshSettings(id){
  const value=pose.meshJoints?.[id];
  const span=(key,fallback)=>Number.isFinite(value?.[key])?clamp(value[key],meshSpanMin,meshSpanMax):fallback;
  return {enabled:value?.enabled!==false,front:span('front',32),back:span('back',22)};
}

function meshSmooth(value){
  const t=clamp(value,0,1);
  return t*t*(3-2*t);
}

function drawMeshFace(ctx,image,width,height,source,dest){
  const [p,q,r]=source,[a,b,c]=dest;
  const ux=q[0]-p[0],uy=q[1]-p[1],vx=r[0]-p[0],vy=r[1]-p[1];
  const det=ux*vy-uy*vx;
  if(det<=0)return;
  const dux=b[0]-a[0],duy=b[1]-a[1],dvx=c[0]-a[0],dvy=c[1]-a[1];
  const xx=(dux*vy-dvx*uy)/det,xy=(dvx*ux-dux*vx)/det;
  const yx=(duy*vy-dvy*uy)/det,yy=(dvy*ux-duy*vx)/det;
  const cx=(a[0]+b[0]+c[0])/3,cy=(a[1]+b[1]+c[1])/3;
  ctx.save();
  ctx.beginPath();
  // Overlap shared edges slightly to cover Canvas antialiasing seams.
  dest.forEach(([x,y],i)=>{
    const dx=x-cx,dy=y-cy,length=Math.hypot(dx,dy)||1;
    const px=x+.28*dx/length,py=y+.28*dy/length;
    if(i)ctx.lineTo(px,py);else ctx.moveTo(px,py);
  });
  ctx.closePath();
  ctx.clip();
  ctx.transform(xx,yx,xy,yy,a[0]-xx*p[0]-xy*p[1],a[1]-yx*p[0]-yy*p[1]);
  ctx.drawImage(image,0,0,width,height);
  ctx.restore();
}

function meshWeight(state,x,y,width,height){
  const {joint,cx,cy,slope,settings}=state;
  const across=x-cx,signed=y-cy-across*slope;
  const anterior=meshSmooth((across+8)/16);
  const span=settings.back+(settings.front-settings.back)*anterior;
  let weight=meshSmooth(signed/(span*Math.hypot(1,slope))+.5);
  const u=x/width,v=y/height;
  if(joint.id===8||joint.id===13){
    // Keep the center of the knee plate rigid, with a soft edge into the cloth.
    const radius=Math.hypot((u-joint.x-.08)/.145,(v-joint.y+.012)/.086);
    const cloth=meshSmooth((radius-.56)/.49);
    weight=.52+(weight-.52)*cloth;
  }
  if(joint.part===4&&!joint.separateWeapon){
    // The dagger shares a texture with the glove and moves with the distal chain.
    // Include transparent vertices around the tip so triangles crossing the
    // blade outline deform rigidly too. Fade out toward the shoulder above it.
    const blade=meshSmooth((u-.42)/.13)*meshSmooth((u+v-.85)/.18);
    weight+=(1-weight)*blade;
  }
  return weight;
}

function meshMask(image){
  if(meshMaskCache.has(image))return meshMaskCache.get(image);
  const canvas=document.createElement('canvas');
  canvas.width=canvas.height=64;
  const brush=canvas.getContext('2d',{willReadFrequently:true});
  brush.drawImage(image,0,0,64,64);
  const mask=brush.getImageData(0,0,64,64).data;
  meshMaskCache.set(image,mask);
  return mask;
}

function applyMeshJoint(ctx,state){
  const {cx,cy,x,y,motion}=state;
  ctx.translate(cx+x,cy+y);
  ctx.rotate(motion.angle*rad);
  ctx.translate(-cx,-cy);
}

function drawMeshLimb(ctx,image,width,height,left,top,joints,points,parent,wireId){
  const states=joints.map(joint=>{
    const motion=pieceTransform(joint.id),x=motion.x+motion.orbitX,y=motion.y+motion.orbitY;
    return {joint,motion,x,y,cx:width*joint.x,cy:height*joint.y,slope:joint.slope*height/width,
      settings:jointMeshSettings(joint.id),moves:Boolean(x||y||motion.angle)};
  });
  if(!states.some(state=>state.settings.enabled&&(state.moves||state.joint.id===wireId)))return false;
  const hard=states.filter(state=>state.moves&&!state.settings.enabled);
  const wire=states.find(state=>state.joint.id===wireId&&state.settings.enabled);
  const mask=wire?meshMask(image):null,lines=[];
  const edge=(state,x,fallback)=>state?state.cy+(x-state.cx)*state.slope:fallback;
  ctx.save();
  ctx.translate(left,top);
  for(let section=0;section<=hard.length;section++){
    const upper=hard[section-1],lower=hard[section];
    const columns=9,rows=12,stride=columns+1,source=[],dest=[];
    for(let row=0;row<=rows;row++){
      for(let col=0;col<=columns;col++){
        const x=width*col/columns,topEdge=edge(upper,x,0),bottomEdge=edge(lower,x,height);
        const y=topEdge+(bottomEdge-topEdge)*row/rows;
        source.push([x,y]);
        let u=x,v=y;
        // Distal transforms act first in texture space, then their parents.
        for(let index=states.length-1;index>=0;index--){
          const state=states[index];
          if(!state.moves)continue;
          const weight=state.settings.enabled?meshWeight(state,x,y,width,height):Number(hard.indexOf(state)<section);
          if(weight===0)continue;
          const rotated=rotatePoint([u-state.cx,v-state.cy],state.motion.angle*weight);
          u=state.cx+rotated[0]+state.x*weight;
          v=state.cy+rotated[1]+state.y*weight;
        }
        dest.push([u,v]);
      }
    }
    function face(ids){
      const src=ids.map(index=>source[index]),dst=ids.map(index=>dest[index]);
      drawMeshFace(ctx,image,width,height,src,dst);
      if(!wire)return;
      const x=(src[0][0]+src[1][0]+src[2][0])/3,y=(src[0][1]+src[1][1]+src[2][1])/3;
      const weight=meshWeight(wire,x,y,width,height),u=Math.floor(64*x/width),v=Math.floor(64*y/height);
      if(weight>0&&weight<1&&mask[(v*64+u)*4+3]>32)lines.push(dst);
    }
    for(let row=0;row<rows;row++){
      for(let col=0;col<columns;col++){
        const i=row*stride+col;
        face([i,i+1,i+stride]);
        face([i+1,i+stride+1,i+stride]);
      }
    }
    if(lower){
      ctx.save();
      for(const state of states){
        if(state===lower)break;
        applyMeshJoint(ctx,state);
      }
      bridgeJoint(ctx,image,width,lower.joint,{...lower.motion,x:lower.x,y:lower.y},lower.cx,lower.cy,lower.slope);
      ctx.restore();
    }
  }
  if(lines.length){
    ctx.strokeStyle='#ddffe3bb';
    ctx.lineWidth=.55;
    for(const [a,b,c] of lines){
      ctx.beginPath();ctx.moveTo(...a);ctx.lineTo(...b);ctx.lineTo(...c);ctx.closePath();ctx.stroke();
    }
  }
  for(const state of states){
    const inverse=ctx.getTransform().inverse();
    applyMeshJoint(ctx,state);
    const [px,py]=rigPivot(state.joint.id);
    addRigHandle(ctx,points,state.joint.id,parent,state.cx+px,state.cy+py,inverse);
    parent=state.joint.id;
  }
  if(parent===9&&!activeMasterRig())addRigTarget(ctx,points,'bladeTip',width,height);
  ctx.restore();
  return true;
}
