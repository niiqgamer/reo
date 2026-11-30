"use strict";

function femaleCostume(brush, motion, key, view) {
  const job = wardrobe[key];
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
    for (const d of wardrobeArt[key].side) drawMark(brush,d);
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
      for (const d of wardrobeArt[key].front) drawMark(brush,d);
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

function femaleHead(look, view) {
  const style = choice(look.style);
  const face = choice(look.face);
  const eye = Math.max(0,Object.keys(eyes).indexOf(look.eye));
  const key = [style,face,eye,view].join("/");
  if (heads.has(key)) return heads.get(key);
  const back = layers["back-"+style];
  const front = layers["front-"+style];
  const features = layers["face-"+face];
  const iris = layers["eye-"+eye];
  const body = layers.body;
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
  behind.brush.drawImage(back,0,0);
  const headLayer = (image,height) => brush.drawImage(image,0,0,288,height,0,0,288,height);
  if (view <= 1) {
    headLayer(body,174);
    if (view === 1) brush.translate(9,0);
    headLayer(features,172);
    headLayer(iris,172);
    if (view === 1) brush.translate(-9,0);
    headLayer(front,224);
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
    brush.save();
    brush.scale(.96,1);
    headLayer(front,224);
    brush.restore();
    oval(brush,119,122,14,16,"#e4a17d");
    oval(brush,121,123,6,8,"#cf8b6b");
  } else {
    rounded(brush,130,138,37,39,11,"#e5a282");
    if (view === 3) oval(brush,206,118,11,15,"#eaa988");
    else {
      oval(brush,79,117,10,15,"#eaa988");
      oval(brush,210,117,10,15,"#eaa988");
    }
    shape(brush,"M77 90Q73 63 105 33Q146 8 184 33Q214 52 216 94Q213 117 206 133Q197 151 175 148Q156 155 144 145Q125 155 107 147Q77 133 77 90Z","#5b3d33");
    shape(brush,"M86 93Q100 65 122 49Q147 31 165 37Q144 55 132 70Q103 92 95 116Q86 109 86 93Z","#885d48");
    shape(brush,"M179 42Q211 70 208 99Q207 119 193 135Q198 106 182 80Q171 61 179 42Z","#724d3e");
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
