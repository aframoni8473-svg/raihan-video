import React from 'react';
import {useCurrentFrame} from 'remotion';
import {OUT, SW} from '../theme';

export type Expr = 'happy' | 'excited' | 'sad' | 'worry' | 'shock' | 'tired' | 'focus' | 'neutral' | 'pray';
export type Arm = {a: number; len?: number};

export type CharProps = {
  kind: 'raihan' | 'mother';
  x: number;
  feetY: number;
  scale?: number;
  expr: Expr;
  mouth?: 0 | 1 | 2; // 0 বন্ধ(এক্সপ্রেশন অনুযায়ী), 1 ছোট খোলা, 2 বড় খোলা
  look?: [number, number];
  armL?: Arm;
  armR?: Arm;
  standT?: number; // 0 বসা .. 1 দাঁড়ানো
  legSit?: number;
  walk?: number; // হাঁটার ফেজ (0 = থেমে)
  tremble?: number;
  tears?: boolean;
  sweat?: boolean;
  fever?: boolean;
  wet?: boolean;
  eyesClosed?: boolean;
  holdL?: React.ReactNode;
  seed?: number;
};

const SKIN = {raihan: '#F2C29B', mother: '#EDB88C'};
const st = {stroke: OUT, strokeWidth: SW, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const};

const Face: React.FC<{p: CharProps; blink: boolean; f: number}> = ({p, blink, f}) => {
  const skin = SKIN[p.kind];
  const [lx, ly] = p.look ?? [0, 0];
  const e = p.expr;
  const closed = blink || p.eyesClosed;
  const eyeR = e === 'shock' ? 1.15 : e === 'focus' ? 1.05 : 1;
  const eye = (sx: number) => {
    const cx = sx * 30;
    return (
      <g key={sx}>
        {closed ? (
          <path d={`M${cx - 16},-4 Q${cx},8 ${cx + 16},-4`} fill="none" {...st} />
        ) : (
          <>
            <ellipse cx={cx} cy={-6} rx={17 * eyeR} ry={20 * eyeR} fill="#fff" {...st} />
            <circle cx={cx + lx * 7} cy={-6 + ly * 8} r={e === 'shock' ? 6 : 9} fill="#222" />
            <circle cx={cx + lx * 7 + 3} cy={-9 + ly * 8} r={2.5} fill="#fff" />
            {e === 'tired' && (
              <>
                <path d={`M${cx - 17},-6 A17,20 0 0 1 ${cx + 17},-6 Z`} fill={skin} {...st} />
              </>
            )}
          </>
        )}
      </g>
    );
  };
  // ভ্রু
  const brow = (sx: number) => {
    const cx = sx * 30;
    const pt = (dx: number, y: number) => `${cx + dx},${y}`;
    let d = `M${pt(-14, -38)} L${pt(14, -38)}`;
    if (e === 'happy' || e === 'excited' || e === 'pray') d = `M${pt(-14, -36)} Q${pt(0, -48)} ${pt(14, -36)}`;
    if (e === 'sad' || e === 'worry') {
      const o = cx + 14 * sx; // বাইরের প্রান্ত নিচে
      const i = cx - 14 * sx; // ভেতরের প্রান্ত উপরে
      d = `M${o},-32 L${i},-46`;
    }
    if (e === 'tired') {
      const o = cx + 14 * sx;
      const i = cx - 14 * sx;
      d = `M${o},-30 L${i},-38`;
    }
    if (e === 'focus') {
      const o = cx + 14 * sx;
      const i = cx - 14 * sx;
      d = `M${o},-42 L${i},-33`;
    }
    if (e === 'shock') d = `M${pt(-14, -52)} Q${pt(0, -62)} ${pt(14, -52)}`;
    return <path key={sx} d={d} fill="none" stroke={OUT} strokeWidth={5} strokeLinecap="round" />;
  };
  // মুখ
  let mouth: React.ReactNode;
  if (p.mouth === 1) mouth = <ellipse cx={0} cy={44} rx={13} ry={9} fill="#7B1E2A" {...st} />;
  else if (p.mouth === 2)
    mouth = (
      <>
        <ellipse cx={0} cy={46} rx={19} ry={17} fill="#7B1E2A" {...st} />
        <ellipse cx={0} cy={54} rx={10} ry={6} fill="#E8737F" />
      </>
    );
  else {
    const m: Record<Expr, React.ReactNode> = {
      happy: <path d="M-24,36 Q0,60 24,36" fill="none" {...st} />,
      excited: <path d="M-27,32 Q0,72 27,32 Z" fill="#8B1E2D" {...st} />,
      sad: <path d="M-20,52 Q0,34 20,52" fill="none" {...st} />,
      worry: <path d="M-18,48 Q-6,40 0,48 Q6,56 18,46" fill="none" {...st} />,
      shock: <ellipse cx={0} cy={48} rx={11} ry={15} fill="#7B1E2A" {...st} />,
      neutral: <path d="M-14,44 L14,44" fill="none" {...st} />,
      focus: <path d="M-12,46 L12,46" fill="none" {...st} />,
      tired: <path d="M-14,50 Q0,44 14,50" fill="none" {...st} />,
      pray: <path d="M-14,44 Q0,53 14,44" fill="none" {...st} />,
    };
    mouth = m[e];
  }
  return (
    <g transform="translate(0,-95)">
      {(p.fever || p.kind === 'mother') && <><circle cx={-46} cy={20} r={14} fill="#FF6B6B" opacity={p.fever ? 0.55 : 0.25} /><circle cx={46} cy={20} r={14} fill="#FF6B6B" opacity={p.fever ? 0.55 : 0.25} /></>}
      {!p.fever && p.kind === 'raihan' && <><circle cx={-46} cy={20} r={12} fill="#FF9A8B" opacity={0.3} /><circle cx={46} cy={20} r={12} fill="#FF9A8B" opacity={0.3} /></>}
      {eye(-1)}
      {eye(1)}
      {brow(-1)}
      {brow(1)}
      <path d="M0,14 Q-6,24 0,26" fill="none" stroke="#B9774F" strokeWidth={3} strokeLinecap="round" />
      {mouth}
      {p.tears && (
        <>
          {[-1, 1].map((s) => {
            const ph = ((f + (s > 0 ? 10 : 0)) % 36) / 36;
            return (
              <g key={s}>
                <path d={`M${s * 30},14 L${s * 34},${14 + 50 * ph}`} stroke="#6EC6FF" strokeWidth={5} strokeLinecap="round" opacity={0.8} />
                <path d={`M${s * 34},${24 + 50 * ph} q-7,12 0,16 q7,-4 0,-16z`} fill="#6EC6FF" stroke={OUT} strokeWidth={2} />
              </g>
            );
          })}
        </>
      )}
      {p.sweat && <path d={`M62,${-44 + ((f % 40) / 40) * 20} q-9,16 0,22 q9,-6 0,-22z`} fill="#BDE7FF" stroke={OUT} strokeWidth={2.5} />}
      {p.wet && (
        <>
          {[[-48, -60], [-20, -80], [30, -76], [52, -50], [-56, 10], [58, 12], [0, 70]].map(([dx, dy], i) => (
            <path key={i} d={`M${dx},${dy + ((f / 2 + i * 7) % 14)} q-5,8 0,11 q5,-3 0,-11z`} fill="#8FD3FF" stroke="#3A9AD9" strokeWidth={1.5} />
          ))}
        </>
      )}
    </g>
  );
};

const ArmShape: React.FC<{a: number; len: number; sleeve: string; sleeveLen: number; skin: string; hold?: React.ReactNode}> = ({a, len, sleeve, sleeveLen, skin, hold}) => (
  <g transform={`rotate(${a})`}>
    <rect x={-20} y={-6} width={40} height={len + 10} rx={20} fill={skin} {...st} />
    <rect x={-23} y={-8} width={46} height={sleeveLen} rx={22} fill={sleeve} {...st} />
    <circle cx={0} cy={len} r={23} fill={skin} {...st} />
    {hold && <g transform={`translate(0,${len})`}>{hold}</g>}
  </g>
);

export const Character: React.FC<CharProps> = (p) => {
  const f = useCurrentFrame();
  const m = p.kind === 'mother';
  const skin = SKIN[p.kind];
  const sc = p.scale ?? 1;
  const standT = p.standT ?? 0;
  const legSit = p.legSit ?? 100;
  const L = legSit + (190 - legSit) * standT;
  const idle = Math.sin((f + (p.seed ?? 0)) / 14) * 3;
  const tr = p.tremble ?? 0;
  const jx = tr ? Math.sin(f * 1.9) * tr : 0;
  const jy = tr ? Math.cos(f * 2.7) * tr * 0.6 : 0;
  const blink = (f + (p.seed ?? 0) * 7) % 96 < 4;
  const ph = p.walk ?? 0;
  const bob = ph ? -Math.abs(Math.sin(ph)) * 8 : 0;
  const swing = ph ? Math.sin(ph) * 26 : 0;
  const armL = p.armL ?? {a: 8};
  const armR = p.armR ?? {a: -8};
  const clipId = `clip-${p.kind}`;
  const torsoH = m ? 250 : 220;
  const sleeveCol = m ? '#A9ADB1' : '#2E9E5B';
  const legCol = m ? '#BFE0F5' : '#2B2B2B';
  return (
    <g transform={`translate(${p.x + jx},${p.feetY + idle * 0.5 + bob + jy}) scale(${sc}) translate(0,${-(215 + L)})`}>
      {/* পা */}
      {[-1, 1].map((s) => (
        <g key={s} transform={`translate(${s * 32},205) rotate(${s * swing})`}>
          <rect x={-27} y={-10} width={54} height={L + 10} rx={26} fill={legCol} {...st} />
          <ellipse cx={0} cy={L + 2} rx={36} ry={14} fill={m ? '#8D6E63' : '#555'} {...st} />
        </g>
      ))}
      {/* শরীর */}
      <clipPath id={clipId}>
        <rect x={-68} y={-5} width={136} height={torsoH} rx={36} />
      </clipPath>
      <rect x={-68} y={-5} width={136} height={torsoH} rx={36} fill={m ? '#9FD3F2' : '#E63946'} {...st} />
      {!m && (
        <g clipPath={`url(#${clipId})`}>
          <rect x={-70} y={170} width={140} height={50} fill="#2E9E5B" />
          <path d="M-70,170 L70,170" stroke={OUT} strokeWidth={SW} />
        </g>
      )}
      {m && (
        <g>
          <path d="M-70,14 C-70,-10 -30,-14 0,-8 C30,-14 70,-10 70,14 L78,140 C40,160 -40,160 -78,140 Z" fill="#A9ADB1" {...st} />
          <path d="M-22,-8 L0,60 L22,-8" fill="#9FD3F2" {...st} />
        </g>
      )}
      {!m && <path d="M-26,-5 Q0,26 26,-5" fill="#2E9E5B" {...st} />}
      {/* হাত */}
      <g transform="translate(-62,24)">
        <ArmShape a={armL.a + Math.sin((f + (p.seed ?? 0)) / 20) * 2} len={armL.len ?? 150} sleeve={sleeveCol} sleeveLen={m ? (armL.len ?? 150) - 22 : 62} skin={skin} hold={p.holdL} />
      </g>
      <g transform="translate(62,24)">
        <ArmShape a={armR.a - Math.sin((f + (p.seed ?? 0)) / 20) * 2} len={armR.len ?? 150} sleeve={sleeveCol} sleeveLen={m ? (armR.len ?? 150) - 22 : 62} skin={skin} />
      </g>
      {/* ওড়না পেছনের অংশ (মা) */}
      {m && <path d="M-92,-100 C-112,-30 -108,36 -74,58 L74,58 C108,36 112,-30 92,-100 Z" fill="#FFFFFF" {...st} />}
      {m && <path d="M-60,40 C-30,64 30,64 60,40 L66,70 C30,84 -30,84 -66,70 Z" fill="#FFFFFF" {...st} />}
      {/* ঘাড় ও মাথা */}
      <rect x={-18} y={-30} width={36} height={40} fill={skin} {...st} />
      <circle cx={-77} cy={-92} r={14} fill={skin} {...st} />
      <circle cx={77} cy={-92} r={14} fill={skin} {...st} />
      <ellipse cx={0} cy={-95} rx={77} ry={85} fill={skin} {...st} />
      <Face p={p} blink={blink} f={f} />
      {/* চুল / ওড়না */}
      {!m && (
        <path d="M-79,-100 C-88,-184 -30,-190 0,-185 C30,-190 88,-184 79,-100 C66,-130 40,-148 0,-144 C-40,-148 -66,-130 -79,-100 Z" fill="#1A1A1A" {...st} />
      )}
      {m && (
        <path d="M-96,-92 C-104,-206 104,-206 96,-92 C90,-138 56,-158 0,-158 C-56,-158 -90,-138 -96,-92 Z" fill="#FFFFFF" {...st} />
      )}
    </g>
  );
};
