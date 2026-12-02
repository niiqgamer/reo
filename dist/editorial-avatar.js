"use strict";

const editorialAvatar = (() => {
  const jobs = {
    explorer: { label:"นักสำรวจ", base:"#e8c598", light:"#fae5bf", shade:"#a47156", accent:"#d89962", boot:"#898c71" },
    fighter: { base:"#715260", light:"#ece1c3", shade:"#513b46", accent:"#bc9262", boot:"#674c3f", trousers:"#c3a583" },
    ranger: { base:"#716055", light:"#d9c2a0", shade:"#483c38", accent:"#8b9871", boot:"#70503b", trousers:"#a18c6f" },
    spellcaster: { base:"#75536e", light:"#e8ccab", shade:"#49364e", accent:"#c69a64", boot:"#624b49", trousers:"#b39b83" },
    supporter: { base:"#e6d2ae", light:"#fff0d3", shade:"#b39a7d", accent:"#78876a", boot:"#725742", trousers:"#8b8772" },
  };
  const weapons = {
    dagger: { label:"มีด", mode:"thrust", note:"มือหลักโอบด้ามหลังโกร่ง มือว่างยกกันตัว" },
    sword: { label:"ดาบ", mode:"slash", note:"มือหลักอยู่ใต้โกร่ง อีกมือช่วยถ่วงสมดุล" },
    greatsword: { label:"ดาบใหญ่", mode:"heavy", support:[-27,0], note:"มือหลักอยู่ใกล้โกร่ง มือรองอยู่ท้ายด้ามตลอดการเหวี่ยง" },
    bow: { label:"ธนู", mode:"draw", note:"มือรองยันคันธนู มือหลักเหนี่ยวสายและปล่อยเมื่อสุดท่า" },
    rifle: { label:"ปืนไรเฟิล", mode:"aim", support:[38,-8], note:"มือหลักอยู่ที่ด้าม มือรองรองท่อนหน้า พานท้ายอยู่ชิดแนวไหล่" },
    wand: { label:"คทาเล็ก", mode:"cast", note:"มือหลักโอบด้าม มือว่างอยู่หน้าลำตัว" },
    staff: { label:"คทาใหญ่", mode:"pole", support:[-31,0], note:"สองมือจับแกนคทาคนละตำแหน่ง แล้วดันคทาพร้อมกัน" },
    orb: { label:"ออร์บ", mode:"orb", note:"ฝ่ามือรองจากด้านล่าง นิ้วโอบขอบออร์บ" },
    cross: { label:"กางเขนใหญ่", mode:"raise", support:[-27,0], note:"มือหลักอยู่สูงกว่ามือรองบนด้าม ทั้งคู่ยกกางเขนพร้อมกัน" },
  };

  const size = { upper:42, fore:44 };
  const colors = { skin:"#f3b58f", skinLight:"#ffd5ab", shadow:"#8c5d55", grip:"#805846",
    metal:"#b7c2bc", edge:"#fff1c9", gold:"#ddb278", crystal:"#a992c7", green:"#9ebbae" };

  function capsule(brush, a, b, width, fill) {
    brush.lineWidth = width;
    brush.lineCap = "round";
    brush.strokeStyle = fill;
    brush.beginPath();
    brush.moveTo(...a);
    brush.lineTo(...b);
    brush.stroke();
  }
  
  function oval(brush, x, y, rx, ry, fill) {
    brush.fillStyle = fill;
    brush.beginPath();
    brush.ellipse(x,y,rx,ry,0,0,Math.PI * 2);
    brush.fill();
  }
  
  function rounded(brush, x, y, w, h, r, fill) {
    brush.fillStyle = fill;
    brush.beginPath();
    brush.roundRect(x,y,w,h,r);
    brush.fill();
  }
  
  function shape(brush, d, fill) {
    brush.fillStyle = fill;
    brush.fill(new Path2D(d));
  }
  
  function lerp(a, b, t) { return a + (b-a)*t; }
  function mix(a,b,t) { return [lerp(a[0],b[0],t),lerp(a[1],b[1],t)]; }
  function pulse(t,start,end) { return t > start && t < end ? Math.sin(Math.PI*(t-start)/(end-start)) : 0; }
  function curve(t, frames) {
    for (let i = 1; i < frames.length; i++) {
      if (t > frames[i][0]) continue;
      const [start,a] = frames[i-1], [end,b] = frames[i];
      const u = (t-start)/(end-start);
      return lerp(a,b,u*u*(3-2*u));
    }
    return frames.at(-1)[1];
  }
  
  function transformPoint(origin, rotation, point) {
    const [x,y] = point;
    const cos = Math.cos(rotation), sin = Math.sin(rotation);
    return [origin[0]+x*cos-y*sin,origin[1]+x*sin+y*cos];
  }
  
  function solveElbow(shoulder, hand, bend) {
    const dx = hand[0]-shoulder[0], dy = hand[1]-shoulder[1];
    const actual = Math.max(1,Math.hypot(dx,dy));
    const reach = Math.max(5,Math.min(actual,size.upper+size.fore-.8));
    const axis = (size.upper**2-size.fore**2+reach**2)/(2*reach);
    const offset = Math.sqrt(Math.max(0,size.upper**2-axis**2))*bend;
    return [shoulder[0]+(dx*axis-dy*offset)/actual,shoulder[1]+(dy*axis+dx*offset)/actual];
  }
  
  function armedPose(id, t, dx, dy) {
    const motion = weapons[id];
    const load = pulse(t,.02,.49), contact = pulse(t,.32,.8);
    const angle = ({
      thrust: -.12-.46*load+.13*contact,
      slash: -.31-1.54*load+.72*contact,
      heavy: -.44-1.0*load+.96*contact,
      draw: -.06-.12*load, aim: -.045-.13*pulse(t,.53,.7),
      cast: -.92-.47*load+.46*contact,
      pole: -.67-.69*load+.5*contact,
      orb: -.12+.2*contact,
      raise: -1.25-.25*load+.47*contact,
    })[motion.mode];
    const centers = {
      thrust:[248-12*load+35*contact,220-4*contact], slash:[246-8*load+22*contact,218-13*load+7*contact],
      heavy:[225-10*load+15*contact,231-9*load], draw:[257+4*load,204-4*load],
      aim:[215-5*pulse(t,.53,.7),206-6*load], cast:[241-4*load+17*contact,226-29*contact],
      pole:[223-5*load+13*contact,222-9*contact], orb:[247+9*contact,234-36*contact],
      raise:[227-4*load+12*contact,219-17*contact],
    };
    const center = centers[motion.mode].map((value,i)=>value+(i ? dy : dx));
    const pull = motion.mode === "draw" ? curve(t,[[0,16],[.49,51],[.61,16],[1,16]]) : 0;
    const near = motion.mode === "draw" ? transformPoint(center,angle,[-pull,0]) : center;
    const far = motion.mode === "draw" ? center : motion.support ? transformPoint(center,angle,motion.support) : null;
    return { id, center, near, far, angle, pull, released: t >= .5 && t < .65 };
  }
  
  const weaponViews = [
    [.31,.36,-.06,1], [1,.16,0,1], [1,0,0,1],
    [1,-.18,0,1], [.29,-.38,.09,1],
  ];

  function weaponPoint(held, point) {
    const [a,b,c,d] = held.basis;
    const [x,y] = point;
    return [held.center[0] + a*x + c*y,held.center[1] + b*x + d*y];
  }

  function projectWeapon(held, view) {
    const basis = weaponViews[view];
    const centered = [lerp(210,held.center[0],view === 0 || view === 4 ? .64 : 1),held.center[1]];
    const projected = { ...held, center:centered, basis };
    const project = point => weaponPoint(projected,[point[0]-held.center[0],point[1]-held.center[1]]);
    projected.near = project(held.near);
    projected.far = held.far && project(held.far);
    const axis = weaponPoint(projected,[Math.cos(held.angle),Math.sin(held.angle)]);
    projected.handAngle = Math.atan2(axis[1]-centered[1],axis[0]-centered[0]);
    return projected;
  }

  function characterPose(pose, t, weapon, view) {
    const cyc = t*Math.PI*2;
    const stride = pose === "walk" ? Math.sin(cyc) : 0;
    const seated = pose === "sit";
    const seat = seated ? curve(t,[[0,0],[.25,1],[.75,1],[1,0]]) : 0;
    const attack = pose === "armed" || pose === "unarmed";
    const load = attack ? pulse(t,0,.51) : 0;
    const impact = attack ? pulse(t,.33,.78) : 0;
    const dx = -12*seat-4*load+10*impact;
    const dy = seated ? 48*seat : pose === "walk" ? -5*Math.abs(Math.cos(cyc)) : pose === "idle" ? -2*Math.sin(cyc) : 4*load-4*impact;
    const hip = [209+dx,263+dy];
    const shoulders = [[180+dx,180+dy],[238+dx,182+dy]];
    const toe = [mix([185-28*stride-13*impact,381-18*Math.max(0,stride)],[237,378],seat),
      mix([229+32*stride+18*impact,384-18*Math.max(0,-stride)],[269,380],seat)];
    const knees = [mix([182-12*stride-8*impact,318+dy*.25],[236,324],seat),
      mix([226+13*stride+9*impact,321+dy*.25],[261,329],seat)];
    let near = mix([253+dx-24*stride,254+dy-8*Math.abs(stride)],[265+dx,259+dy],seat);
    let far = mix([164+dx+23*stride,253+dy-8*Math.abs(stride)],[236+dx,244+dy],seat);
    if (view === 2) {
      shoulders[0] = [217+dx,181+dy];
      shoulders[1] = [207+dx,184+dy];
      toe[0] = mix([200-31*stride-13*impact,374-17*Math.max(0,stride)],[243,372],seat);
      toe[1] = mix([216+35*stride+18*impact,384-18*Math.max(0,-stride)],[261,384],seat);
      knees[0] = mix([204-15*stride,310+dy*.25],[237,321],seat);
      knees[1] = mix([214+18*stride+7*impact,316+dy*.25],[257,328],seat);
      far = mix([201+dx+24*stride,250+dy-8*Math.abs(stride)],[238+dx,242+dy],seat);
      near = mix([215+dx-27*stride,254+dy-8*Math.abs(stride)],[254+dx,252+dy],seat);
    }
    const held = weapons[weapon] && !seated && pose !== "unarmed"
      ? projectWeapon(armedPose(weapon,pose === "armed" ? t : 0,dx,dy),view) : null;
    if (held) {
      near = held.near;
      far = held.far ?? [184+dx+7*impact,220+dy];
      if (held.id === "rifle") shoulders.reverse();
    }
    if (pose === "unarmed") {
      near = [253+dx+37*impact-15*load,211+dy-10*impact];
      far = [208+dx-10*impact+8*load,203+dy-9*load];
      if (view === 0 || view === 4) {
        near[0] -= 22*impact;
        near[1] += (view === 0 ? 18 : -16)*impact;
      }
      if (view === 2) near[0] -= 10*impact;
    }
    return { shoulders, near, far, toe, knees, hip, dx, dy, seated, held, leaning:.07*seat+.03*stride+.08*impact };
  }
  
  function leg(brush, hip, knee, ankle, job, far, view, outfit) {
    const cuff = mix(knee,ankle,outfit === "ranger" ? .27 : .70);
    const fabric = job.trousers || (far ? job.shade : job.base);
    capsule(brush,hip,knee,28,fabric);
    capsule(brush,knee,cuff,25,fabric);
    if (far && job.trousers) capsule(brush,hip,cuff,22,"#46313d26");
    capsule(brush,mix(knee,cuff,.63),cuff,24,job.accent);
    capsule(brush,cuff,ankle,23,job.boot);
    if (outfit === "fighter" && view < 3) {
      brush.save();
      brush.translate(...knee);
      brush.rotate(Math.atan2(knee[1]-hip[1],knee[0]-hip[0])-Math.PI/2);
      shape(brush,"M-12-10L10-10L15-2L10 12H-8L-14 5Z",far ? "#766b62" : "#a29d91");
      shape(brush,"M-10-8H9L11-4H-11Z","#e0c7a3");
      brush.restore();
    } else if (outfit === "fighter") {
      capsule(brush,[knee[0]-9,knee[1]],[knee[0]+9,knee[1]],7,"#745a4c");
    }
    if (view === 2) {
      brush.save();
      brush.translate(...ankle);
      shape(brush,"M-12-8Q-10-5 5-5L27-6Q33-5 32 0L29 4H-9Q-15 4-12-8Z",job.shade);
      shape(brush,"M-12-18Q-2-21 9-14Q15-8 23-10Q31-10 33-5Q32 0 25 0L-8-2Q-16-4-12-18Z",job.boot);
      shape(brush,"M11-9Q26-13 29-8Q29-4 20-4Q11-3 11-9Z",job.light);
      brush.restore();
      return;
    }
    rounded(brush,ankle[0]-12,ankle[1]-8,37,12,6,job.shade);
    rounded(brush,ankle[0]-14,ankle[1]-15,40,14,7,job.boot);
    rounded(brush,ankle[0]+2,ankle[1]-13,18,7,4,job.light);
  }
  
  function arm(brush, shoulder, hand, job, far, outfit, elbow = solveElbow(shoulder,hand,far ? 1 : -1)) {
    const cuff = mix(hand,elbow,.29);
    capsule(brush,shoulder,elbow,24,far ? job.shade : job.base);
    capsule(brush,elbow,cuff,21,far ? job.shade : job.base);
    capsule(brush,mix(cuff,elbow,.16),cuff,21,job.accent);
    const wrist = mix(hand,elbow,.1);
    capsule(brush,cuff,wrist,13,colors.skin);
    const angle = Math.atan2(hand[1]-elbow[1],hand[0]-elbow[0]);
    if (outfit === "fighter") {
      const armAngle = Math.atan2(elbow[1]-shoulder[1],elbow[0]-shoulder[0]);
      brush.save();
      brush.translate(...shoulder);
      brush.rotate(armAngle);
      shape(brush,"M-12-10Q-5-18 8-17L23-11L26 9L10 17Q-6 16-12 9Z",far ? "#736760" : "#89847a");
      shape(brush,"M-9-9Q1-15 11-13L22-8L22-3Q4-10-9-5Z","#cfaa76");
      brush.restore();
      const bracer = mix(elbow,hand,.48);
      capsule(brush,bracer,wrist,18,far ? "#77645b" : "#969087");
      capsule(brush,mix(bracer,wrist,.7),wrist,19,job.accent);
    } else if (outfit === "supporter") {
      capsule(brush,mix(cuff,elbow,.25),cuff,23,job.light);
    } else if (outfit === "spellcaster") {
      capsule(brush,mix(elbow,cuff,.45),cuff,24,far ? job.shade : job.base);
      capsule(brush,mix(elbow,cuff,.86),cuff,24,job.accent);
    }
    return { hand, angle };
  }
  
  function palm(brush, hand, angle, closed, fingers) {
    brush.save();
    brush.translate(...hand);
    brush.rotate(angle);
    if (!fingers) {
      rounded(brush,-8,-8,15,16,7,colors.skin);
      if (!closed) oval(brush,3,-4,5,4,colors.skinLight);
    } else {
      rounded(brush,-6,-6,12,12,4,colors.skin);
      rounded(brush,-4,-4,9,3,1.5,colors.skinLight);
      rounded(brush,-5,1,10,2.5,1.2,"#dc966f");
      oval(brush,-4,4,3,4,colors.skinLight);
    }
    brush.restore();
  }
  
  function profileCostume(brush, job) {
    const suit = brush.createLinearGradient(176,204,250,201);
    suit.addColorStop(0,job.base);
    suit.addColorStop(.73,job.light);
    suit.addColorStop(1,job.base);
    shape(brush,"M195 169Q207 164 219 168Q229 175 233 188Q248 202 249 214Q247 225 234 229L228 242Q239 255 231 265Q224 273 210 270L184 264Q175 259 179 246Q184 232 180 217Q173 201 183 183Z",suit);
    shape(brush,"M200 167Q215 164 221 170L225 177Q213 185 194 178Z",job.light);
    shape(brush,"M212 178Q232 181 242 196Q250 210 244 219L230 227Q224 208 210 199Z",job.accent);
    shape(brush,"M234 194Q244 202 244 210Q242 219 234 222L232 216Q238 211 234 203Z",job.light);
    shape(brush,"M180 245Q202 251 231 243L234 253Q211 263 180 255Z",job.shade);
    rounded(brush,227,243,10,13,4,job.light);
  }

  function starterCostume(brush, p, view) {
    const j = jobs.explorer;
    brush.save();
    brush.translate(p.dx,p.dy);
    if (view === 2) {
      profileCostume(brush,j);
      brush.restore();
      return;
    }
    shape(brush,"M190 168Q207 163 229 169Q249 178 246 197L235 250Q231 263 216 265L192 263Q180 262 177 250L171 212Q161 182 190 168Z",j.base);
    shape(brush,"M192 166Q207 176 228 167L231 178Q209 194 187 178Z",j.light);
    if (view > 2) {
      rounded(brush,184,180,50,58,13,j.shade);
      rounded(brush,190,182,38,29,10,j.accent);
      rounded(brush,203,202,11,12,4,j.light);
      rounded(brush,180,246,57,10,5,j.shade);
      brush.restore();
      return;
    }
    shape(brush,"M174 190Q196 177 208 198Q228 179 241 190L234 224Q207 230 183 220Z",j.accent);
    rounded(brush,205,182,7,65,3.5,j.light);
    rounded(brush,179,246,60,12,5,j.shade);
    rounded(brush,203,243,15,17,4,j.light);
    brush.restore();
  }

  function coatPanels(brush, p, job, outfit, view) {
    const spell = outfit === "spellcaster";
    const profile = view === 2;
    const width = profile ? 15 : 21;
    const hang = p.seated ? 0 : spell ? .5 : .32;
    const hems = p.knees.map((knee,index) => mix(knee,p.toe[index],hang));
    if (!p.seated) {
      const [x,y] = p.hip;
      const height = Math.min(hems[0][1],hems[1][1])-y-5;
      const spread = profile ? 22 : spell ? 39 : 34;
      brush.save();
      brush.translate(x,y);
      shape(brush,`M-24-17H25L${spread} ${height}Q0 ${height+13} -${spread} ${height-3}Z`,job.shade);
      brush.restore();
    }
    for (const [index, sign] of [[0,-1],[1,1]]) {
      const start = [p.hip[0]+sign*(profile ? 11 : 16),p.hip[1]-9];
      const hem = hems[index];
      brush.save();
      brush.translate(...start);
      const dx = (hem[0]-start[0])*(p.seated ? .8 : .48)+sign*(spell ? 8 : 5);
      const dy = hem[1]-start[1];
      shape(brush,`M-${width} 0H${width}L${dx+width+3} ${dy-5}Q${dx} ${dy+13} ${dx-width-5} ${dy+3}Z`,
        spell ? "#4a3547" : "#9d8069");
      shape(brush,`M${3-width} 2H${width-3}L${dx+width} ${dy-6}Q${dx} ${dy+7} ${dx-width-2} ${dy+1}Z`,
        index === 0 ? job.shade : job.base);
      const edge = dx-sign*(width-5);
      if (spell) {
        shape(brush,`M${-sign*(width-5)} 4L${edge} ${dy}L${edge+sign*8} ${dy-2}L${-sign*(width-13)} 5Z`,job.light);
        capsule(brush,[dx+sign*(width-2),dy-11],[dx+sign*4,dy-3],2.4,job.accent);
      } else {
        capsule(brush,[dx-width+3,dy-6],[dx+width-1,dy-11],2.3,job.light);
        rounded(brush,dx-10,dy-28,20,9,2,job.shade);
      }
      brush.restore();
    }
  }

  function classCostume(brush, p, job, outfit, direction, view, female) {
    const profile = view === 2;
    const rear = view > 2;
    const mirrored = direction > 4;
    brush.save();
    brush.translate(209+p.dx,p.dy);
    brush.scale((profile ? .74 : view === 0 || view === 4 ? 1.03 : .95)*(female ? .95 : 1),1);
    brush.translate(-209,0);
    const torso = brush.createLinearGradient(171,187,250,197);
    torso.addColorStop(0,job.shade);
    torso.addColorStop(.47,job.base);
    torso.addColorStop(.8,outfit === "supporter" ? job.light : job.base);
    torso.addColorStop(1,job.shade);
    shape(brush,"M188 171Q207 163 230 172Q251 178 248 197L237 231L240 253Q234 268 209 267Q187 269 176 256L181 235L171 203Q165 180 188 171Z",torso);

    if (outfit === "fighter") {
      shape(brush,"M175 186Q208 174 245 184L243 211L233 234Q209 246 185 233L176 212Z","#66534d");
      for (const [index, width] of [32,28,23].entries()) {
        const y = 187+index*16;
        shape(brush,`M${209-width} ${y}Q209 ${y-8} ${209+width} ${y-2}L${206+width} ${y+12}Q209 ${y+18} ${213-width} ${y+12}Z`,
          rear ? "#827b70" : "#a8a59a");
        capsule(brush,[213-width,y+2],[205+width,y],2.4,"#dac39b");
        for (const side of [-1,1]) oval(brush,209+side*(width-7),y+8,2.4,2.4,"#796452");
      }
    } else if (outfit === "ranger") {
      const strapSide = mirrored !== rear ? -1 : 1;
      const shoulder = 209+strapSide*28;
      shape(brush,"M179 185Q192 166 214 166Q239 167 248 188L235 200Q213 192 198 206L167 211L171 193Z","#4d5843");
      shape(brush,"M175 191Q189 172 212 170Q234 170 246 186L237 195Q213 187 198 201Z",job.accent);
      capsule(brush,[shoulder,190],[209-strapSide*23,248],9,"#4a3630");
      capsule(brush,[shoulder,189],[209-strapSide*23,247],5,"#a48057");
      if (!rear) rounded(brush,204+strapSide*5,211,10,12,2,"#d9bd84");
      rounded(brush,185,252,50,11,4,job.shade);
    } else if (outfit === "spellcaster") {
      shape(brush,"M180 185L183 156Q196 159 209 164Q221 160 237 155L242 187L231 198H189Z","#4b324a");
      shape(brush,"M184 179L187 159Q210 171 235 158L238 183Q210 191 184 179Z","#a1788a");
      if (rear) {
        capsule(brush,[209,181],[209,244],3,job.accent);
        shape(brush,"M209 204L218 215L209 227L200 215Z","#c09cab");
      } else {
        shape(brush,"M184 182L210 205L234 179L239 187L211 223L179 190Z",job.light);
        shape(brush,"M210 196L220 206L211 219L202 207Z",job.accent);
        shape(brush,"M210 199L216 206L211 215L205 207Z","#bc9ccd");
        capsule(brush,[211,220],[211,242],3.5,job.accent);
      }
    } else if (rear) {
      shape(brush,"M177 191Q204 204 243 186L238 206Q211 215 180 207Z",job.light);
      capsule(brush,[209,206],[209,248],2,"#a58872");
    } else {
      shape(brush,"M188 172L211 194L231 171L241 183L226 204L232 211L211 237L189 209L195 200L177 183Z",job.light);
      shape(brush,"M204 191L211 199L222 189L220 211L210 225L202 213Z","#8d6971");
      for (const y of [218,230,240]) oval(brush,211,y,2.1,2.1,"#aa8159");
    }
    rounded(brush,177,244,63,10,4,"#654a43");
    capsule(brush,[183,246],[233,246],1.8,"#b79165");
    if (!rear) {
      rounded(brush,204,242,13,13,3,"#d1ad78");
      rounded(brush,207,245,7,7,1,"#654a43");
    }
    if (outfit === "supporter" && direction <= 4) {
      // This pouch belongs to one hip. Its front and rear projections are opposite.
      const x = profile ? 192 : rear ? 178 : 217;
      rounded(brush,x,249,28,27,5,"#4e5647");
      rounded(brush,x+2,249,24,12,4,job.accent);
      rounded(brush,x+11,258,6,12,2,job.light);
      rounded(brush,x+8,261,12,5,2,job.light);
    }
    brush.restore();
  }
  
  function blade(brush,type) {
    const lengths = {dagger:51,sword:111,greatsword:147};
    const length = lengths[type];
    const big = type === "greatsword";
    const width = big ? 18 : type === "sword" ? 12 : 10;
    rounded(brush,big ? -40 : -15,-5,big ? 54 : 31,10,4,colors.grip);
    oval(brush,big?-42:-16,0,5,7,colors.gold);
    shape(brush,`M14 ${-width} Q ${length-26} ${-width} ${length} 0 Q ${length-27} ${width} 14 ${width}Z`,colors.metal);
    shape(brush,`M16 -2 L${length} 0 Q${length-27} ${width} 16 ${width}Z`,colors.edge);
    rounded(brush,10,-width-4,9,2*width+8,4,colors.gold);
  }
  
  function drawWeapon(brush, w) {
    brush.save();
    brush.translate(...w.center);
    if (w.basis) brush.transform(...w.basis,0,0);
    brush.rotate(w.angle);
    switch(w.id) {
      case "dagger": case "sword": case "greatsword":
        blade(brush,w.id); break;
      case "bow": {
        shape(brush,"M-24-71C7-54 27-33 7 0C27 33 7 54-24 71L-28 66C2 46 16 28-2 0C16-28 2-46-28-66Z","#a37458");
        capsule(brush,[2,-8],[2,8],10,colors.grip);
        const string = w.released ? -16 : -w.pull;
        capsule(brush,[-25,-67],[string,0],1.8,"#fff1d2");
        capsule(brush,[string,0],[-25,67],1.8,"#fff1d2");
        if (!w.released) {
          capsule(brush,[string,0],[55,0],3,"#926b59");
          shape(brush,"M56-5L68 0L56 5Z",colors.metal);
        }
        break;
      }
      case "rifle":
        shape(brush,"M-34-11L-21-13H59Q70-13 70-5V2H25L18 10H4L-7 2H-23L-29 8H-36Z","#798776");
        rounded(brush,-7,-19,78,13,5,"#c6a98a"); rounded(brush,61,-14,42,7,3,"#8e887a");
        rounded(brush,94,-16,13,12,4,"#ab9383"); rounded(brush,-8,-3,14,18,5,colors.grip);
        rounded(brush,30,-12,22,7,3,"#d9ccaa"); rounded(brush,14,-16,11,3,2,"#b7ddcd"); break;
      case "wand": case "staff":
        rounded(brush,w.id==="staff"?-48:-12,-5,w.id==="staff"?139:75,10,4,colors.grip);
        rounded(brush,w.id==="staff"?69:44,-8,19,16,5,colors.gold);
        shape(brush,w.id==="staff"?"M84 0L98-19L119 0L98 19Z":"M55 0L66-11L80 0L66 11Z",colors.crystal);
        shape(brush,w.id==="staff"?"M84 0L98-19L101-2L119 0L98 4Z":"M55 0L66-11L68-1L80 0L66 3Z","#e0cce7");
        break;
      case "orb":
        oval(brush,0,-16,16,16,colors.crystal);
        oval(brush,-5,-22,6,4,"#f6dbf1");
        shape(brush,"M-15-12Q0-19 15-22Q17-17 16-13Q-2-7-14-9Z","#d1b6dd"); break;
      case "cross":
        rounded(brush,-47,-7,149,14,6,colors.grip);
        rounded(brush,38,-36,19,72,7,colors.gold);
        rounded(brush,27,-10,68,20,7,colors.gold);
        rounded(brush,41,-31,5,62,2.5,colors.edge);
        rounded(brush,31,-6,58,5,2.5,colors.edge);
        shape(brush,"M47-10L56 0L47 10L39 0Z",colors.green); break;
    }
    brush.restore();
  }
  
  function drawHands(brush, pose, held, far, near) {
    const farHolding = Boolean(held?.far);
    const nearHolding = Boolean(held) && !(held.id === "bow" && held.released);
    if (farHolding) palm(brush,far.hand,far.angle,true,false);
    palm(brush,near.hand,near.angle,nearHolding,false);
    if (held) {
      drawWeapon(brush,held);
      if (farHolding) palm(brush,far.hand,held.handAngle,true,true);
      if (nearHolding) palm(brush,near.hand,held.handAngle,true,true);
    } else if (pose === "unarmed") {
      palm(brush,near.hand,near.angle,true,true);
    }
  }

  function draw(brush, head, outfit, pose, weapon, t, direction, view, female, p = characterPose(pose,t,weapon,view)) {
    const starter = outfit === "explorer";
    const j = starter && female ? editorialFemaleWardrobe.explorer : jobs[outfit];
    const rear = view > 2;
    const profile = view === 2;
    if (p.seated) {
      shape(brush,"M151 367L147 334Q154 313 184 307Q206 304 220 323L229 365Q191 381 151 367Z","#b48685");
      shape(brush,"M147 334Q154 313 184 307Q206 304 220 323L216 341Q182 354 147 334Z","#deb5a4");
    }
    if (female && !head.image) paintFemaleHead(brush,p,head.back);
    leg(brush,[p.hip[0]+(profile ? 4 : -14),p.hip[1]],p.knees[0],p.toe[0],j,true,view,outfit);
    leg(brush,[p.hip[0]+(profile ? -4 : 12),p.hip[1]],p.knees[1],p.toe[1],j,false,view,outfit);
    if (outfit === "spellcaster" || outfit === "supporter") coatPanels(brush,p,j,outfit,view);
    const far = arm(brush,p.shoulders[0],p.far,j,true,outfit,p.elbows?.[0]);
    if (!p.held?.far) palm(brush,far.hand,far.angle,pose === "unarmed",pose === "unarmed");
    if (rear) drawHands(brush,pose,p.held,far,arm(brush,p.shoulders[1],p.near,j,false,outfit,p.elbows?.[1]));
    if (!starter) classCostume(brush,p,j,outfit,direction,view,female);
    if (starter) {
      if (female) femaleCostume(brush,p,outfit,view);
      else starterCostume(brush,p,view);
    }
    if (head.image) {
      brush.save();
      brush.translate(209+p.dx,172+p.dy);
      brush.rotate(p.leaning);
      explorerHeads.paint(brush,head,.91);
      brush.restore();
    } else if (female) {
      paintFemaleHead(brush,p,head.front);
    } else {
      brush.save();
      brush.translate(209+p.dx,166+p.dy);
      brush.rotate(p.leaning);
      brush.drawImage(head,-77,-123,154,130);
      brush.restore();
    }
    if (!rear) drawHands(brush,pose,p.held,far,arm(brush,p.shoulders[1],p.near,j,false,outfit,p.elbows?.[1]));
  }

  const folder = "sprites/editorial-avatar/";
  const layerNames = ["body", ...["back","front","eye","face"].flatMap(part =>
    Array.from({ length: 5 }, (_, i) => part + "-" + i))];
  function loadLayers(path) {
    return Object.fromEntries(layerNames.map(name => {
      const image = new Image();
      image.src = path + name + ".png";
      return [name,image];
    }));
  }
  const packed = globalThis.reoStudioHeadLayers;
  const layers = packed ? Object.fromEntries(Object.entries(packed).map(([name,src]) => {
    const image = new Image(); image.src = src; return [name,image];
  })) : loadLayers(folder);
  const femaleLayers = packed ? {} : loadLayers(folder + "female/");
  const ready = Promise.all([...Object.values(layers), ...Object.values(femaleLayers)].map(image => {
    if (typeof image.decode === "function") return image.decode().catch(() => {});
    if (image.complete) return;
    return new Promise(resolve => {
      image.addEventListener("load",resolve,{ once:true });
      image.addEventListener("error",resolve,{ once:true });
    });
  }));
  const heads = new Map();
  const styles = ["editorialSweep", "editorialCrop", "editorialCurls", "editorialPart", "editorialBun"];
  const faces = ["faceWarm", "faceBold", "faceFreckles", "faceGentle", "faceCalm"];
  const eyes = { defaultLook: "#805137", amber: "#c69047", moss: "#889b72", blue: "#7c9fb2", plum: "#a4799a" };
  const femaleStyles = ["femaleWaveLayered", "femaleRoundedBob", "femaleHighPony", "femaleDoubleBun", "femaleSideBraid"];
  const femaleFaces = ["faceWarm", "faceFreckles", "faceBold", "faceGentle", "faceCalm"];
  const femaleEyes = { defaultLook:"#875840", amber:"#c48d4c", moss:"#85a384", blue:"#7fa4b9", plum:"#ab80a7" };
  const equipment = ["unarmed", ...Object.keys(weapons)];
  const directions = [1,.91,1,.84,1,.84,1,.91];

  function usesRig(look) {
    return look?.rig === "editorial" && (look.body === "male" || look.body === "female");
  }

  function creatorOptions(body) {
    return body === "female" ? { styles:femaleStyles, faces:femaleFaces, eyes:femaleEyes } : { styles, faces, eyes };
  }

  function choice(value) {
    return Number.isInteger(value) && value >= 0 && value < 5 ? value : 0;
  }

  function recolorHair(brush, color) {
    if (!color) return;
    brush.save();
    brush.globalCompositeOperation = "source-atop";
    brush.globalAlpha = color === hairPalette.silver ? .78 : .64;
    brush.fillStyle = color;
    const { width,height } = brush.canvas;
    brush.setTransform(1,0,0,1,0,0);
    brush.fillRect(0,0,width,height);
    brush.restore();
  }

  function tintedHair(image, color) {
    if (!color) return image;
    const canvas = document.createElement("canvas");
    canvas.width = image.naturalWidth;
    canvas.height = image.naturalHeight;
    const brush = canvas.getContext("2d");
    brush.drawImage(image,0,0);
    recolorHair(brush,color);
    return canvas;
  }

  function headArt(look, view) {
    const style = choice(look.style);
    const face = choice(look.face);
    const eye = Math.max(0, Object.keys(eyes).indexOf(look.eye));
    const hair = look.hair ? hairPalette[look.hair] || "" : "";
    const key = [style,face,eye,view,hair].join("/");
    if (heads.has(key)) return heads.get(key);
    const back = layers["back-" + style];
    const front = layers["front-" + style];
    const features = layers["face-" + face];
    const iris = layers["eye-" + eye];
    const body = layers.body;
    if (![back,front,features,iris,body].every(image => image.complete && image.naturalWidth)) return null;
    const head = document.createElement("canvas");
    head.width = 208;
    head.height = 175;
    const brush = head.getContext("2d");
    brush.translate(-40,0);
    const headLayer = image => brush.drawImage(image,40,0,208,170,40,0,208,170);
    const hairLayer = image => headLayer(tintedHair(image,hair));
    if (view <= 1) {
      hairLayer(back);
      headLayer(body);
      if (view === 1) brush.translate(10,0);
      headLayer(features);
      headLayer(iris);
      if (view === 1) brush.translate(-10,0);
      hairLayer(front);
    } else if (view === 2) {
      hairLayer(back);
      const skin = brush.createLinearGradient(78,93,224,128);
      skin.addColorStop(0,"#e5a17c");
      skin.addColorStop(.78,"#f7c398");
      skin.addColorStop(1,"#efaa83");
      rounded(brush,127,139,39,35,11,"#e3a07c");
      shape(brush,"M68 90Q67 49 109 37Q150 22 185 45Q205 60 208 89L210 101Q218 111 226 118Q229 124 222 128L213 131Q213 146 203 152Q195 167 171 169Q142 174 111 159Q85 146 74 124Z",skin);
      brush.drawImage(features,162,82,41,57,178,81,30,55);
      brush.drawImage(iris,166,100,30,37,181,99,22,36);
      capsule(brush,[200,145],[210,143],2.4,"#a45d47");
      brush.save();
      brush.translate(1,0);
      brush.scale(.95,1);
      hairLayer(front);
      brush.restore();
      oval(brush,119,121,15,17,"#e09c76");
      oval(brush,121,122,7,9,"#cb8063");
    } else {
      hairLayer(back);
      rounded(brush,129,139,30,33,10,"#e7a582");
      if (view === 3) oval(brush,198,122,12,15,"#e8a37a");
      else {
        oval(brush,80,116,9,15,"#e9a47d");
        oval(brush,208,116,9,15,"#e9a47d");
      }
      shape(brush,"M80 92Q76 61 104 35Q148 7 185 39Q211 59 209 104Q208 141 184 149Q161 158 147 145Q127 159 107 147Q79 134 80 92Z",hair || "#57392e");
      shape(brush,"M85 97Q95 68 120 47Q148 31 167 36Q145 61 123 78Q93 100 93 121Q86 113 85 97Z",hair ? "#e0c5a953" : "#805841");
      shape(brush,"M181 48Q203 68 202 93Q200 117 190 129Q193 105 183 83Q172 63 181 48Z",hair ? "#2c203733" : "#6c4838");
    }
    if (heads.size >= 64) heads.delete(heads.keys().next().value);
    heads.set(key,head);
    return head;
  }

  function drawAvatar(brush, look, x, y, scale, direction, pose = "idle", phase = 0) {
    const view = direction > 4 ? 8-direction : direction;
    const female = look.body === "female";
    const variant = typeof explorerHeads === "undefined" ? undefined : explorerHeads.chosen(look);
    const head = variant?.image.naturalWidth ? variant : female ? femaleHead(look,view) : headArt(look,view);
    if (!head) return false;
    const weapon = weapons[look.weapon] ? look.weapon : null;
    const outfit = Object.hasOwn(jobs,look.job) ? look.job : "explorer";
    brush.save();
    brush.translate(x,y);
    brush.scale(scale*directions[direction]*(direction > 4 ? -1 : 1),scale);
    brush.translate(-209,-387);
    draw(brush,head,outfit,pose,weapon,phase,direction,view,female);
    brush.restore();
    return true;
  }

  function drawStudioMale(brush, direction, offsets) {
    const view = Math.min(direction,8-direction);
    const head = headArt({},view);
    if (!head) return null;
    const motion = characterPose("idle",0,null,view);
    const handles = {};
    motion.elbows = [];
    function move(key, point) {
      const [x,y] = offsets[key] || [0,0];
      return handles[key] = [point[0]+x,point[1]+y];
    }
    for (let i=0; i<2; i++) {
      const hand = i ? "near" : "far";
      motion[hand] = move(hand,motion[hand]);
      motion.elbows[i] = move(hand+"Elbow",solveElbow(motion.shoulders[i],motion[hand],i ? -1 : 1));
      motion.knees[i] = move("knee"+i,motion.knees[i]);
      motion.toe[i] = move("ankle"+i,motion.toe[i]);
    }
    draw(brush,head,"explorer","idle",null,0,direction,view,false,motion);
    return handles;
  }

  function drawPreview(canvas, look, portrait, direction) {
    const brush = canvas.getContext("2d");
    const view = direction > 4 ? 8-direction : direction;
    if (portrait) {
      const variant = typeof explorerHeads === "undefined" ? undefined : explorerHeads.chosen(look);
      if (variant?.image.naturalWidth) {
        brush.save();
        brush.translate(canvas.width/2,canvas.height*.79);
        if (direction > 4) brush.scale(-1,1);
        explorerHeads.paint(brush,variant,Math.min(canvas.width,canvas.height)*.80/variant.width);
        brush.restore();
        return true;
      }
      const female = look.body === "female";
      const head = female ? femaleHead(look,view) : headArt(look,view);
      if (!head) return false;
      if (female) {
        for (const layer of [head.back,head.front]) brush.drawImage(layer,50,0,188,188,0,0,canvas.width,canvas.height);
      } else {
        brush.drawImage(head,0,0,canvas.width,canvas.height);
      }
      return true;
    }
    return drawAvatar(brush,look,canvas.width*.46,canvas.height*.95,canvas.height/394,direction);
  }

  function strikeProgress(strike, elapsed) {
    const { impact, length } = strike.motion;
    return Math.max(0, Math.min(1, elapsed < impact ? elapsed/impact*.5 :
      .5 + (elapsed-impact)/(length-impact)*.5));
  }

  function projectileOrigin(weapon, direction, x, y, scale) {
    const tips = { bow:[64,0], rifle:[107,-10], wand:[79,0], staff:[118,0], orb:[0,-16] };
    if (!tips[weapon]) return null;
    const view = direction > 4 ? 8-direction : direction;
    const grip = characterPose("armed",.5,weapon,view).held;
    const tip = weaponPoint(grip,transformPoint([0,0],grip.angle,tips[weapon]));
    const flip = direction > 4 ? -1 : 1;
    return [x + (tip[0]-209)*scale*directions[direction]*flip, y + (tip[1]-387)*scale];
  }

  function femaleCostume(brush, motion, key, view) {
    const job = editorialFemaleWardrobe[key];
    brush.save();
    brush.translate(motion.dx,motion.dy);
    const material = brush.createLinearGradient(170,195,247,215);
    material.addColorStop(0,job.base);
    material.addColorStop(.64,job.light);
    material.addColorStop(1,job.base);
    if (view === 2) {
      shape(brush,"M194 171Q207 161 220 170Q229 176 233 188Q246 201 248 211Q250 224 232 230L225 241Q236 249 234 260Q229 271 217 273L185 265Q173 261 177 251Q188 233 182 222Q173 204 183 185Z",material);
      shape(brush,"M195 167Q211 161 223 170L227 178Q213 184 192 177Z",job.light);
      brush.save();
      for (const d of editorialFemaleDesigns[key].side) drawMark(brush,d);
      brush.restore();
      shape(brush,"M179 244Q205 253 232 242L235 252Q211 265 179 256Z",job.shade);
      rounded(brush,226,241,10,13,4,job.light);
    } else {
      shape(brush,"M193 169Q207 164 225 168Q244 176 246 190Q247 208 237 226L232 241Q242 254 236 265Q219 276 208 269Q195 273 179 265Q173 260 178 246L184 232Q175 213 173 195Q171 175 193 169Z",material);
      shape(brush,"M191 166Q208 173 230 166L234 175Q211 188 188 176Z",job.light);
      if (view > 2) {
        rounded(brush,184,179,50,59,14,job.shade);
        rounded(brush,189,183,39,25,10,job.accent);
        rounded(brush,204,205,12,11,4,job.light);
      } else {
        for (const d of editorialFemaleDesigns[key].front) drawMark(brush,d);
      }
      shape(brush,"M179 246Q210 251 237 245L239 254Q210 263 178 255Z",job.shade);
      rounded(brush,203,243,15,14,5,job.light);
    }
    brush.restore();
  }

  function drawMark(brush, mark) {
    if (mark.d) shape(brush,mark.d,mark.fill);
    else oval(brush,mark.cx,mark.cy,mark.rx,mark.ry,mark.fill);
  }

  const femaleSideHair = [
    [
      "M113 40Q62 40 62 92Q61 119 49 144Q35 164 49 181Q63 195 83 180Q95 192 111 185Q129 176 117 156Q109 130 136 81Z",
      "M72 111Q57 87 79 55Q102 17 148 23Q191 24 208 63Q212 72 211 91Q196 86 188 67Q176 86 151 92Q133 96 130 111Q123 128 106 139Q93 131 86 116Z",
      "M68 101Q69 68 109 42Q139 25 172 37Q151 55 128 65Q89 77 82 108ZM56 143Q68 121 66 98Q81 130 66 161Q60 171 51 169Q50 156 56 143Z",
    ],
    [
      "M118 42Q74 46 65 80Q60 105 66 131Q68 159 56 170Q79 186 108 167Q121 155 116 142L142 70Z",
      "M69 111Q56 80 79 52Q104 21 147 23Q188 22 204 48Q217 66 208 87Q198 83 191 72Q181 85 153 89Q127 94 127 117Q128 141 107 159Q91 165 78 151Z",
      "M72 86Q84 48 118 38Q146 30 166 38Q147 53 121 61Q94 70 79 103Z",
    ],
    [
      "M129 37Q104 24 83 47Q64 36 45 46Q27 50 29 69Q31 80 24 98Q15 125 43 149Q48 120 66 102Q81 88 85 74L110 96Z",
      "M73 104Q64 80 87 50Q111 21 149 23Q186 25 205 55Q213 68 208 88Q195 84 188 68Q170 86 154 88Q137 94 130 111Q121 133 106 134Q89 128 82 111Z",
      "M80 89Q85 57 116 41Q145 26 173 39Q152 54 132 60Q105 72 86 100ZM40 71Q46 56 60 58Q71 63 60 78Q44 100 43 116Q27 100 40 71Z",
    ],
    [
      "M122 44Q121 19 104 16Q89 9 79 23Q65 24 65 40Q65 56 90 58L106 107Z",
      "M75 106Q65 84 80 62Q66 54 68 36Q68 20 86 16Q109 12 117 34Q148 21 177 31Q201 41 209 62Q214 74 208 87Q195 81 189 70Q169 89 144 90Q129 93 129 111Q116 132 104 131Q84 126 75 106Z",
      "M77 44Q71 28 90 24Q102 22 109 36Q95 37 77 44ZM91 79Q109 49 136 40Q154 35 172 41Q144 61 116 72Q102 77 92 94Z",
    ],
    [
      "M113 40Q74 40 65 73Q54 107 63 136Q55 152 66 164Q59 181 73 191Q69 209 86 219Q103 203 96 191Q109 181 103 164Q113 153 107 141Q118 131 113 113L137 70Z",
      "M72 105Q61 78 81 53Q103 22 147 23Q183 24 205 54Q214 69 207 86Q195 81 189 69Q174 87 154 88Q135 96 126 114Q116 133 101 137Q84 129 72 105Z",
      "M78 83Q90 46 121 37Q147 30 169 39Q153 52 131 61Q101 72 85 100ZM71 140Q84 142 98 148Q97 155 91 159L69 150ZM71 170Q85 172 97 179L91 187L70 180ZM77 195L94 200L88 209L77 205Z",
    ],
  ];

  function drawFemaleProfileHair(behind, ahead, style, hair) {
    const [back,fringe,highlight] = femaleSideHair[style];
    shape(behind,back,"#53352e");
    shape(ahead,fringe,"#614137");
    for (const brush of [behind,ahead]) {
      brush.save();
      brush.globalCompositeOperation = "source-atop";
      shape(brush,highlight,"#a4755b99");
      brush.restore();
      recolorHair(brush,hair);
    }
    if (style === 2) capsule(behind,[72,61],[82,71],6,"#edb380");
    if (style === 4) capsule(behind,[74,189],[94,194],6,"#edb380");
  }

  function femaleHead(look, view) {
    const style = choice(look.style);
    const face = choice(look.face);
    const eye = Math.max(0,Object.keys(eyes).indexOf(look.eye));
    const hair = hairPalette[look.hair] || "";
    const key = ["female",style,face,eye,view,hair].join("/");
    if (heads.has(key)) return heads.get(key);
    const back = femaleLayers["back-"+style];
    const front = femaleLayers["front-"+style];
    const features = femaleLayers["face-"+face];
    const iris = femaleLayers["eye-"+eye];
    const body = femaleLayers.body;
    if (![back,front,features,iris,body].every(image => image.complete && image.naturalWidth)) return null;
    function surface() {
      const canvas = document.createElement("canvas");
      canvas.width = 288;
      canvas.height = 224;
      const brush = canvas.getContext("2d");
      return { canvas, brush };
    }
    const behind = surface();
    const ahead = surface();
    const brush = ahead.brush;
    if (view !== 2) behind.brush.drawImage(tintedHair(back,hair),0,0);
    const headLayer = (image,height) => brush.drawImage(image,0,0,288,height,0,0,288,height);
    if (view <= 1) {
      headLayer(body,174);
      if (view === 1) brush.translate(9,0);
      headLayer(features,172);
      headLayer(iris,172);
      if (view === 1) brush.translate(-9,0);
      headLayer(tintedHair(front,hair),224);
    } else if (view === 2) {
      const skin = brush.createLinearGradient(72,87,227,125);
      skin.addColorStop(0,"#e1a17e");
      skin.addColorStop(.78,"#f8c8a3");
      skin.addColorStop(1,"#eeb08b");
      rounded(brush,130,138,37,39,11,"#e5a282");
      shape(brush,"M70 89Q66 49 107 35Q151 20 186 44Q207 60 208 89L210 101Q218 111 226 118Q229 124 222 128L214 132Q213 145 202 152Q195 168 171 170Q144 174 112 159Q84 146 74 124Z",skin);
      brush.drawImage(features,162,82,41,57,178,81,30,55);
      brush.drawImage(iris,166,100,30,37,181,99,22,36);
      capsule(brush,[200,145],[210,143],2.4,"#a45d47");
      const fringe = surface();
      drawFemaleProfileHair(behind.brush,fringe.brush,style,hair);
      brush.drawImage(fringe.canvas,0,0);
      oval(brush,119,122,14,16,"#e4a17d");
      oval(brush,121,123,6,8,"#cf8b6b");
    } else {
      rounded(brush,130,138,37,39,11,"#e5a282");
      if (view === 3) oval(brush,206,118,11,15,"#eaa988");
      else {
        oval(brush,79,117,10,15,"#eaa988");
        oval(brush,210,117,10,15,"#eaa988");
      }
      shape(brush,"M77 90Q73 63 105 33Q146 8 184 33Q214 52 216 94Q213 117 206 133Q197 151 175 148Q156 155 144 145Q125 155 107 147Q77 133 77 90Z",hair || "#5b3d33");
      shape(brush,"M86 93Q100 65 122 49Q147 31 165 37Q144 55 132 70Q103 92 95 116Q86 109 86 93Z",hair ? "#e0c5a953" : "#885d48");
      shape(brush,"M179 42Q211 70 208 99Q207 119 193 135Q198 106 182 80Q171 61 179 42Z",hair ? "#2c203733" : "#724d3e");
    }
    const head = { back:behind.canvas, front:ahead.canvas };
    if (heads.size >= 72) heads.delete(heads.keys().next().value);
    heads.set(key,head);
    return head;
  }

  function paintFemaleHead(brush, p, layer) {
    brush.save();
    brush.translate(209+p.dx,166+p.dy);
    brush.rotate(p.leaning);
    brush.drawImage(layer,-107,-123,214,166);
    brush.restore();
  }

  const icons = new Map();
  function weaponIcon(id) {
    if (!weapons[id]) return "";
    if (icons.has(id)) return icons.get(id);
    const canvas = document.createElement("canvas");
    canvas.width = canvas.height = 180;
    const brush = canvas.getContext("2d");
    const center = id === "orb" || id === "bow" ? [87,91] : [50,112];
    drawWeapon(brush,{ id, center, angle: id === "bow" || id === "orb" ? 0 : -.55, pull: 16, released: id === "bow" });
    const url = canvas.toDataURL("image/png");
    icons.set(id,url);
    return url;
  }

  return { ready, drawStudioMale, creatorOptions, equipment, usesRig, choice, drawAvatar, drawPreview, strikeProgress, projectileOrigin, weaponIcon };
})();
