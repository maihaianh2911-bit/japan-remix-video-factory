/* The trial "島津の退き口" (about 11 seconds, layout "map"): the map part of a channel 5 battle video (owner,
   2/12/2026: "có nên sử dụng bản đồ cho loại này ko", then "ok làm thử 10s thôi"). Sekigahara on an old-paper map
   (the 国土地理院 hillshade, tinted like paper: no modern roads or towns), the armies as coloured blocks (west red,
   east blue), the West collapsing, Shimazu alone and surrounded, then its charge drawn as a red arrow past
   Ieyasu's camp. The positions are the usual battle-plan ones, approximate. Every moment comes from the voice.
   Needs <out>/map (old-paper tiles: tiles.json) and <out>/geo/prefectures.json. */
window.TRIAL = async (stage, { world, tiles, get }) => {
  const { tl } = stage, L = stage.lines, END = stage.timing.duration;
  const { h } = Anim;
  const japan = await get("/geo/prefectures.json");
  const map = await Sat.satmap(stage, { tiles, world, japan });
  document.getElementById("credit").textContent = "地図: 国土地理院（陰影起伏図）を加工 ・ 布陣は推定";

  /* the look of a war map: dark ink at the top and the foot, a title bar like the channel's history frame */
  const style = document.createElement("style");
  style.textContent = `
    :root { --ink: #120b05; }
    #frame { background: #2a2116; }
    .shade-top { background: linear-gradient(180deg, rgba(14,9,4,.92) 0%, rgba(14,9,4,.7) 40%, rgba(14,9,4,0) 100%); }
    .shade-foot { background: linear-gradient(180deg, rgba(14,9,4,0) 0%, rgba(14,9,4,.85) 28%, #120b05 58%); }
    #bar { position: absolute; left: 0; top: 0; width: 1080px; height: 236px; background: #0b0b0b; }
    #bar .name { position: absolute; left: 0; right: 0; top: 104px; text-align: center; font-family: "Mincho"; font-weight: 800;
      font-size: 92px; color: #fff; letter-spacing: .04em; }
    #bar .rule { position: absolute; left: 0; right: 0; bottom: 0; height: 8px; background: #c8231b; }
    .gold { color: #ffd23f; }
    .unit { position: absolute; left: 0; top: 0; }
    .unit .box { position: absolute; transform: translate(-50%, -50%); white-space: nowrap; text-align: center;
      padding: 6px 18px 10px; border-radius: 10px; font-weight: 900; font-size: 40px; color: #fff; border: 4px solid #fff;
      box-shadow: 0 8px 18px rgba(0,0,0,.5); overflow: hidden; }
    .unit .box .tint { position: absolute; inset: 0; }
    .unit .box span { position: relative; }
    .unit .box small { position: relative; display: block; font-size: 30px; font-weight: 900; margin-top: -4px; }
    .unit.big .box { font-size: 54px; padding: 8px 26px 12px; border-width: 5px; }
    .unit.big .box small { font-size: 40px; color: #ffe07a; }
    #marks { position: absolute; left: 0; top: 0; }
  `;
  document.head.appendChild(style);
  const frame = document.getElementById("frame");
  const bar = h("div", { id: "bar" }, frame);
  h("div", { class: "name", text: "島津の退き口" }, bar);
  h("div", { class: "rule" }, bar);
  const pins = document.getElementById("pins");
  const marks = Anim.svg("svg", { id: "marks", width: 1080, height: 1920, viewBox: "0 0 1080 1920" });
  pins.parentNode.insertBefore(marks, pins);

  const RED = "#c8231b", BLUE = "#1f5fc4", GREY = "#6d665c";
  const followers = [];
  tl.hook(t => followers.forEach(f => f(t)));

  /* an army: a block with its name at (lon, lat) that can move, change colour and fade */
  function unit(name, lon, lat, color, { big = false, small = "" } = {}) {
    const el = h("div", { class: "unit" + (big ? " big" : "") }, pins);
    const box = h("div", { class: "box", style: `background:${color}` }, el);
    const tints = {};
    for (const [key, c] of [["blue", BLUE], ["grey", GREY]]) {
      tints[key] = h("div", { class: "tint", style: `background:${c}` }, box);
      tl.set(tints[key], { opacity: 0 });
    }
    h("span", { text: name }, box);
    const count = small ? h("small", { text: small }, box) : null;
    const at = { lon, lat };
    tl.set(at, { lon, lat });
    followers.push(() => { const [x, y] = map.screen(at.lon, at.lat); el.style.transform = `translate(${x}px, ${y}px)`; });
    return { el, box, at, tints, count };
  }

  const west = {
    ishida: unit("石田", 136.4585, 35.3747, RED),
    konishi: unit("小西", 136.4612, 35.3668, RED),
    ukita: unit("宇喜多", 136.4568, 35.3625, RED),
    otani: unit("大谷", 136.4518, 35.3577, RED),
    kobayakawa: unit("小早川", 136.4566, 35.3496, RED),
  };
  const shimazu = unit("島津", 136.4628, 35.3712, RED, { big: true, small: "1500" });
  const east = {
    kuroda: unit("黒田", 136.4700, 35.3768, BLUE),
    honda: unit("本多", 136.4752, 35.3733, BLUE),
    ii: unit("井伊", 136.4712, 35.3692, BLUE),
    fukushima: unit("福島", 136.4688, 35.3634, BLUE),
    todo: unit("藤堂", 136.4672, 35.3582, BLUE),
  };
  const ieyasu = unit("家康", 136.4812, 35.3704, BLUE, { big: true, small: "本陣" });
  ieyasu.box.style.borderColor = "#ffd23f";

  const c = id => L.alone.chunks[id].start, d = id => L.charge.chunks[id].start;
  const fade = (el, to, at, dur = 0.3) => tl.to(el, { opacity: to }, at, dur, "inOut");

  /* the camera: the whole battlefield, then Shimazu, then along the charge */
  tl.set(map.cam, { lon: 136.4655, lat: 35.3650, z: 15.0, ax: 540, ay: 930 });
  tl.to(map.cam, { z: 15.12 }, 0, c(1) - 0.1, "linear");
  tl.to(map.cam, { lon: 136.4640, lat: 35.3690, z: 15.55 }, c(1) - 0.1, 0.9, "inOut");
  tl.to(map.cam, { lon: 136.4655, lat: 35.3705, z: 15.3 }, c(2), 0.8, "inOut");
  tl.to(map.cam, { lon: 136.4700, lat: 35.3685, z: 15.45 }, d(1), 1.0, "inOut");
  tl.to(map.cam, { lon: 136.4790, lat: 35.3665, z: 15.4 }, d(2), 1.4, "inOut");
  tl.to(map.cam, { lon: 136.4840, lat: 35.3630, z: 15.25 }, d(3), END - d(3), "inOut");

  /* 1. the West collapses: Kobayakawa turns blue, the others go grey and fade */
  tl.to(west.kobayakawa.tints.blue, { opacity: 1 }, 0.35, 0.25, "inOut");
  stage.pop(west.kobayakawa.box, 0.35, { from: 1.35, dur: 0.35 });
  [west.otani, west.ukita, west.konishi, west.ishida].forEach((u, i) => {
    const at = 0.75 + i * 0.22;
    tl.to(u.tints.grey, { opacity: 1 }, at, 0.2, "inOut");
    fade(u.el, 0, at + 0.35, 0.35);
  });

  /* 2. Shimazu alone: it swells, its number pops */
  tl.to(shimazu.box, { scale: [1, 1.18] }, c(1), 0.25, "out").to(shimazu.box, { scale: 1 }, c(1) + 0.25, 0.35, "inOut");
  if (shimazu.count) stage.pop(shimazu.count, c(1) + 0.6, { from: 1.8 });

  /* 3. every enemy closes in: a ring of blue blocks round Shimazu, a red ring of danger */
  fade(west.kobayakawa.el, 0, 0.9, 0.3);
  const ring = { r: 0, o: 0 };
  tl.set(ring, { r: 300, o: 0 });
  tl.to(ring, { r: 140, o: 1 }, c(2), 0.7, "out").to(ring, { o: 0 }, d(1), 0.3, "linear");
  const [x0, y0] = [136.4628, 35.3712], R = [0.0080, 0.0066];
  const extra = [0, 1, 2].map(() => unit("東軍", x0, y0, BLUE));
  const circle8 = [east.kuroda, east.honda, east.ii, east.fukushima, east.todo, ...extra];
  circle8.forEach((u, i) => {
    const angle = Math.PI / 2 - i * Math.PI / 4;          // north first, then clockwise
    const lon = x0 + R[0] * Math.cos(angle), lat = y0 + R[1] * Math.sin(angle);
    if (i < 5) tl.to(u.at, { lon, lat }, c(2) + 0.04 * i, 0.9, "inOut");
    else { tl.set(u.at, { lon: x0 + R[0] * 2.2 * Math.cos(angle), lat: y0 + R[1] * 2.2 * Math.sin(angle) });
      tl.to(u.at, { lon, lat }, c(2) + 0.2 + 0.08 * (i - 5), 0.9, "inOut");
      tl.set(u.el, { opacity: 0 }); tl.to(u.el, { opacity: 1 }, c(2) + 0.2 + 0.08 * (i - 5), 0.2, "linear"); }
  });
  shimazu.el.style.zIndex = 5; ieyasu.el.style.zIndex = 4;

  /* 4. the charge: a red arrow forward, past Ieyasu's camp; Shimazu rides along it */
  const route = [[136.4628, 35.3712], [136.4690, 35.3690], [136.4760, 35.3679], [136.4805, 35.3672], [136.4850, 35.3650],
    [136.4890, 35.3612], [136.4930, 35.3560]];
  const arrow = { p: 0 };
  tl.set(arrow, { p: 0 });
  tl.to(arrow, { p: 0.34 }, d(1) + 0.1, 1.4, "inOut");
  tl.to(arrow, { p: 0.62 }, d(2), 1.4, "inOut");
  tl.to(arrow, { p: 1 }, d(3), END - d(3) - 0.2, "out");
  tl.to(ieyasu.box, { scale: [1, 1.15] }, d(2) + 0.1, 0.25, "out").to(ieyasu.box, { scale: 1 }, d(2) + 0.35, 0.4, "inOut");
  /* the West's other blocks are hidden from the charge on; the East stays */

  const path = Anim.svg("path", { fill: "none", stroke: "#fff", "stroke-width": 40, "stroke-linecap": "round", "stroke-linejoin": "round" }, marks);
  const core = Anim.svg("path", { fill: "none", stroke: RED, "stroke-width": 26, "stroke-linecap": "round", "stroke-linejoin": "round" }, marks);
  const head = Anim.svg("polygon", { fill: RED, stroke: "#fff", "stroke-width": 6, "stroke-linejoin": "round" }, marks);
  const circle = Anim.svg("circle", { fill: "none", stroke: RED, "stroke-width": 10, "stroke-dasharray": "26 18" }, marks);
  followers.push(t => {
    const points = route.map(([lon, lat]) => map.screen(lon, lat));
    const lengths = points.slice(1).map((pt, i) => Math.hypot(pt[0] - points[i][0], pt[1] - points[i][1]));
    const total = lengths.reduce((a, b) => a + b, 0);
    let left = total * arrow.p, drawn = [points[0]], tip = points[0], dir = [1, 0];
    for (let i = 0; i < lengths.length && left > 0; i++) {
      const step = Math.min(left, lengths[i]), [x0, y0] = points[i], [x1, y1] = points[i + 1];
      dir = [(x1 - x0) / lengths[i], (y1 - y0) / lengths[i]];
      tip = [x0 + dir[0] * step, y0 + dir[1] * step];
      drawn.push(tip);
      left -= step;
    }
    const visible = total * arrow.p > 110;
    const body = drawn.slice(0, -1).concat([[tip[0] - dir[0] * 30, tip[1] - dir[1] * 30]]);
    const d = visible ? "M" + body.map(pt => pt.join(",")).join("L") : "";
    path.setAttribute("d", d); core.setAttribute("d", d);
    if (visible) {
      const [nx, ny] = [-dir[1], dir[0]], [x, y] = [tip[0] + dir[0] * 34, tip[1] + dir[1] * 34];
      const back = [tip[0] - dir[0] * 34, tip[1] - dir[1] * 34];
      head.setAttribute("points", [[x, y], [back[0] + nx * 46, back[1] + ny * 46], [back[0] - nx * 46, back[1] - ny * 46]].map(pt => pt.join(",")).join(" "));
      head.style.display = "";
    } else head.style.display = "none";
    /* Shimazu rides a little behind the tip */
    if (arrow.p > 0) {
      const back = Math.max(0, total * arrow.p - 110);
      let rest = back, at = points[0];
      for (let i = 0; i < lengths.length; i++) {
        if (rest <= lengths[i]) { at = [points[i][0] + (points[i + 1][0] - points[i][0]) * rest / lengths[i], points[i][1] + (points[i + 1][1] - points[i][1]) * rest / lengths[i]]; break; }
        rest -= lengths[i]; at = points[i + 1];
      }
      shimazu.el.style.transform = `translate(${at[0]}px, ${at[1]}px)`;
    }
    const [sx, sy] = map.screen(shimazu.at.lon, shimazu.at.lat);
    circle.setAttribute("cx", sx); circle.setAttribute("cy", sy); circle.setAttribute("r", ring.r);
    circle.setAttribute("opacity", ring.o);
  });
  /* the arrow passes under the blocks: the svg sits under #pins */
  void END;
};
