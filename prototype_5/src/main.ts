import { noise1D } from "./noise";
import { COLOR } from "./palette";
import { curve, ellipse } from "./shapes";
import { randomInArray } from "./util";

type GameState = {
  mouse: [number, number];
};

declare let State: GameState;

declare let t: number;
t = 0;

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
  State = {
    mouse: [0, 0],
  };
};

_update = (dt: number) => {
  // eslint-disable-next-line no-param-reassign -- cap delta time
  if (dt > 0.0333) dt = 0.0333;
  t += dt;

  updateGame(dt);
};

function updateGame(dt: number) {}

_draw = () => {
  gfx.clear(COLOR.Y_WINE);
};
