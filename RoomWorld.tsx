import React from 'react';
import {FONT, OUT, SW, prog, clamp} from '../theme';

const st = {stroke: OUT, strokeWidth: SW, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const};

/** ঘরের পেছনের অংশ: দেয়াল, মেঝে, জানালা, ছবি, টিভি-ক্যাবিনেট, বিছানার পেছন, পাউফ */
export const RoomBack: React.FC = () => (
  <g>
    <defs>
      <linearGradient id="wall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#FFF1D6" /><stop offset="1" stopColor="#F9DDB0" /></linearGradient>
      <linearGradient id="floor" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#D2A06E" /><stop offset="1" stopColor="#B98153" /></linearGradient>
    </defs>
    <rect x={-400} y={-200} width={1900} height={1400} fill="url(#wall)" />
    <rect x={-400} y={1180} width={1900} height={1000} fill="url(#floor)" />
    {[1260, 1360, 1480, 1620, 1780].map((y) => <path key={y} d={`M-400,${y} L1500,${y}`} stroke="#A56F45" strokeWidth={3} opacity={0.5} />)}
    <rect x={-400} y={1160} width={1900} height={30} fill="#B88A5E" {...st} />
    {/* জানালা */}
    <rect x={120} y={220} width={280} height={340} rx={12} fill="#BDE3FF" {...st} />
    <circle cx={330} cy={310} r={36} fill="#FFD966" stroke={OUT} strokeWidth={3} />
    <path d="M170,430 q10,-34 46,-26 q10,-26 50,-10 q36,-6 36,36z" fill="#fff" stroke={OUT} strokeWidth={3} />
    <path d="M260,220 L260,560 M120,390 L400,390" stroke={OUT} strokeWidth={SW + 2} />
    <path d="M100,205 q60,110 20,360 L80,560 L80,205Z" fill="#E57373" {...st} />
    <path d="M420,205 q-60,110 -20,360 L440,560 L440,205Z" fill="#E57373" {...st} />
    <rect x={104} y={556} width={312} height={24} rx={6} fill="#B88A5E" {...st} />
    {/* ছবির ফ্রেম */}
    <rect x={650} y={250} width={170} height={170} rx={10} fill="#8D5B3A" {...st} />
    <rect x={664} y={264} width={142} height={142} rx={4} fill="#FFF8E7" stroke={OUT} strokeWidth={2.5} />
    <path d="M748,290 A38,38 0 1 0 748,380 A30,30 0 1 1 748,290Z" fill="#E0A100" stroke={OUT} strokeWidth={2.5} />
    {/* টিভি ক্যাবিনেট */}
    <rect x={70} y={930} width={540} height={250} rx={16} fill="#8D5B3A" {...st} />
    <rect x={92} y={956} width={240} height={198} rx={10} fill="#A06B45" stroke={OUT} strokeWidth={2.5} />
    <rect x={348} y={956} width={240} height={198} rx={10} fill="#A06B45" stroke={OUT} strokeWidth={2.5} />
    <circle cx={314} cy={1056} r={8} fill="#F4D58D" stroke={OUT} strokeWidth={2} />
    <circle cx={366} cy={1056} r={8} fill="#F4D58D" stroke={OUT} strokeWidth={2} />
    {/* বিছানার হেডবোর্ড */}
    <rect x={690} y={760} width={440} height={480} rx={36} fill="#7B4B2A" {...st} />
    <rect x={716} y={790} width={390} height={200} rx={24} fill="#946036" stroke={OUT} strokeWidth={2.5} />
    <rect x={770} y={925} width={220} height={130} rx={40} fill="#FFFFFF" {...st} />
    {/* পাউফ ও কার্পেট */}
    <ellipse cx={330} cy={1545} rx={270} ry={50} fill="#7BAF8A" stroke={OUT} strokeWidth={SW} />
    <rect x={232} y={1420} width={196} height={118} rx={44} fill="#F4A261" {...st} />
  </g>
);

/** বিছানার সামনের অংশ (মা-এর শরীরের নিচের অংশ ঢাকে) */
export const BedFront: React.FC = () => (
  <g>
    <path d="M626,1160 Q630,1140 700,1140 L1130,1140 L1130,1360 L626,1360Z" fill="#F2C879" {...st} />
    {[700, 790, 880, 970, 1060].map((x) => <path key={x} d={`M${x},1150 L${x},1352`} stroke="#E9A94B" strokeWidth={26} opacity={0.65} />)}
    <path d="M626,1160 Q630,1136 700,1136 L1130,1136 L1130,1190 L626,1190Z" fill="#FFF3D6" {...st} />
    <rect x={620} y={1350} width={520} height={92} rx={16} fill="#7B4B2A" {...st} />
    <rect x={640} y={1436} width={36} height={50} fill="#5E3A21" {...st} />
    <ellipse cx={880} cy={1495} rx={270} ry={20} fill="#000" opacity={0.15} />
  </g>
);

const Fig: React.FC<{x: number; y: number; s: number; run: number; body: string; head: string; armUp?: number}> = ({x, y, s, run, body, head, armUp = 0}) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <path d={`M-4,0 L${Math.sin(run) * 12},22 M4,0 L${-Math.sin(run) * 12},22`} stroke="#222" strokeWidth={5} strokeLinecap="round" />
    <rect x={-9} y={-28} width={18} height={30} rx={6} fill={body} stroke="#222" strokeWidth={2} />
    <path d={`M8,-22 L${14 + Math.cos(armUp) * 12},${-22 + Math.sin(armUp) * -22}`} stroke="#F2C29B" strokeWidth={5} strokeLinecap="round" />
    <circle cy={-38} r={10} fill={head} stroke="#222" strokeWidth={2} />
  </g>
);

/** টিভি + ক্রিকেট ম্যাচ।  t = সেকেন্ড, offT = বন্ধ হওয়ার পর সেকেন্ড (নেগেটিভ = চালু) */
export const TV: React.FC<{t: number; offT: number}> = ({t, offT}) => {
  const on = offT < 0;
  const collapse = prog(offT, 0, 0.22);
  const scoreTxt = t < 17.7 ? '২ বলে ৬ রান' : '১ বলে ৬ রান';
  // বোলার: ১০.৩-১২ দাঁড়িয়ে, ১২-১৬.৯ ধীরে দৌড়, ১৬.৯ ডেলিভারি
  const run = prog(t, 12, 16.9);
  const by = 702 + run * 52;
  const bs = 0.7 + run * 0.35;
  const releaseK = prog(t, 16.9, 17.5);
  const ballY = lerpN(by - 22, 872, releaseK);
  const miss = prog(t, 17.45, 17.9);
  const batSwing = t > 17.3 && t < 17.9 ? Math.sin(prog(t, 17.3, 17.9) * Math.PI) * 70 : 0;
  const ballShow = t >= 16.9 && t < 18.2;
  const ballYY = t > 17.55 ? lerpN(872, 920, prog(t, 17.55, 17.9)) : ballY;
  return (
    <g>
      <rect x={100} y={640} width={460} height={290} rx={20} fill="#2B2B2B" {...st} />
      <clipPath id="scr"><rect x={114} y={654} width={432} height={252} rx={10} /></clipPath>
      <g clipPath="url(#scr)">
        <rect x={114} y={654} width={432} height={252} fill="#111" />
        {on || collapse < 1 ? (
          <g transform={`translate(330,780) scale(1,${1 - collapse * 0.97}) translate(-330,-780)`} opacity={1 - prog(offT, 0.2, 0.3)}>
            <rect x={114} y={654} width={432} height={252} fill="#43A047" />
            <rect x={114} y={654} width={432} height={52} fill="#2E4A8C" />
            {Array.from({length: 18}).map((_, i) => (
              <circle key={i} cx={130 + i * 24} cy={676 + ((i * 7) % 3) * 9 + Math.sin(t * 6 + i) * 1.5} r={5} fill={['#FFD23F', '#fff', '#FF8A80'][i % 3]} />
            ))}
            <polygon points="300,706 360,706 424,906 236,906" fill="#D8B77A" />
            <path d="M322,710 v16 M330,710 v16 M338,710 v16" stroke="#fff" strokeWidth={2.5} />
            <path d="M310,858 v36 M330,858 v36 M350,858 v36" stroke="#fff" strokeWidth={4} />
            {/* বোলার */}
            <Fig x={318} y={by} s={bs} run={run > 0 && run < 1 ? t * 14 : 0} body="#2E7D32" head="#F2C29B" armUp={t > 16.7 ? (t - 16.7) * 14 : 0} />
            {/* ব্যাটসম্যান */}
            <g transform={`translate(346,890)`}>
              <path d="M-4,0 L-6,22 M4,0 L6,22" stroke="#222" strokeWidth={6} strokeLinecap="round" />
              <rect x={-12} y={-38} width={24} height={40} rx={8} fill="#0B6E4F" stroke="#222" strokeWidth={2.5} />
              <circle cy={-50} r={13} fill="#F2C29B" stroke="#222" strokeWidth={2.5} />
              <path d="M-14,-52 A14,14 0 0 1 14,-52Z" fill="#1565C0" stroke="#222" strokeWidth={2} />
              <g transform={`rotate(${-20 + batSwing} -8 -20)`}>
                <rect x={-16} y={-28} width={7} height={56} rx={3} fill="#C99A5B" stroke="#222" strokeWidth={2} />
              </g>
            </g>
            {ballShow && <circle cx={330 + miss * 8} cy={ballYY} r={5 + releaseK * 4} fill="#fff" stroke="#999" strokeWidth={1.5} />}
            {/* স্কোরবার */}
            <rect x={114} y={654} width={432} height={36} fill="#1B2A41" opacity={0.93} />
            <rect x={120} y={659} width={56} height={26} rx={6} fill="#0B6E4F" />
            <text x={148} y={679} fontFamily="sans-serif" fontSize={17} fontWeight={700} fill="#fff" textAnchor="middle">BAN</text>
            <text x={330} y={681} fontFamily={FONT} fontSize={24} fontWeight={700} fill="#FFD23F" textAnchor="middle">{scoreTxt}</text>
            <circle cx={514} cy={672} r={6} fill="#E63946" opacity={Math.sin(t * 6) > 0 ? 1 : 0.35} />
            <text x={526} y={678} fontFamily="sans-serif" fontSize={13} fontWeight={700} fill="#fff" textAnchor="middle" />
          </g>
        ) : null}
        {!on && collapse >= 1 && <rect x={114} y={654} width={432} height={252} fill="#161616" />}
        {on && <polygon points="114,654 240,654 150,906 114,906" fill="#fff" opacity={0.07} />}
      </g>
      <circle cx={532} cy={922} r={4} fill={on ? '#E63946' : '#555'} />
    </g>
  );
};

const lerpN = (a: number, b: number, k: number) => a + (b - a) * clamp(k, 0, 1);
