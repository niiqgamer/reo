"use strict";

// All drawings use the same 288 × 416 frame and foot anchor (144, 400).
const femaleHair = [
  { name: "ลอนประบ่า", back: hairBack, front: hairFront },
  {
    name: "บ๊อบงุ้ม",
    back: '<path fill="url(#hair)" d="M62 103C52 56 83 24 132 18c41-6 81 12 92 50 5 14 4 28 4 41 0 26 12 36 8 52-5 14-24 20-40 13-13 7-27 6-36-1h-37c-9 9-25 7-37 0-16 5-34-5-34-20 0-15 9-28 10-50z"/><path fill="#775343" d="M73 109c4 15-8 32-6 47 2 7 7 8 14 8-9-17 6-39 1-58zm140-1c-6 17 8 37 3 54-3 6-9 9-15 8 10-17-4-41 3-58z"/>',
    front: '<path fill="url(#hair)" d="M70 135c-12-18-17-36-13-62 4-25 24-50 51-59 18-6 35-4 47 2 13-4 31 1 43 10 22 16 34 41 31 69-2 16-6 28-13 34-2 3-5 4-7 5l1-33c0-16-16-34-29-40-7 20-34 17-52 23-13 6-18 11-35 8-8 7-14 23-18 43z"/><path fill="url(#lock)" d="M68 80c7-27 24-45 53-55 12-4 26-4 39 0-9 15-22 26-39 29-25 4-39 13-53 26zm99-54c24-1 45 22 51 45-14-11-24-15-34-24-7-6-11-14-17-21z"/><path fill="#a2765e" opacity=".38" d="M76 61c10-18 27-29 47-31-9 6-16 7-26 14-7 5-14 10-21 17z"/>',
  },
  {
    name: "หางม้าสูง",
    back: '<path fill="url(#hair)" d="M65 95C52 52 88 21 126 18c32-7 79 4 94 38 13-10 28-7 43 5 20 18 14 49 2 69-13 22-24 37-23 60-23-1-33-19-31-42 1-20 5-42-3-51L68 131Z"/><path fill="url(#lock)" d="M222 71c24-11 45 17 31 40-8 13-22 25-24 48-9-15-5-37 0-52 6-17-2-27-7-36z"/><path fill="#e0a57a" d="M213 57q13-7 22 11l-5 15q-10-10-20-13z"/>',
    front: '<path fill="url(#hair)" d="M67 113c-13-17-15-34-9-51 10-28 35-44 65-50 29-6 57 0 78 15 25 17 33 43 28 66-2 13-6 23-13 29l-7-27c-6-14-20-23-35-29-14-5-25-18-32-30-9 17-20 26-34 33-14 9-22 18-27 38l-5 14z"/><path fill="url(#lock)" d="M65 70c8-24 33-43 67-46-7 16-19 28-38 36-13 5-23 14-29 23zm87-49c32-4 59 18 67 51-16-15-33-17-50-31z"/>',
  },
  {
    name: "มวยคู่",
    back: '<path fill="url(#hair)" d="M65 103C52 62 78 25 123 16c44-9 84 5 100 46 5 12 6 29 4 43l-17 30H79Z"/><path fill="url(#hair)" d="M76 65C48 66 42 51 44 38c1-15 14-29 36-25 16 3 23 15 19 26-3 14-11 23-23 26zm140 0c28 1 34-14 32-27-1-15-14-29-36-25-16 3-23 15-19 26 3 14 11 23 23 26z"/><path fill="url(#lock)" d="M52 37c4-12 17-19 31-15l6 7c-17 1-24 15-37 8zm188 0c-4-12-17-19-31-15l-6 7c17 1 24 15 37 8z"/>',
    front: '<path fill="url(#hair)" d="M68 117C55 104 54 81 56 66c6-27 21-41 48-52 18-8 32-8 43-1 12-7 27-6 42 2 32 13 44 37 43 63-1 18-6 28-15 39l-7-18c-9-16-26-20-36-33-13-13-17-24-26-34-7 14-19 28-30 34-12 8-28 16-36 32l-5 18z"/><path fill="url(#lock)" d="M64 73c4-24 29-47 69-48-8 15-22 23-39 30-14 6-22 12-30 22zm96-48c35-3 57 23 63 47-14-15-31-12-46-29z"/><ellipse cx="71" cy="51" rx="7" ry="4" fill="#e6b476"/><ellipse cx="216" cy="51" rx="7" ry="4" fill="#e6b476"/>',
  },
  {
    name: "เปียเฉียง",
    back: '<path fill="url(#hair)" d="M64 96C58 49 87 23 129 15c45-7 80 11 94 45 10 21 4 44 5 63 4 16 9 24 7 36-6 13-26 17-45 8l-40-4c-18 8-41 7-54-4-16 1-25-8-28-22Z"/>',
    front: '<path fill="url(#hair)" d="M65 112c-10-20-18-40-3-66 12-24 38-34 63-34 14-1 22 2 34 6 18-7 33 0 43 8 25 22 32 50 24 75l-12 21-6-29c-5-16-20-27-34-42-28 27-55 23-75 36-9 7-15 18-18 31z"/><path fill="url(#lock)" d="M67 73c4-23 23-43 54-46 13-3 23 0 29 1-15 20-37 21-57 30-12 6-17 12-26 15z"/><path fill="url(#hair)" d="M221 104c13 5 15 19 11 31 10 8 7 23 1 30 4 10 0 23-9 28 3 10-4 19-15 23-11-6-12-15-11-22-8-9-5-20 1-28-3-8 3-19 8-25-3-13 4-28 14-37z"/><path fill="url(#lock)" d="M220 123c8 7 5 17 1 24l-10-7zm2 28c7 6 4 15-2 22l-12-7zm-3 25c5 7 2 12-4 19l-10-6z"/><path fill="#e8b477" d="M203 193l18 5-2 7-19-5z"/>',
  },
];

const femaleEyes = [
  { name:"น้ำตาลโกโก้", shadow:"#50352a", light:"#875840" },
  { name:"อำพัน", shadow:"#765025", light:"#c48d4c" },
  { name:"เขียวเสจ", shadow:"#425649", light:"#85a384" },
  { name:"ฟ้าอมเทา", shadow:"#415972", light:"#7fa4b9" },
  { name:"ม่วงดอกไอริส", shadow:"#5f435f", light:"#ab80a7" },
];

const femaleFaces = [
  { name:"ยิ้มอุ่น", brow:"M91 97q12-13 28-6q4 5-3 4q-11-3-22 4q-4 2-3-2zm106 0q-12-13-28-6q-4 5 3 4q11-3 22 4q4 2 3-2z", mouth:"M131 146c3-3 6 2 13 2s10-5 13-2c-4 8-22 8-26 0z" },
  { name:"กระฝ้า", brow:"M91 94q14-10 25-5q3 4-1 5q-9-3-21 3q-5 2-3-3zm107 0q-14-10-25-5q-3 4 1 5q9-3 21 3q5 2 3-3z", mouth:"M131 145q13 5 26 0q-1 12-13 12q-11 0-13-12z", detail:'<path fill="#fff0d5" d="M134 146q10 3 20 0q-10 8-20 0z"/><g fill="#ae6951"><circle cx="98" cy="133" r="1.8"/><circle cx="105" cy="136" r="1.5"/><circle cx="114" cy="133" r="1.3"/><circle cx="190" cy="133" r="1.8"/><circle cx="183" cy="136" r="1.5"/><circle cx="174" cy="133" r="1.3"/></g>' },
  { name:"มั่นใจ", brow:"M88 95q11-9 29 1q3 4-2 4q-12-5-25-2q-4 2-2-3zm79 1q13-11 29-5q4 4-1 5q-12-2-25 4q-4 1-3-4z", mouth:"M132 148q13 3 25-6q4 0 2 4q-11 12-27 2z" },
  { name:"ยิ้มบาง", brow:"M91 99q9-12 23-9q3 5-1 5q-10-1-19 6q-4 2-3-2zm106 0q-9-12-23-9q-3 5 1 5q10-1 19 6q4 2 3-2z", mouth:"M135 150q6 1 9 0q5-2 8 0q-6 7-17 0z", detail:'<circle cx="193" cy="141" r="1.7" fill="#a76e55"/>' },
  { name:"สงบนิ่ง", brow:"M89 96q12-8 26-4q4 4-1 5q-11-3-23 2q-4 0-2-3zm109 0q-12-8-26-4q-4 4 1 5q11-3 23 2q4 0 2-3z", mouth:"M135 151q8-7 18 0q0 3-3 2q-7-3-13 0q-3 1-2-2z" },
];

function femaleFace(look) {
  return `<ellipse cx="97" cy="134" rx="23" ry="14" fill="url(#blush)"/><ellipse cx="192" cy="134" rx="23" ry="14" fill="url(#blush)"/>
  <path fill="#634333" d="${look.brow}"/>
  <path fill="#fff2dd" d="M89 119c0-12 7-19 18-19 10 0 19 7 20 18-2 11-9 17-19 17-11 0-18-5-19-16zm110 0c0-12-7-19-18-19-10 0-19 7-20 18 2 11 9 17 19 17 11 0 18-5 19-16z"/>
  <path fill="#52352d" d="M87 115q4-15 20-16q13-1 20 13q-10-11-21-8q-12 2-16 13zM88 110q-4-1-7-4q0 6 7 8zM201 115q-4-15-20-16q-13-1-20 13q10-11 21-8q12 2 16 13zm-1-5q4-1 7-4q0 6-7 8z"/>
  <path fill="#da916b" d="M138 133q0-6 6-6q6 0 6 6q-5 6-12 0z"/><ellipse cx="144" cy="130" rx="2.5" ry="1.2" fill="#ffd6ac"/>
  <path fill="#aa5a48" d="${look.mouth}"/>${look.detail ?? ""}`;
}

function femaleIris(palette) {
  return `<defs><linearGradient id="femaleIris" x2="12%" y2="100%"><stop stop-color="${palette.shadow}"/><stop offset="1" stop-color="${palette.light}"/></linearGradient></defs>
  <ellipse cx="111" cy="119" rx="11" ry="15" fill="url(#femaleIris)"/><ellipse cx="178" cy="119" rx="11" ry="15" fill="url(#femaleIris)"/>
  <ellipse cx="112" cy="119" rx="5" ry="9" fill="${palette.shadow}"/><ellipse cx="179" cy="119" rx="5" ry="9" fill="${palette.shadow}"/>
  <circle cx="114" cy="110" r="3.1" fill="#fff9ec"/><circle cx="181" cy="110" r="3.1" fill="#fff9ec"/>
  <circle cx="108" cy="126" r="1.5" fill="#f6dcc1"/><circle cx="175" cy="126" r="1.5" fill="#f6dcc1"/>`;
}

const femaleWardrobe = {
  explorer: {
    name:"นักสำรวจ", base:"#e8c598", light:"#fae5bf", shade:"#a77557", accent:"#d99564", boot:"#858a71",
    front:'<path fill="#d99564" d="M194 177Q210 187 225 176L239 183Q238 205 227 219L185 216Q175 201 181 187Z"/><path fill="#fae5bf" d="M205 182h6v65h-6z"/><path fill="#bd7456" d="M181 197Q197 200 205 217L186 215Zm57 0q-17 3-27 20l19-2z"/>',
    side:'<path fill="#d99564" d="M213 176Q238 185 245 203Q251 216 232 226L216 199Z"/><path fill="#fae5bf" d="M237 196q13 13 7 23l-5 3q5-13-2-26z"/>',
  },
  fighter: {
    name:"Fighter", base:"#bd8b79", light:"#f5d1ad", shade:"#86574b", accent:"#a4aba6", boot:"#787571",
    front:'<path fill="#a4aba6" d="M182 180Q195 188 207 179Q220 187 236 177L241 194L232 221Q208 245 186 221L176 194Z"/><path fill="#e8dfcb" d="M183 184Q204 192 208 184q10 9 28 0l-3 10q-23-4-47 5z"/><path fill="#7a8984" d="M190 219Q209 229 230 214L223 230Q209 238 196 230Z"/><path fill="#d5a476" d="M209 199l6 7-6 8-6-8z"/>',
    side:'<path fill="#a4aba6" d="M208 180Q231 180 246 201L250 209Q249 220 233 228L223 219Z"/><path fill="#e8dfcb" d="M222 183q20 7 25 19l-8-3q-5-7-17-12z"/><ellipse cx="197" cy="188" rx="17" ry="12" fill="#b9beb6"/>',
  },
  ranger: {
    name:"Ranger", base:"#9da486", light:"#d9d8ad", shade:"#687d66", accent:"#dcab74", boot:"#797d65",
    front:'<path fill="#687d66" d="M188 173Q200 164 210 169L237 175L252 203Q233 218 217 203l-14-10Q186 198 169 192L179 178Z"/><path fill="#d9d8ad" d="M190 174Q209 187 236 177l7 9q-25 16-45 2z"/><path fill="#687d66" d="M224 192l7 4-31 52-8-4z"/><circle cx="225" cy="188" r="6" fill="#dcab74"/><path fill="#b7956f" d="M220 229h16v17h-16z"/>',
    side:'<path fill="#687d66" d="M202 172Q220 170 233 186L248 204Q229 210 205 194L166 241Q159 231 168 203Q180 185 202 172Z"/><path fill="#d9d8ad" d="M198 175q18-5 36 14l-9 6-29-12z"/><circle cx="228" cy="193" r="5" fill="#dcab74"/>',
  },
  spellcaster: {
    name:"Spellcaster", base:"#b287aa", light:"#edd0df", shade:"#805f85", accent:"#e9ba83", boot:"#826f89",
    front:'<path fill="#805f85" d="M182 221Q208 232 234 221L253 283L218 297L205 264L193 300L165 280Z"/><path fill="#edd0df" d="M180 182l11-7 18 23 21-22 11 9q-15 25-34 35-16-12-27-38z"/><path fill="#e9ba83" d="M209 195l8 10-8 10-8-10z"/><path fill="#edd0df" d="M168 277l27 14-2 9-28-20zm49 12l32-11 4 5-35 14z"/>',
    side:'<path fill="#805f85" d="M184 229Q210 243 230 226L245 291Q221 302 208 284L198 298L170 282Z"/><path fill="#edd0df" d="M209 174q17 12 25 24l13 5-3 7-20-8-19-24z"/><path fill="#e9ba83" d="M236 199l7 8-7 8-6-8z"/><path fill="#edd0df" d="M171 275l30 16-3 7-28-16z"/>',
  },
  supporter: {
    name:"Supporter", base:"#b8c1aa", light:"#fff1d9", shade:"#7d957d", accent:"#76a6a0", boot:"#839482",
    front:'<path fill="#fff1d9" d="M187 176l19 17 23-18 11 11-6 65 8 25-23 6-11-29-11 28-25-8 10-29-5-56z"/><path fill="#aec2ae" d="M186 176l21 17-9 10-18-13zm43-1l-22 18 10 10 22-16z"/><path fill="#7d957d" d="M218 212h11v12h-11z"/><path fill="#76a6a0" d="M224 214l4 4-4 4-4-4z"/><path fill="#b79b78" d="M181 240h15v17h-15z"/>',
    side:'<path fill="#fff1d9" d="M197 175q25-2 44 26l-11 40 8 35-17 7-14-24-22 18-10-12 6-24 5-45z"/><path fill="#aec2ae" d="M199 175q20 0 36 20l-8 9-14-17z"/><path fill="#76a6a0" d="M230 209l5 5-5 5-5-5z"/><path fill="#b79b78" d="M181 240h15v17h-15z"/>',
  },
};
