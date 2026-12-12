import React from 'react';
import {OUT} from '../theme';

const st = {stroke: OUT, strokeWidth: 4, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const};

export const ClockIcon: React.FC<{size?: number; t: number}> = ({size = 150, t}) => (
  <svg width={size} height={size} viewBox="-60 -60 120 120">
    <g transform={`rotate(${Math.sin(t * 14) * 6})`}>
      <circle r={50} fill="#fff" {...st} />
      {[0, 90, 180, 270].map((a) => <path key={a} d="M0,-44 L0,-37" transform={`rotate(${a})`} {...st} />)}
      <path d="M0,0 L0,-34" transform={`rotate(${t * 360})`} {...st} />
      <path d="M0,0 L0,-22" transform={`rotate(${t * 30})`} {...st} strokeWidth={6} />
      <circle r={4} fill={OUT} />
      <path d="M-44,-34 L-30,-52 M44,-34 L30,-52" stroke="#E63946" strokeWidth={7} strokeLinecap="round" />
    </g>
  </svg>
);

export const ThermoIcon: React.FC<{size?: number; t: number}> = ({size = 150, t}) => {
  const lvl = 36 + Math.sin(t * 4) * 6 + 20;
  return (
    <svg width={size} height={size} viewBox="-60 -60 120 120">
      <rect x={-12} y={-54} width={24} height={84} rx={12} fill="#fff" {...st} />
      <rect x={-5} y={30 - lvl} width={10} height={lvl} fill="#E63946" />
      <circle cy={38} r={20} fill="#E63946" {...st} />
      {[0, 1, 2].map((i) => <path key={i} d={`M24,${-36 + i * 22} L40,${-36 + i * 22}`} {...st} />)}
      <path d="M-44,-20 q-8,-12 0,-24 M-54,-14 q-12,-18 0,-36" fill="none" stroke="#E63946" strokeWidth={4} strokeLinecap="round" opacity={0.7} />
    </svg>
  );
};

export const CrescentIcon: React.FC<{size?: number; t: number}> = ({size = 150, t}) => (
  <svg width={size} height={size} viewBox="-60 -60 120 120">
    <circle r={52} fill="#1F3B4D" {...st} />
    <path d="M12,-34 A34,34 0 1 0 12,34 A26,26 0 1 1 12,-34Z" fill="#FFD23F" {...st} />
    <path d="M26,-8 l4,9 9,1 -7,6 2,9 -8,-5 -8,5 2,-9 -7,-6 9,-1z" fill="#FFD23F" stroke={OUT} strokeWidth={2.5} transform={`rotate(${Math.sin(t * 3) * 12} 26 4)`} />
  </svg>
);

export const ExclaimIcon: React.FC<{size?: number}> = ({size = 120}) => (
  <svg width={size} height={size} viewBox="-60 -60 120 120">
    <circle r={50} fill="#FFD23F" {...st} />
    <path d="M0,-30 L0,8" {...st} strokeWidth={12} />
    <circle cy={30} r={7} fill={OUT} />
  </svg>
);

export const WaterIcon: React.FC<{size?: number; t: number}> = ({size = 170, t}) => (
  <svg width={size} height={size} viewBox="-60 -60 120 120">
    <path d="M-40,-46 L20,-46 Q40,-46 40,-26 L40,-16 L26,-16 L26,-30 L-40,-30Z" fill="#B0BEC5" {...st} />
    <rect x={-48} y={-52} width={14} height={30} rx={5} fill="#90A4AE" {...st} />
    {[0, 1, 2].map((i) => {
      const p = ((t * 1.6 + i / 3) % 1);
      return <path key={i} d={`M${26 - 0},${-10 + p * 60} q-8,12 0,16 q8,-4 0,-16z`} transform={`translate(${(i - 1) * 8},0)`} fill="#6EC6FF" stroke={OUT} strokeWidth={3} opacity={1 - p * 0.6} />;
    })}
    <path d="M-30,50 Q0,36 30,50" fill="none" stroke="#6EC6FF" strokeWidth={6} strokeLinecap="round" />
  </svg>
);

export const BallIcon: React.FC<{size?: number; t?: number}> = ({size = 120, t = 0}) => (
  <svg width={size} height={size} viewBox="-60 -60 120 120">
    <g transform={`rotate(${t * 240})`}>
      <circle r={46} fill="#D62828" {...st} />
      <path d="M-30,-34 Q-8,0 -30,34 M30,-34 Q8,0 30,34" fill="none" stroke="#fff" strokeWidth={4} strokeDasharray="7 6" />
    </g>
  </svg>
);

export const Hourglass: React.FC<{size?: number; k: number}> = ({size = 260, k}) => (
  <svg width={size} height={size} viewBox="-60 -70 120 140">
    <path d="M-34,-56 L34,-56 L34,-44 Q34,-12 6,0 Q34,12 34,44 L34,56 L-34,56 L-34,44 Q-34,12 -6,0 Q-34,-12 -34,-44Z" fill="#E3F2FD" {...st} />
    <clipPath id="hg"><path d="M-30,-52 L30,-52 L30,-44 Q30,-14 4,0 Q30,14 30,44 L30,52 L-30,52 L-30,44 Q-30,14 -4,0 Q-30,-14 -30,-44Z" /></clipPath>
    <g clipPath="url(#hg)">
      <rect x={-30} y={-52 + 52 * k} width={60} height={52 * (1 - k)} fill="#F4A261" />
      <rect x={-30} y={52 - 50 * k} width={60} height={50 * k} fill="#F4A261" />
      {k < 0.98 && <rect x={-1.5} y={0} width={3} height={52} fill="#F4A261" />}
    </g>
    <rect x={-42} y={-66} width={84} height={12} rx={5} fill="#8D5B3A" {...st} />
    <rect x={-42} y={54} width={84} height={12} rx={5} fill="#8D5B3A" {...st} />
  </svg>
);

export const ReplayBall: React.FC<{size?: number; t: number}> = ({size = 260, t}) => (
  <svg width={size} height={size} viewBox="-70 -70 140 140">
    <circle r={34} fill="#D62828" {...st} />
    <path d="M-20,-22 Q-5,0 -20,22 M20,-22 Q5,0 20,22" fill="none" stroke="#fff" strokeWidth={3.5} strokeDasharray="6 5" />
    <g transform={`rotate(${t * 140})`}>
      <path d="M0,-60 A60,60 0 1 1 -52,-30" fill="none" stroke="#2E9E5B" strokeWidth={9} strokeLinecap="round" />
      <path d="M-62,-40 L-50,-24 L-36,-38Z" fill="#2E9E5B" stroke={OUT} strokeWidth={3} strokeLinejoin="round" transform="translate(-4,-2)" />
    </g>
  </svg>
);

export const CheckMark: React.FC<{size?: number; color?: string}> = ({size = 56, color = '#fff'}) => (
  <svg width={size} height={size} viewBox="0 0 40 40"><path d="M7,21 L16,30 L33,10" fill="none" stroke={color} strokeWidth={7} strokeLinecap="round" strokeLinejoin="round" /></svg>
);
export const CrossMark: React.FC<{size?: number; color?: string}> = ({size = 56, color = '#fff'}) => (
  <svg width={size} height={size} viewBox="0 0 40 40"><path d="M9,9 L31,31 M31,9 L9,31" fill="none" stroke={color} strokeWidth={7} strokeLinecap="round" /></svg>
);
