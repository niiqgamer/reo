'use strict';

// Each row adds an offset to the authored pose at a time in seconds.
// With zero endpoints, action clips keep their original starting and ending poses.
const polishTracks = {
  attack1: {
    channels: [[2,'x'],[2,'y'],[1,'angle'],[3,'angle'],[10,'angle'],[13,'angle']],
    rows: [[0,0,0,0,0,0,0],[.14,-3,2,3,-8,-4,4],[.19,3,0,1,2,1,1],
      [.23,1,0,-2,9,4,-2],[.29,0,1,-3,6,6,1],[.42,-1,2,1,-2,2,3],[.53,0,0,0,0,0,0]]
  },
  'Beginner-Sit': {
    channels: [[1,'angle'],[1,'y'],[3,'angle'],[10,'angle'],[7,'angle']],
    rows: [[0,0,0,0,0,0],[.09,4,-2,-7,3,2],[.21,7,-4,-15,7,4],
      [.26,4,0,-12,10,6],[.32,-3,2,-6,6,3],[.37,-1,1,-2,2,1],[.4,0,0,0,0,0]]
  },
  combo1: {
    channels: [[1,'angle'],[3,'angle'],[10,'angle'],[13,'angle']],
    rows: [[0,0,0,0,0],[.08,2,-4,2,2],[.18,-2,6,4,-1],[.31,1,2,2,1],
      [.39,3,-6,1,3],[.49,-3,9,5,-2],[.62,1,3,2,2],[.70,4,-8,1,4],
      [.80,-4,12,6,-3],[.93,2,2,2,3],[1.03,6,-10,8,5],[1.14,-4,-14,12,4],
      [1.28,-6,-8,8,2],[1.48,4,10,-1,-2],[1.56,7,14,3,3],[1.66,5,7,7,5],
      [1.79,-2,-3,4,1],[2,0,0,0,0]]
  }
};

// Right-facing jump: lift at the hip and fold the boot back under the knee.
// Columns are thigh, knee and ankle, first for the near leg and then the far leg.
const comboJumpLegs = new Map([
  [1.03, [-12, 22, -8, -6, 14, -5]],
  [1.14, [-28, 36, -9, -8, 22, -4]],
  [1.28, [-39, 46, -12, -9, 28, -5]],
  [1.39, [-28, 37, -9, -7, 21, -4]],
  [1.48, [-14, 22, -5, -4, 12, -3]],
  [1.56, [-7, 13, -4, -4, 9, -2]],
  [1.66, [-12, 21, -7, -9, 15, -5]],
]);

function tunePose(project, key, index) {
  const parts = structuredClone(key.parts);
  function add(id, field, delta) {
    const part = parts[id] ??= {};
    part[field] = (part[field] ?? 0) + delta;
  }
  const phase = (key.time % project.duration) / project.duration * 2 * Math.PI;
  if (project.name === 'idle1') {
    // Short inhale, longer exhale. Keep the legs and weapon attachment in place.
    const breath = Math.sin(phase) + .2 * Math.sin(2 * phase - .8);
    add(1,'y',-1.7 * breath);
    add(1,'angle',1.4 * Math.sin(phase - .45));
    add(3,'angle',2.3 * Math.sin(phase - .6));
    add(10,'angle',1.8 * Math.sin(phase - .95));
    add(9,'angle',1.3 * Math.sin(phase - .8));
  } else if (project.name === 'walk1') {
    add(1,'y',-1.8 * Math.cos(phase * 2 - .35));
    add(1,'angle',-1.6 * Math.sin(phase - .3));
    add(3,'angle',5 * Math.sin(phase - .5));
    add(10,'angle',3.5 * Math.sin(phase - .95));
    // Filter isolated spikes in the swinging knee. Counter-rotate the boot.
    const cycle = project.keys.length - 1;
    for (const [knee, ankle, side] of [[8,12,1],[13,14,-1]]) {
      const adjacent = [-1,1].map(d => project.keys[(index+d+cycle)%cycle].parts[knee]?.angle ?? 0);
      const correction = (adjacent[0]/2 + adjacent[1]/2 - (parts[knee]?.angle ?? 0))
        * .45 * Math.max(0, side * Math.sin(phase));
      add(knee,'angle',correction);
      add(ankle,'angle',-correction);
    }
  } else {
    const {channels,rows} = polishTracks[project.name];
    const end = rows.find(row => row[0] >= key.time) ?? rows.at(-1);
    const start = rows[Math.max(0,rows.indexOf(end)-1)];
    const t = start === end ? 0 : (key.time-start[0])/(end[0]-start[0]);
    channels.forEach(([id,field], i) => add(id,field,start[i+1]+(end[i+1]-start[i+1])*t));
    const legs=project.name==='combo1' && comboJumpLegs.get(key.time);
    if(legs){
      [6,8,12,5,13,14].forEach((id,i)=>{
        parts[id]={...parts[id], angle:legs[i]};
      });
    }
  }
  return {time:key.time,parts};
}

// Monotone cubic tangents round off corners without overshooting key values.
function jointSlope(prev, current, next, before, after) {
  const a = (current-prev)/before, b = (next-current)/after;
  if (a*b <= 0) return 0;
  const w1 = 2*after+before, w2 = after+2*before;
  return (w1+w2)/(w1/a+w2/b);
}

function bakePolish(project, strength) {
  if (!strength) return structuredClone(project.keys);
  const keys = project.keys, last = keys.length-1;
  const tuned = keys.map((k,i) => tunePose(project,k,i));
  const loop = ['idle1','walk1'].includes(project.name);
  const baked = [];
  // Bound extra keys to one per ~32 ms. Always include the original contact times.
  function value(key,id,field){return key.parts[id]?.[field] ?? (field==='size'?100:0);}
  for (let i=0;i<last;i++) {
    const a=tuned[i], b=tuned[i+1], dt=b.time-a.time;
    const prev=tuned[i-1] ?? (loop?tuned[last-1]:null);
    const next=tuned[i+2] ?? (loop?tuned[1]:null);
    const count=Math.ceil(dt/.032);
    for(let step=0;step<count;step++){
      const t=step/count, parts={};
      for(const {id} of [...pieces,...limbJoints]){
        const result={};
        for(const field of ['x','y','angle','size','orbitX','orbitY']){
          const v=value(a,id,field), w=value(b,id,field);
          const before=i===0&&loop?project.duration-prev.time:a.time-prev?.time;
          const after=i+1===last&&loop?next.time:next?.time-b.time;
          const m=prev?jointSlope(value(prev,id,field),v,w,before,dt):0;
          const n=next?jointSlope(v,w,value(next,id,field),dt,after):0;
          const curved=v+(w-v)*t*t*(3-2*t)+dt*t*(1-t)*(m*(1-t)-n*t);
          const original=value(keys[i],id,field)*(1-t)+value(keys[i+1],id,field)*t;
          const adjusted=Number((original+strength*(curved-original)).toFixed(5));
          if(adjusted!==(field==='size'?100:0))result[field]=adjusted;
        }
        if(Object.keys(result).length)parts[id]=result;
      }
      baked.push({time:step===0?a.time:Number((a.time+dt*t).toFixed(6)),parts});
    }
  }
  const matchingEnds=JSON.stringify(keys[0].parts)===JSON.stringify(keys[last].parts);
  baked.push({time:keys[last].time,parts:structuredClone(matchingEnds?baked[0].parts:keys[last].parts)});
  // Keep authored keys editable. Drop intermediate samples where linear playback
  // already follows the curve within a quarter rig unit (or half a degree).
  const retained=[baked[0]];
  function keepCurve(start,end){
    const a=baked[start],b=baked[end];
    let worst=1,split=start;
    for(let j=start+1;j<end;j++){
      const key=baked[j], t=(key.time-a.time)/(b.time-a.time);
      for(const {id} of [...pieces,...limbJoints]){
        for(const field of ['x','y','angle','size','orbitX','orbitY']){
          const linear=value(a,id,field)*(1-t)+value(b,id,field)*t;
          const tolerance=field==='angle' ? .5 : .25;
          const error=Math.abs(value(key,id,field)-linear)/tolerance;
          if(error>worst){worst=error;split=j;}
        }
      }
    }
    if(split===start){retained.push(b);return;}
    keepCurve(start,split);keepCurve(split,end);
  }
  let start=0;
  for(const key of keys.slice(1)){
    const end=baked.findIndex(frame=>frame.time===key.time);
    keepCurve(start,end);start=end;
  }
  return retained;
}
