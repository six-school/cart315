import { noise1D } from "./noise";
import { COLOR } from "./palette";
import { curve, ellipse } from "./shapes";
import { randomInArray } from "./util";

type GameState = {
  mouse: [number, number];
  mooks: Mook[];
  debug: boolean;
};

type Mook = {
  x: number;
  y: number;
  velX: number;
  velY: number;
  health: number;
};

declare let State: GameState;

declare let t: number;
t = 0;

const MOOK1_MAX_SPEED = 50;
const MOOK1_ACCEL = 50;

/* oscillate between -1 and 1 `freq` times per sec, offset by `phase` % (0-1) */
const osc = (freq: number, phase = 0) => Math.sin((t * freq + phase) * Math.PI * 2);
/* oscillate between 0 to 1 freq times per sec*/
const osc01 = (freq: number, phase = 0) => (osc(freq, phase) + 1) / 2;
const clamp01 = (val: number) => util.clamp(val, 0, 1);

_config = () => {
  return {
    name: "rubeotron",
    game_id: "com.usagiengine.SIX_ROBO",
    game_width: 640,
    game_height: 360,
  };
};

// F5 to reset
_init = () => {
  // music.stop();
  const mooks: Mook[] = [];
  for (let i = 0; i < 25; i++) {
    mooks.push({
      x: math.cos((i * math.pi * 2) / 25) * 150 + usagi.GAME_W / 2,
      y: math.sin((i * math.pi * 2) / 25) * 150 + usagi.GAME_H / 2,
      velX: 0,
      velY: 0,
      health: 5,
    });
  }

  State = {
    mouse: [0, 0],
    mooks,
    debug: false,
  };
};

_update = (dt: number) => {
  // eslint-disable-next-line no-param-reassign -- cap delta time
  if (dt > 0.0333) dt = 0.0333;
  t += dt;

  State.mouse = input.mouse();
  if (input.key_pressed(input.KEY_BACKTICK)) {
    State.debug = !State.debug;
  }
  updateGame(dt);
};

function updateGame(dt: number) {
  const [mx, my] = State.mouse;
  for (const m of State.mooks) {
    const { x, y, velX, velY } = m;
    const des = util.vec_normalize({ x: mx - x, y: my - y });
    m.velX = util.approach(velX, des.x * MOOK1_MAX_SPEED, MOOK1_ACCEL * dt);
    m.velY = util.approach(velY, des.y * MOOK1_MAX_SPEED, MOOK1_ACCEL * dt);
    m.x += m.velX * dt; // eslint-disable-line unicorn/consistent-destructuring
    m.y += m.velY * dt; // eslint-disable-line unicorn/consistent-destructuring
  }
}

_draw = () => {
  gfx.clear(COLOR.C_BLACK);

  for (const { x, y, velX, velY } of State.mooks) {
    gfx.text_ex("F", x, y, 1, 0, COLOR.F_BLUE, 1);
    if (State.debug) {
      gfx.line(x, y, x + velX, y + velY, COLOR.K_RED);
    }
    // gfx.circ_fill(m.x, m.y, 10, COLOR.F_BLUE);
  }
};
