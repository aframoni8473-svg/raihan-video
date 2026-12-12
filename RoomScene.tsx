import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {Character, CharProps} from '../components/Character';
import {BedFront, RoomBack, TV} from '../components/RoomWorld';
import {Bubble, Captions, Pop} from '../components/ui';
import {BallIcon, ClockIcon, CrescentIcon, ExclaimIcon, ThermoIcon, WaterIcon} from '../components/Icons';
import {FPS, clamp, easeIO, lerp, prog} from '../theme';
import {MOTHER_SPEECH, RAIHAN_SPEECH, inRanges} from '../data';

type KF = {t: number; s: number; cx: number; cy: number};
const KFS: KF[] = [
  {t: 0, s: 1.3, cx: 415, cy: 1000},
  {t: 2.8, s: 1.3, cx: 415, cy: 1000},
  {t: 4.2, s: 1.45, cx: 708, cy: 990},
  {t: 6.2, s: 1.5, cx: 708, cy: 1000},
  {t: 9.9, s: 1.5, cx: 708, cy: 1000},
  {t: 10.6, s: 1.3, cx: 415, cy: 1000},
  {t: 14.2, s: 1.5, cx: 400, cy: 1000},
  {t: 15.4, s: 1.6, cx: 340, cy: 1000},
  {t: 17.2, s: 1.6, cx: 340, cy: 1000},
  {t: 17.9, s: 1.45, cx: 340, cy: 1060},
  {t: 19.4, s: 1.45, cx: 420, cy: 1060},
  {t: 21.0, s: 1.3, cx: 640, cy: 1000},
  {t: 26.0, s: 1.3, cx: 640, cy: 1000},
  {t: 27.0, s: 1.0, cx: 540, cy: 960},
  {t: 40, s: 1.0, cx: 540, cy: 960},
];

export const getCam = (t: number) => {
  let i = 0;
  while (i < KFS.length - 2 && t > KFS[i + 1].t) i++;
  const a = KFS[i];
  const b = KFS[i + 1];
  const k = easeIO(prog(t, a.t, b.t));
  const s = lerp(a.s, b.s, k);
  const hw = 540 / s;
  const hh = 960 / s;
  return {s, cx: clamp(lerp(a.cx, b.cx, k), hw, 1080 - hw), cy: clamp(lerp(a.cy, b.cy, k), hh, 1920 - hh)};
};

const MOUTH_PAT: (1 | 2)[] = [2, 1, 2, 1, 1, 2];
const mouthAt = (f: number, speaking: boolean): 0 | 1 | 2 => (speaking ? MOUTH_PAT[Math.floor(f / 3) % MOUTH_PAT.length] : 0);

const Remote = (
  <g>
    <rect x={-11} y={-2} width={22} height={64} rx={8} fill="#3A3A3A" stroke="#222" strokeWidth={3} />
    <circle cx={0} cy={16} r={6} fill="#E63946" />
    <rect x={-5} y={30} width={10} height={6} fill="#999" />
    <rect x={-5} y={42} width={10} height={6} fill="#999" />
  </g>
);

export const RoomScene: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / FPS;
  const cam = getCam(t);
  const toS = (x: number, y: number): [number, number] => [540 + (x - cam.cx) * cam.s, 960 + (y - cam.cy) * cam.s];

  // স্ক্রিন শেক
  const sh = (t0: number, d: number, amp: number) => (t > t0 && t < t0 + d ? amp * (1 - (t - t0) / d) : 0);
  const shakeAmp = sh(17.64, 0.5, 14) + sh(19.5, 0.35, 7);
  const shx = Math.sin(f * 2.3) * shakeAmp;
  const shy = Math.cos(f * 3.1) * shakeAmp;

  // ---------------- রায়হান ----------------
  let rx = 330;
  let walk = 0;
  if (t >= 27.5 && t < 28.9) {
    rx = lerp(330, -170, prog(t, 27.5, 28.9));
    walk = t * 14;
  } else if (t >= 28.9 && t < 29.6) rx = -170;
  else if (t >= 29.6) {
    const k = prog(t, 29.6, 31.1);
    rx = lerp(-170, 330, k);
    walk = k < 1 ? t * 14 : 0;
  }
  const standT = easeIO(prog(t, 26.3, 26.8));
  const tvLook: [number, number] = [-0.6, -0.8];
  const R: CharProps = {kind: 'raihan', x: rx, feetY: 1540, expr: 'neutral', standT, walk, seed: 3, look: tvLook};
  const pump = Math.sin(t * 9);
  if (t < 6.4) {
    R.expr = 'excited';
    R.armL = {a: 130 + pump * 12, len: 120};
    R.armR = {a: -130 - Math.sin(t * 9 + 1) * 12, len: 120};
    R.tremble = 1;
  } else if (t < 15.4) {
    R.expr = 'focus';
    R.armL = {a: 14};
    R.armR = {a: -14};
    R.sweat = t > 10;
    R.tremble = t > 10 ? 1.2 : 0;
  } else if (t < 17.2) {
    R.expr = 'worry';
    R.mouth = mouthAt(f, inRanges(t, RAIHAN_SPEECH));
    R.armL = {a: 14};
    R.armR = {a: -14};
    R.sweat = true;
    R.look = [-0.5, -0.8];
  } else if (t < 19.4) {
    R.expr = 'sad';
    R.look = [0, 0.7];
    R.armL = {a: 172, len: 125};
    R.armR = {a: -172, len: 125};
    R.tremble = t < 18.2 ? 3 : 0.5;
  } else if (t < 22.3) {
    R.expr = 'shock';
    R.look = [0.9, 0];
    R.armL = {a: 10};
    R.armR = {a: -10};
    R.tremble = 1;
  } else if (t < 26.3) {
    R.expr = t < 24 ? 'worry' : 'sad';
    R.tears = t > 24;
    R.look = [0.9, 0.1];
    R.armL = {a: 8};
    R.armR = {a: -8};
    R.tremble = 0.8;
  } else if (t < 27.8) {
    R.expr = 'focus';
    R.look = t < 27 ? [0, -0.9] : [-0.8, -0.3];
    R.armL = {a: 162, len: 150};
    R.armR = {a: -10};
    R.holdL = Remote;
  } else if (t < 29.6) {
    R.expr = 'focus';
    R.look = [-0.8, 0];
    R.armL = {a: 10 - Math.sin(walk) * 30};
    R.armR = {a: -10 - Math.sin(walk) * 30};
  } else {
    R.expr = 'happy';
    R.wet = true;
    R.look = [0.7, 0];
    R.armL = {a: 10 - Math.sin(walk) * 30};
    R.armR = {a: -10 - Math.sin(walk) * 30};
  }
  const tvOffT = t - 27.3;

  // ---------------- মা ----------------
  const M: CharProps = {kind: 'mother', x: 860, feetY: 1250, legSit: 60, expr: 'tired', fever: true, sweat: true, tremble: 1.2, look: [-0.8, 0.15], seed: 11};
  if (t >= 3.0 && t < 10) M.armR = {a: -135 + Math.sin(t * 6) * 8};
  if (t >= 6.4 && t < 9.9) {
    M.expr = 'worry';
    M.mouth = mouthAt(f, inRanges(t, MOTHER_SPEECH));
  }
  if (t >= 19.4 && t < 26) M.tremble = 2.2;
  if (t >= 22.3 && t < 27.5) {
    M.armL = {a: -38, len: 110};
    M.armR = {a: 38, len: 110};
  }
  if (t >= 22.3 && t < 26.3) {
    M.expr = 'pray';
    M.eyesClosed = true;
  } else if (t >= 26.3) {
    M.expr = t >= 29.6 ? 'happy' : 'pray';
    M.tremble = 0.6;
    M.sweat = false;
  }

  const [ix, iy] = [0, 0];
  void ix;
  void iy;
  return (
    <AbsoluteFill style={{background: '#F9DDB0'}}>
      <div
        style={{
          position: 'absolute', left: 0, top: 0, width: 1080, height: 1920, transformOrigin: '0 0',
          transform: `translate(${540 - cam.cx * cam.s + shx}px,${960 - cam.cy * cam.s + shy}px) scale(${cam.s})`,
        }}
      >
        <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
          <RoomBack />
          <TV t={t} offT={tvOffT} />
          <Character {...M} />
          <BedFront />
          <Character {...R} />
        </svg>
      </div>

      {/* ইলাস্ট্রেটিভ অ্যানিমেটেড আইকন (বিষয় অনুযায়ী) */}
      <Pop t={t} at={0.35} out={2.3} x={toS(570, 590)[0]} y={toS(570, 590)[1]}><BallIcon size={130} t={t} /></Pop>
      <Pop t={t} at={8.0} out={9.9} x={toS(655, 800)[0]} y={toS(655, 800)[1]}><ClockIcon size={170} t={t} /></Pop>
      <Pop t={t} at={19.6} out={21.2} x={toS(340, 975)[0]} y={toS(340, 975)[1]}><ExclaimIcon size={130} /></Pop>
      <Pop t={t} at={20.5} out={22.5} x={toS(690, 790)[0]} y={toS(690, 790)[1]}><ThermoIcon size={170} t={t} /></Pop>
      <Pop t={t} at={23.2} out={26.2} x={toS(690, 790)[0]} y={toS(690, 790)[1]}><CrescentIcon size={170} t={t} /></Pop>
      <Pop t={t} at={28.1} out={30.4} x={toS(340, 1000)[0]} y={toS(340, 1000)[1]}><WaterIcon size={190} t={t} /></Pop>

      {/* কলআউট বাবল (এ সময় নিচের ক্যাপশন নেই) */}
      <Bubble
        t={t} from={6.45} to={9.95} box={[80, 220, 920, 330]} tail={[toS(860, 790)[0], toS(860, 790)[1]]}
        parts={[{at: 6.52, text: 'রায়হান,'}, {at: 7.76, text: ' *নামাজের সময়* চলে যাচ্ছে বাবা।'}]}
      />
      <Bubble
        t={t} from={15.6} to={17.2} box={[110, 620, 860, 230]} tail={[toS(330, 1040)[0], toS(330, 1040)[1]]}
        parts={[{at: 15.7, text: 'আর *দুইটা বল* মা।'}]}
      />

      <Captions t={t} />
    </AbsoluteFill>
  );
};
