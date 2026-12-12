import React from 'react';
import {AbsoluteFill, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {COL, FONT, FPS, OUT, clamp, prog} from '../theme';
import {Marked} from '../components/ui';
import {CheckMark, CrossMark, Hourglass, ReplayBall} from '../components/Icons';
import {S7_START} from '../data';

const Card: React.FC<{at: number; t: number; y: number; h: number; border: string; children: React.ReactNode; shake?: number}> = ({at, t, y, h, border, children, shake = 0}) => {
  const {fps} = useVideoConfig();
  const s = spring({frame: Math.round((t - at) * fps), fps, config: {damping: 12, stiffness: 120}});
  if (t < at) return null;
  return (
    <div
      style={{
        position: 'absolute', left: 90, top: y, width: 900, height: h, background: '#fff', border: `8px solid ${border}`, borderRadius: 56,
        boxShadow: '0 14px 0 rgba(34,34,34,.15)', transform: `translateX(${shake}px) scale(${s})`, opacity: clamp(s, 0, 1),
        display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 18, fontFamily: FONT,
      }}
    >
      {children}
    </div>
  );
};

const Chip: React.FC<{at: number; t: number; bg: string; children: React.ReactNode}> = ({at, t, bg, children}) => {
  const {fps} = useVideoConfig();
  if (t < at) return null;
  const s = spring({frame: Math.round((t - at) * fps), fps, config: {damping: 7, stiffness: 200}});
  return (
    <div style={{background: bg, color: '#fff', fontSize: 62, fontWeight: 700, padding: '10px 44px', display: 'flex', alignItems: 'center', gap: 14, borderRadius: 60, border: `4px solid ${OUT}`, transform: `scale(${s}) rotate(${(1 - s) * -8}deg)`}}>
      {children}
    </div>
  );
};

export const CompareScene: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / FPS + S7_START;
  const fade = prog(t, 30.95, 31.4);
  const k = prog(t, 33.9, 36.4); // বালু পড়া
  const shk = t > 35.4 && t < 35.8 ? Math.sin(f * 2.6) * 10 * (1 - (t - 35.4) / 0.4) : 0;
  return (
    <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 45%, #FFF9EC 0%, #F6E5C3 75%, #E9CF9D 100%)', opacity: fade}}>
      {/* গল্পের শিক্ষা — উপরের পিল-ব্যাজ */}
      <div style={{position: 'absolute', top: 190, left: 0, right: 0, display: 'flex', justifyContent: 'center', opacity: prog(t, 31.3, 31.7)}}>
        <div style={{background: COL.ink, color: COL.yellow, fontFamily: FONT, fontSize: 48, fontWeight: 700, padding: '8px 40px', borderRadius: 40}}>গল্পের শিক্ষা</div>
      </div>

      <Card at={31.7} t={t} y={340} h={560} border={COL.green}>
        <ReplayBall size={250} t={t} />
        <div style={{fontSize: 76, fontWeight: 700, color: COL.ink}}>ম্যাচের <span style={{color: COL.green}}>শেষ বল</span></div>
        <Chip at={33.0} t={t} bg={COL.green}><CheckMark />পরেও দেখা যায়</Chip>
      </Card>

      {t > 33.7 && (
        <div style={{position: 'absolute', top: 925, left: 0, right: 0, display: 'flex', justifyContent: 'center', transform: `scale(${clamp((t - 33.7) / 0.2, 0, 1)})`}}>
          <div style={{background: COL.yellow, border: `5px solid ${OUT}`, borderRadius: 50, fontFamily: FONT, fontSize: 58, fontWeight: 700, padding: '4px 56px', color: COL.ink}}>কিন্তু</div>
        </div>
      )}

      <Card at={34.2} t={t} y={1030} h={560} border={COL.red} shake={shk}>
        <Hourglass size={200} k={k} />
        <div style={{fontSize: 70, fontWeight: 700, color: COL.ink, textAlign: 'center', lineHeight: 1.2}}>
          <Marked text="চলে যাওয়া *নামাজের ওয়াক্ত*" />
        </div>
        <Chip at={35.4} t={t} bg={COL.red}><CrossMark />আর ফিরে আসে না</Chip>
      </Card>
    </AbsoluteFill>
  );
};
