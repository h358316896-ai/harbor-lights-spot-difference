// scenes.js — the three pictures and their seven differences each.
//
// Every scene is drawn twice by the same painter: variant 0 is the original,
// variant 1 is the changed copy. A difference is a spot where the painter
// branches on the variant; its {x, y, r} (in panel coordinates, 540x380) is
// where a click counts and where the found ring is drawn, so the list below
// and the painters can never drift apart — they are written side by side.

export const PANEL_W = 540;
export const PANEL_H = 380;

function circle(g, x, y, r, fill) {
  g.beginPath(); g.arc(x, y, r, 0, Math.PI * 2); g.fillStyle = fill; g.fill();
}
function rect(g, x, y, w, h, fill) { g.fillStyle = fill; g.fillRect(x, y, w, h); }
function poly(g, pts, fill) {
  g.beginPath(); g.moveTo(pts[0][0], pts[0][1]);
  for (let i = 1; i < pts.length; i++) g.lineTo(pts[i][0], pts[i][1]);
  g.closePath(); g.fillStyle = fill; g.fill();
}
function line(g, x1, y1, x2, y2, stroke, w) {
  g.beginPath(); g.moveTo(x1, y1); g.lineTo(x2, y2);
  g.strokeStyle = stroke; g.lineWidth = w; g.stroke();
}

// Deterministic star field (same on both panels, seeded by index only).
const STARS = [[36, 40], [88, 84], [150, 46], [205, 66], [262, 34], [330, 58], [392, 88], [498, 110], [120, 120], [430, 30]];

function paintHarbor(g, v) {
  const sky = g.createLinearGradient(0, 0, 0, 250);
  sky.addColorStop(0, '#2b3a6e'); sky.addColorStop(0.7, '#7a4a78'); sky.addColorStop(1, '#e08a5a');
  rect(g, 0, 0, PANEL_W, 250, sky);
  // Stars — difference 7: the star at (150,46) is missing in the copy.
  g.fillStyle = '#ffeeb0';
  for (const [x, y] of STARS) {
    if (v === 1 && x === 150 && y === 46) continue;
    circle(g, x, y, 2.2, '#ffeeb0');
  }
  // Moon — difference 1: full moon in the original, crescent in the copy.
  circle(g, 452, 58, 26, '#f7e8b0');
  if (v === 1) circle(g, 466, 50, 22, '#3a3f74');
  // Far hills and water.
  poly(g, [[0, 250], [120, 205], [260, 250]], '#4a3560');
  poly(g, [[220, 250], [380, 198], [540, 250]], '#41305a');
  const sea = g.createLinearGradient(0, 250, 0, 380);
  sea.addColorStop(0, '#3d4a7d'); sea.addColorStop(1, '#232c52');
  rect(g, 0, 250, PANEL_W, 130, sea);
  g.strokeStyle = 'rgba(255,220,160,0.35)'; g.lineWidth = 2;
  for (let i = 0; i < 6; i++) { g.beginPath(); g.moveTo(400 + i * 6, 262 + i * 16); g.lineTo(452 + i * 6, 262 + i * 16); g.stroke(); }

  // Lighthouse on the left point.
  rect(g, 30, 240, 80, 14, '#5a4632');
  poly(g, [[46, 240], [58, 120], [78, 120], [90, 240]], '#e8e0cc');
  poly(g, [[52, 196], [84, 196], [87, 224], [49, 224]], '#c8452c');
  rect(g, 54, 96, 28, 26, '#ffd76a');
  poly(g, [[40, 96], [96, 96], [84, 78], [52, 78]], '#8a2f22');
  // Difference 2: the lighthouse beam sweeps the sky only in the original.
  if (v === 0) {
    const beam = g.createLinearGradient(82, 104, 250, 84);
    beam.addColorStop(0, 'rgba(255,230,140,0.55)'); beam.addColorStop(1, 'rgba(255,230,140,0)');
    poly(g, [[82, 98], [250, 66], [250, 116], [82, 112]], beam);
  }

  // Bridge across the middle, with a flag on its centre post.
  rect(g, 150, 166, 290, 8, '#6b4a35');
  for (let x = 158; x < 440; x += 24) rect(g, x, 174, 5, 26, '#54382a');
  line(g, 150, 166, 290, 118, '#54382a', 3); line(g, 440, 166, 290, 118, '#54382a', 3);
  rect(g, 288, 128, 4, 40, '#54382a');
  // Difference 6: the little red flag flies only in the original.
  if (v === 0) poly(g, [[292, 128], [316, 134], [292, 142]], '#d23c2a');

  // Sailboat — difference 3: red sail in the original, blue in the copy.
  poly(g, [[252, 282], [348, 282], [330, 300], [268, 300]], '#7a4a26');
  rect(g, 296, 216, 4, 66, '#5a3820');
  poly(g, [[300, 220], [300, 278], [338, 278]], v === 0 ? '#d23c2a' : '#2a6ad2');
  poly(g, [[296, 228], [296, 278], [266, 278]], '#f0e6cc');

  // Pier in the foreground with a string of lanterns.
  rect(g, 0, 330, PANEL_W, 50, '#4a3423');
  for (let x = 8; x < 540; x += 34) rect(g, x, 336, 3, 38, '#3a281a');
  g.strokeStyle = '#2c1e12'; g.lineWidth = 2;
  g.beginPath(); g.moveTo(96, 292); g.quadraticCurveTo(270, 318, 444, 292); g.stroke();
  const lanternXs = [120, 156, 216, 252, 312, 348, 408];
  for (const x of lanternXs) {
    // Difference 4: an extra lantern hangs at (180,306) in the copy.
    circle(g, x, 300 + Math.abs(270 - x) * 0.045, 8, '#ff9d3c');
    circle(g, x, 300 + Math.abs(270 - x) * 0.045, 4, '#ffd76a');
  }
  if (v === 1) { circle(g, 186, 306, 8, '#ff9d3c'); circle(g, 186, 306, 4, '#ffd76a'); }

  // Cat on the pier — difference 5: black cat in the original, ginger in the copy.
  const cat = v === 0 ? '#20242e' : '#d98a3c';
  circle(g, 478, 322, 13, cat);
  circle(g, 492, 306, 9, cat);
  poly(g, [[486, 300], [484, 290], [492, 296]], cat);
  poly(g, [[496, 296], [502, 288], [503, 299]], cat);
  g.beginPath(); g.arc(462, 330, 10, Math.PI, Math.PI * 1.7); g.strokeStyle = cat; g.lineWidth = 4; g.stroke();
}

function paintTeahouse(g, v) {
  const sky = g.createLinearGradient(0, 0, 0, 380);
  sky.addColorStop(0, '#a8c8e8'); sky.addColorStop(1, '#e8f0d8');
  rect(g, 0, 0, PANEL_W, 380, sky);
  // Misty mountain ridges.
  poly(g, [[0, 190], [110, 92], [230, 190]], '#7d9cbd');
  poly(g, [[170, 190], [320, 70], [470, 190]], '#6d8cae');
  poly(g, [[360, 190], [470, 110], [540, 190]], '#87a6c6');
  circle(g, 70, 52, 20, '#fff3c0');
  // Difference 3: a bird crosses the sky only in the copy.
  if (v === 1) {
    g.strokeStyle = '#33414f'; g.lineWidth = 2.5;
    g.beginPath(); g.arc(82, 72, 9, Math.PI * 1.15, Math.PI * 1.85); g.stroke();
    g.beginPath(); g.arc(100, 72, 9, Math.PI * 1.15, Math.PI * 1.85); g.stroke();
  }
  // Difference 5: a diamond kite flies only in the original.
  if (v === 0) {
    poly(g, [[452, 60], [472, 84], [452, 108], [432, 84]], '#d23c2a');
    poly(g, [[452, 60], [472, 84], [452, 108], [432, 84]], 'rgba(0,0,0,0)');
    g.strokeStyle = '#7a6a4a'; g.lineWidth = 1.5;
    g.beginPath(); g.moveTo(452, 108); g.quadraticCurveTo(440, 150, 420, 190); g.stroke();
  }
  // Ground and path.
  rect(g, 0, 300, PANEL_W, 80, '#7fae62');
  poly(g, [[238, 380], [286, 316], [316, 316], [356, 380]], '#d8c9a0');

  // Teahouse body and roof.
  rect(g, 158, 168, 224, 132, '#f0e4c8');
  rect(g, 158, 168, 224, 10, '#c9b184');
  poly(g, [[138, 170], [402, 170], [362, 118], [178, 118]], '#5d7d9e');
  poly(g, [[178, 118], [362, 118], [344, 100], [196, 100]], '#4c6a8a');
  rect(g, 250, 226, 40, 74, '#7a4a26');
  circle(g, 282, 264, 3, '#ffd76a');
  // Left window — difference 2: shutter open in the original, closed in the copy.
  rect(g, 178, 190, 44, 44, '#33414f');
  if (v === 0) { rect(g, 178, 190, 12, 44, '#9e6b3a'); rect(g, 210, 190, 12, 44, '#9e6b3a'); }
  else { rect(g, 190, 190, 4, 44, '#9e6b3a'); rect(g, 202, 190, 4, 44, '#9e6b3a'); }
  // Right window with a flower box.
  rect(g, 318, 190, 44, 44, '#33414f');
  rect(g, 314, 234, 52, 10, '#9e6b3a');
  circle(g, 326, 232, 5, '#e86a9a'); circle(g, 340, 230, 5, '#e86a9a'); circle(g, 354, 232, 5, '#e86a9a');
  // Difference 7: a paper lantern hangs from the right eave only in the copy.
  if (v === 1) { line(g, 366, 168, 366, 182, '#5a4632', 2); circle(g, 366, 192, 10, '#ffb340'); }

  // Terrace table with teapot and cups.
  rect(g, 396, 292, 110, 8, '#7a4a26');
  rect(g, 404, 300, 8, 26, '#5a3820'); rect(g, 490, 300, 8, 26, '#5a3820');
  poly(g, [[420, 292], [424, 272], [452, 272], [456, 292]], '#3f7d9e');
  circle(g, 438, 268, 6, '#3f7d9e');
  // Difference 1: steam curls rise from the teapot only in the original.
  if (v === 0) {
    g.strokeStyle = 'rgba(255,255,255,0.85)'; g.lineWidth = 3;
    g.beginPath(); g.moveTo(432, 258); g.quadraticCurveTo(424, 244, 434, 232); g.stroke();
    g.beginPath(); g.moveTo(446, 258); g.quadraticCurveTo(454, 244, 444, 230); g.stroke();
  }
  // Cups on a low tea table in the left foreground — difference 6: two cups
  // in the original, three in the copy.
  rect(g, 100, 302, 68, 6, '#7a4a26');
  rect(g, 106, 308, 6, 24, '#5a3820'); rect(g, 156, 308, 6, 24, '#5a3820');
  circle(g, 116, 297, 6, '#f4f0e4'); circle(g, 148, 297, 6, '#f4f0e4');
  if (v === 1) circle(g, 132, 295, 6, '#e86a9a');

  // Pine tree on the left and flower bush on the right.
  rect(g, 62, 240, 10, 66, '#5a4632');
  circle(g, 40, 226, 26, '#3e7d4e'); circle(g, 84, 218, 30, '#478a58'); circle(g, 62, 196, 24, '#3e7d4e');
  // Difference 4: the bush blooms pink in the original, purple in the copy.
  const bloom = v === 0 ? '#e86a9a' : '#9a6ae8';
  circle(g, 478, 306, 24, '#3e7d4e');
  for (const [x, y] of [[462, 296], [480, 288], [494, 300], [470, 312], [488, 316]]) circle(g, x, y, 6, bloom);
}

function paintMarket(g, v) {
  const sky = g.createLinearGradient(0, 0, 0, 380);
  sky.addColorStop(0, '#1d2447'); sky.addColorStop(1, '#4a3560');
  rect(g, 0, 0, PANEL_W, 380, sky);
  // Buildings silhouettes.
  rect(g, 0, 40, 90, 240, '#2c3358'); rect(g, 428, 30, 112, 250, '#2c3358'); rect(g, 150, 66, 90, 214, '#262c4e');
  g.fillStyle = '#ffd76a';
  for (const [x, y] of [[18, 70], [48, 110], [170, 96], [206, 140], [452, 120], [492, 160]]) rect(g, x, y, 12, 14, '#ffd76a');
  // Window with a cat — difference 5: the cat sits there only in the original.
  rect(g, 440, 52, 26, 26, '#ffe9a8');
  if (v === 0) {
    circle(g, 453, 70, 6, '#20242e'); circle(g, 453, 60, 4.5, '#20242e');
    poly(g, [[450, 57], [449, 52], [453, 55]], '#20242e'); poly(g, [[456, 55], [459, 52], [458, 57]], '#20242e');
  }
  // String lights across the top — difference 6: the middle bulb is out in the copy.
  g.strokeStyle = '#141a30'; g.lineWidth = 2;
  g.beginPath(); g.moveTo(0, 20); g.quadraticCurveTo(270, 62, 540, 20); g.stroke();
  for (let i = 1; i < 12; i++) {
    const x = i * 45, y = 22 + Math.sin(i / 11 * Math.PI) * 26;
    if (v === 1 && i === 6) continue;
    circle(g, x, y, 5, i % 2 ? '#ffb340' : '#ff7d6a');
  }
  // Street.
  poly(g, [[0, 380], [190, 280], [350, 280], [540, 380]], '#3a3f5e');
  // Left stall with striped awning — difference 4: red stripes, then blue.
  const stripe = v === 0 ? '#d23c2a' : '#2a6ad2';
  for (let i = 0; i < 5; i++) poly(g, [[36 + i * 26, 168], [62 + i * 26, 168], [56 + i * 26, 196], [30 + i * 26, 196]], i % 2 ? '#f0e6cc' : stripe);
  rect(g, 40, 250, 120, 10, '#7a4a26'); rect(g, 46, 260, 8, 52, '#5a3820'); rect(g, 146, 260, 8, 52, '#5a3820');
  for (const [x, y, c] of [[60, 240, '#ffb340'], [84, 236, '#e86a9a'], [108, 240, '#58d68a'], [132, 236, '#ffb340']]) circle(g, x, y, 10, c);
  // Neon sign over the left stall — difference 1: magenta in the original, cyan in the copy.
  rect(g, 52, 104, 96, 40, '#141a30');
  g.strokeStyle = v === 0 ? '#ff4fd8' : '#39d8e8'; g.lineWidth = 3; g.strokeRect(56, 108, 88, 32);
  circle(g, 78, 124, 9, v === 0 ? '#ff4fd8' : '#39d8e8');
  poly(g, [[104, 136], [118, 112], [132, 136]], v === 0 ? '#ff4fd8' : '#39d8e8');
  // Vendor with a hat, standing between the stalls — difference 7: yellow
  // hat in the original, green in the copy.
  circle(g, 212, 232, 12, '#e8b88a');
  poly(g, [[194, 230], [230, 230], [222, 214], [202, 214]], v === 0 ? '#ffd23c' : '#58d68a');
  rect(g, 198, 244, 28, 44, '#7d4a9e');

  // Right stall with balloons.
  for (let i = 0; i < 5; i++) poly(g, [[386 + i * 26, 176], [412 + i * 26, 176], [418 + i * 26, 204], [392 + i * 26, 204]], i % 2 ? '#58d68a' : '#f0e6cc');
  rect(g, 392, 258, 120, 10, '#7a4a26'); rect(g, 398, 268, 8, 52, '#5a3820'); rect(g, 498, 268, 8, 52, '#5a3820');
  for (const [x, y, c] of [[410, 248, '#d23c2a'], [434, 244, '#ffb340'], [458, 248, '#2a6ad2'], [482, 244, '#e86a9a']]) circle(g, x, y, 10, c);
  // Balloons — difference 2: three balloons in the original, two in the copy.
  line(g, 452, 196, 446, 158, '#c9c2ae', 1.5); line(g, 452, 196, 470, 152, '#c9c2ae', 1.5); line(g, 452, 196, 486, 160, '#c9c2ae', 1.5);
  circle(g, 444, 142, 13, '#e86a9a'); circle(g, 472, 136, 13, '#ffb340');
  if (v === 0) circle(g, 492, 146, 13, '#58d68a');

  // Bicycle in the middle of the street — difference 3: the front wheel is
  // red-rimmed in the original, plain in the copy.
  circle(g, 238, 322, 20, 'rgba(0,0,0,0)'); g.strokeStyle = '#c9c2ae'; g.lineWidth = 3;
  g.beginPath(); g.arc(238, 322, 19, 0, Math.PI * 2); g.stroke();
  g.beginPath(); g.arc(312, 322, 19, 0, Math.PI * 2); g.strokeStyle = v === 0 ? '#e84a3c' : '#c9c2ae'; g.stroke();
  line(g, 238, 322, 268, 292, '#8a93b8', 3); line(g, 268, 292, 312, 322, '#8a93b8', 3);
  line(g, 268, 292, 262, 322, '#8a93b8', 3); line(g, 262, 322, 238, 322, '#8a93b8', 3);
  line(g, 262, 284, 276, 284, '#c9c2ae', 3); line(g, 306, 292, 318, 292, '#c9c2ae', 3);
}

export const SCENES = [
  {
    title: 'Harbor at Dusk', paint: paintHarbor,
    diffs: [
      { x: 452, y: 58, r: 30, label: 'the moon changed shape' },
      { x: 168, y: 92, r: 36, label: 'the lighthouse beam vanished' },
      { x: 302, y: 248, r: 26, label: 'the sail changed colour' },
      { x: 186, y: 306, r: 17, label: 'an extra lantern appeared' },
      { x: 482, y: 314, r: 24, label: 'the pier cat changed colour' },
      { x: 300, y: 134, r: 18, label: 'the bridge flag vanished' },
      { x: 150, y: 46, r: 17, label: 'a star went missing' },
    ],
  },
  {
    title: 'Mountain Teahouse', paint: paintTeahouse,
    diffs: [
      { x: 440, y: 242, r: 22, label: 'the teapot steam vanished' },
      { x: 200, y: 212, r: 24, label: 'the window shutter closed' },
      { x: 92, y: 70, r: 19, label: 'a bird appeared in the sky' },
      { x: 478, y: 302, r: 25, label: 'the bush changed its bloom colour' },
      { x: 452, y: 84, r: 26, label: 'the kite vanished' },
      { x: 132, y: 296, r: 16, label: 'a third cup appeared' },
      { x: 366, y: 190, r: 17, label: 'a lantern appeared at the eave' },
    ],
  },
  {
    title: 'Night Market', paint: paintMarket,
    diffs: [
      { x: 100, y: 124, r: 30, label: 'the neon sign changed colour' },
      { x: 492, y: 146, r: 18, label: 'a balloon went missing' },
      { x: 312, y: 322, r: 23, label: 'the bicycle wheel rim changed colour' },
      { x: 100, y: 182, r: 30, label: 'the awning stripes changed colour' },
      { x: 453, y: 65, r: 17, label: 'the window cat vanished' },
      { x: 270, y: 46, r: 15, label: 'a string-light bulb went out' },
      { x: 212, y: 222, r: 19, label: "the vendor's hat changed colour" },
    ],
  },
];
