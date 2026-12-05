/**
 * Mixer: a DJ mixer seen from the booth. Four channels, each a column of
 * three EQ knobs at the back and a fader cap riding a long slot; a crossfader
 * sits across the front. At rest the faders stand at an uneven mix and the loudest channel is
 * lit. The pointer is projected onto the mixer's top, and the faders near it
 * push up towards full, each on its own spring, the lift falling off with
 * distance. The cap of the channel under the pointer takes the bright stroke. The slider is the reach, in world units.
 *
 * The pattern: a continuous field in one dimension. The hit test is the top
 * plane, which never moves; the channel is the nearest resting slot.
 */
const {
  Cam, clamp, facing, fit, lerp, open, poly, prism, proj, rings, ringAt, rrect, unproj, spring, stepS,
  mk, pointer, put, register, disposer, solid,
} = HL;

const N = 4, GAP = 28, X0 = 18, Y_LO = 76, Y_HI = 10, TOP = 0;
const PX0 = 0, PX1 = 120, PY0 = -56, PY1 = 104;
const KNOBS = [-46, -32, -18];
const xs = Array.from({ length: N }, (_, i) => X0 + i * GAP);
const REST = [0.22, 0.68, 0.4, 0.1];
const LOUD = REST.indexOf(Math.max(...REST));

/** The share of the lift at u reaches from the pointer: 1 → .31 at 42% → .09 at the far end and beyond. */
const falloff = (u) =>
  u <= 0 ? 1 : u <= 0.417 ? 1 - (u / 0.417) * 0.6875 : u <= 1 ? 0.3125 - ((u - 0.417) / 0.583) * 0.2185 : 0.094;
const capY = (v) => lerp(Y_LO, Y_HI, clamp(v, 0, 1));

function mount({ stage, svg, read }, value) {
  const bag = disposer();
  const C = Cam(45, 0.5, 1.66);
  fit(C, [[PX0, PY0, -7], [PX1, PY1, -7], [PX1, PY0, -7], [PX0, PY1, -7], [PX0, PY0, 10], [PX1, PY1, 10]], 200, 166);
  const P = proj(C), front = facing(C);
  let R = value, over = null, lit = LOUD;

  const g = mk("g", {}, svg);
  // The case: one rounded slab, its top at z 0.
  const [cr, ci] = rings(PX0, PY0, PX1, PY1, 10, 2.2);
  put(solid(g), prism(P, front, cr, ci, -7, TOP));

  // Slots lie flat in the top, so they go down before anything that stands on it.
  xs.forEach((x) => mk("path", { class: "lo nf", d: poly(ringAt(P, rrect(x - 1.6, Y_HI - 6, x + 1.6, Y_LO + 6, 1.6, 3), TOP)) }, g));
  mk("path", { class: "lo nf", d: poly(ringAt(P, rrect(28, 90.4, 92, 93.6, 1.6, 3), TOP)) }, g);
  // The channel strip's divider: one dim line between the knobs and the faders.
  mk("path", { class: "lo nf", d: open([P(PX0 + 8, -6, TOP), P(PX1 - 8, -6, TOP)]) }, g);

  // Everything that stands on the top, painted by depth: knobs, caps, the crossfader cap.
  const parts = [];
  xs.forEach((x) => KNOBS.forEach((y) => {
    const [r, i] = rings(x - 5, y - 5, x + 5, y + 5, 5, 1.1);
    const el = solid(g);
    put(el, prism(P, front, r, i, TOP, 6));
    parts.push({ el, depth: () => x + y });
  }));
  const caps = xs.map((x, i) => {
    const c = { i, x, sp: spring(REST[i], { eps: 0.002 }), el: solid(g), drawn: NaN };
    parts.push({ el: c.el, depth: () => x + capY(c.sp.x) });
    return c;
  });
  const [xr, xi] = rings(48, 86, 56, 98, 2.5, 1);
  const xf = solid(g);
  put(xf, prism(P, front, xr, xi, TOP, 9));
  parts.push({ el: xf, depth: () => 144 });

  let order = "";
  function paint() {
    const sorted = parts.slice().sort((a, b) => a.depth() - b.depth());
    const key = sorted.map((p) => parts.indexOf(p)).join(",");
    if (key === order) return;
    order = key;
    sorted.forEach((p) => g.appendChild(p.el.g));
  }

  function drawCap(c) {
    const v = c.sp.x;
    if (v === c.drawn) return;
    c.drawn = v;
    const y = capY(v);
    const [r, i] = rings(c.x - 7.5, y - 4, c.x + 7.5, y + 4, 2.6, 1);
    put(c.el, prism(P, front, r, i, TOP, 10));
  }

  function light() {
    caps.forEach((c) => c.el.sil.classList.toggle("hi", c.i === lit));
  }

  const B = register(stage, (dt) => {
    let m = false;
    for (const c of caps) { if (stepS(c.sp, dt)) m = true; drawCap(c); }
    paint();
    return m;
  });
  bag.add(B.unregister);

  function retarget() {
    if (over) {
      let near = 0;
      xs.forEach((x, i) => { if (Math.abs(x - over[0]) < Math.abs(xs[near] - over[0])) near = i; });
      for (const c of caps) {
        const f = falloff(Math.abs(c.x - over[0]) / R);
        c.sp.t = clamp(REST[c.i] + (1 - REST[c.i]) * f, 0, 1);
      }
      lit = near;
      read.textContent = `ch ${near + 1}`;
    } else {
      for (const c of caps) c.sp.t = REST[c.i];
      lit = LOUD;
      read.textContent = "rest";
    }
    light();
    B.wake();
  }

  const inside = (w) => w[0] > PX0 - 4 && w[0] < PX1 + 4 && w[1] > PY0 - 4 && w[1] < PY1 + 4;
  bag.add(pointer(stage, {
    move: (p) => { const w = unproj(C, p[0], p[1], TOP); over = inside(w) ? w : null; retarget(); },
    leave: () => { over = null; retarget(); },
  }));
  bag.add(() => svg.replaceChildren());
  light();

  return {
    set: (v) => { R = v; if (over) retarget(); },
    destroy: bag.dispose,
  };
}

hairline({
  name: "mixer",
  means: "A DJ mixer: the faders near the pointer push up to full, the lift falling off with distance.",
  rules: [1, 3, 5, 9],
  range: [10, 24, 48],
  tour: [[160, 150], [230, 185], [196, 168], null],
  mount,
});
