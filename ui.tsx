import React from 'react';
import {spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {COL, FONT, FPS, OUT, clamp} from '../theme';
import {CAPTIONS} from '../data';

/** *হাইলাইট* মার্কআপ → span */
export const Marked: React.FC<{text: string; color?: string}> = ({text, color = COL.red}) => (
  <>
    {text.split('*').map((s, i) =>
      i % 2 ? (
        <span key={i} style={{color, fontWeight: 700}}>{s}</span>
      ) : (
        <span key={i}>{s}</span>
      ),
    )}
  </>
);

/** পপ-আপ র‍্যাপার (অ্যাবসোলিউট, স্ক্রিন কোঅর্ডিনেট, কেন্দ্র বিন্দু) */
export const Pop: React.FC<{
  at: number; // সেকেন্ড (লোকাল ফ্রেম অনুযায়ী যে সময়ের মধ্যে চলছে তার একই ইউনিট)
  out?: number;
  x: number;
  y: number;
  t: number; // বর্তমান সময় (সেকেন্ড)
  rot?: number;
  float?: number;
  children: React.ReactNode;
}> = ({at, out, x, y, t, rot = 0, float = 8, children}) => {
  const {fps} = useVideoConfig();
  if (t < at || (out !== undefined && t > out + 0.4)) return null;
  const sIn = spring({frame: Math.round((t - at) * fps), fps, config: {damping: 9, stiffness: 140}});
  const sOut = out !== undefined && t > out ? clamp(1 - (t - out) / 0.3, 0, 1) : 1;
  const s = sIn * sOut;
  return (
    <div
      style={{
        position: 'absolute',
        left: x,
        top: y + Math.sin(t * 3) * float,
        transform: `translate(-50%,-50%) scale(${s}) rotate(${rot}deg)`,
        opacity: sOut,
      }}
    >
      {children}
    </div>
  );
};

/** স্পিচ কলআউট বাবল */
export const Bubble: React.FC<{
  box: [number, number, number, number]; // x,y,w,h
  tail: [number, number];
  t: number;
  from: number;
  to: number;
  parts: {at: number; text: string}[];
  fs?: number;
  thought?: boolean;
}> = ({box, tail, t, from, to, parts, fs = 68}) => {
  const {fps} = useVideoConfig();
  if (t < from || t > to + 0.3) return null;
  const [x, y, w, h] = box;
  const sIn = spring({frame: Math.round((t - from) * fps), fps, config: {damping: 11, stiffness: 160}});
  const sOut = t > to ? clamp(1 - (t - to) / 0.25, 0, 1) : 1;
  const s = sIn * sOut;
  const bx = clamp(tail[0], x + 90, x + w - 90);
  return (
    <div style={{position: 'absolute', inset: 0, transform: `scale(${s})`, transformOrigin: `${tail[0]}px ${tail[1]}px`, opacity: sOut}}>
      <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0}}>
        <rect x={x} y={y} width={w} height={h} rx={48} fill="#fff" stroke={OUT} strokeWidth={5} />
        <polygon points={`${bx - 38},${y + h - 2} ${tail[0]},${tail[1]} ${bx + 38},${y + h - 2}`} fill="#fff" stroke={OUT} strokeWidth={5} strokeLinejoin="round" />
        <rect x={bx - 34} y={y + h - 8} width={68} height={12} fill="#fff" />
      </svg>
      <div
        style={{
          position: 'absolute', left: x, top: y, width: w, height: h, display: 'flex', alignItems: 'center', justifyContent: 'center',
          textAlign: 'center', padding: '0 40px', boxSizing: 'border-box', fontFamily: FONT, fontSize: fs, fontWeight: 700, lineHeight: 1.35, color: COL.ink,
        }}
      >
        <div>
          {parts.map((p, i) => {
            const o = clamp((t - p.at) / 0.18, 0, 1);
            return <span key={i} style={{opacity: o}}><Marked text={p.text} /></span>;
          })}
        </div>
      </div>
    </div>
  );
};

/** নিচের ভাসমান ক্যাপশন (শুধু যখন কলআউট/কার্ড নেই) */
export const Captions: React.FC<{t: number}> = ({t}) => {
  const idx = CAPTIONS.findIndex((c) => t >= c.from && t < c.to);
  if (idx < 0) return null;
  const c = CAPTIONS[idx];
  const a = clamp((t - c.from) / 0.2, 0, 1);
  const outA = clamp((c.to - t) / 0.12, 0, 1);
  return (
    <div style={{position: 'absolute', left: 0, right: 0, bottom: 300, display: 'flex', justifyContent: 'center', opacity: a * outA, transform: `translateY(${(1 - a) * 28}px)`}}>
      <div style={{background: 'rgba(34,34,34,0.82)', borderRadius: 40, padding: '16px 40px', fontFamily: FONT, fontSize: 60, fontWeight: 500, color: '#fff', maxWidth: 1000, textAlign: 'center', whiteSpace: 'nowrap', boxShadow: '0 6px 0 rgba(0,0,0,.25)'}}>
        <Marked text={c.text} color={COL.yellow} />
      </div>
    </div>
  );
};

export const ff = (frame: number) => frame / FPS;
export {useCurrentFrame};
