import React from 'react';
import {AbsoluteFill, Img, spring, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {COL, FONT, FPS, OUT, clamp, easeIO, prog} from '../theme';
import {Marked} from '../components/ui';
import {BallIcon, CheckMark, CrescentIcon} from '../components/Icons';
import {S8_START} from '../data';

const Pop: React.FC<{at: number; out?: number; t: number; style?: React.CSSProperties; children: React.ReactNode}> = ({at, out, t, style, children}) => {
  const {fps} = useVideoConfig();
  if (t < at) return null;
  const sIn = spring({frame: Math.round((t - at) * fps), fps, config: {damping: 11, stiffness: 140}});
  const o = out !== undefined ? 1 - prog(t, out, out + 0.3) : 1;
  if (o <= 0) return null;
  return <div style={{...style, opacity: o, transform: `${style?.transform ?? ''} scale(${sIn * (0.8 + 0.2 * o)})`}}>{children}</div>;
};

const Row: React.FC<{at: number; out: number; t: number; y: number; img: string; imgW?: number; text: string; border: string}> = ({at, out, t, y, img, imgW = 150, text, border}) => {
  const slide = easeIO(prog(t, out, out + 0.35)) * 1200;
  return (
    <Pop at={at} out={out} t={t} style={{position: 'absolute', left: 90, top: y, width: 900, height: 190, transform: `translateX(${slide}px)`}}>
      <div style={{width: '100%', height: '100%', background: '#fff', border: `7px solid ${border}`, borderRadius: 50, boxShadow: '0 10px 0 rgba(34,34,34,.15)', display: 'flex', alignItems: 'center', gap: 28, padding: '0 32px', boxSizing: 'border-box', fontFamily: FONT}}>
        <Img src={staticFile(img)} style={{width: imgW, height: 150, objectFit: 'contain', flexShrink: 0}} />
        <div style={{fontSize: 58, fontWeight: 700, color: COL.ink, lineHeight: 1.2}}><Marked text={text} /></div>
      </div>
    </Pop>
  );
};

export const CtaScene: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / FPS + S8_START;
  const fade = prog(t, 36.95, 37.35);
  const pulse = 1 + Math.sin(t * 5) * 0.025;
  const hl = t > 40.0; // "নামাজ আগে" হাইলাইট
  const phase1End = 41.7;
  const lk = easeIO(prog(t, 49.3, 49.9));
  const logoSize = 300 + 120 * lk;
  const logoY = 230 + 100 * lk;
  return (
    <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 40%, #F7FBEF 0%, #DDEBD2 70%, #C5DDB8 100%)', opacity: fade}}>
      {/* ধাপ ১: প্রশ্ন কার্ড ও অপশন */}
      <Pop at={37.42} out={phase1End} t={t} style={{position: 'absolute', left: 90, top: 470, width: 900, height: 400}}>
        <div style={{width: '100%', height: '100%', background: '#fff', border: `8px solid ${OUT}`, borderRadius: 56, boxShadow: '0 14px 0 rgba(34,34,34,.18)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 40, boxSizing: 'border-box', fontFamily: FONT, fontSize: 88, fontWeight: 700, textAlign: 'center', lineHeight: 1.3, color: COL.ink}}>
          <div>আপনি হলে কি<br /><Marked text="*আগে করতেন?*" /></div>
        </div>
      </Pop>
      {[
        {x: 90, label: 'ম্যাচ আগে', icon: 'ball', win: false},
        {x: 570, label: 'নামাজ আগে', icon: 'moon', win: true},
      ].map((o) => (
        <Pop key={o.label} at={38.3} out={phase1End} t={t} style={{position: 'absolute', left: o.x, top: 950, width: 420, height: 230}}>
          <div style={{width: '100%', height: '100%', boxSizing: 'border-box', borderRadius: 44, border: `7px solid ${hl && o.win ? COL.green : OUT}`, background: hl && o.win ? '#E3F6E8' : '#fff', opacity: hl && !o.win ? 0.45 : 1, boxShadow: hl && o.win ? `0 0 0 10px rgba(46,158,91,.25)` : '0 8px 0 rgba(34,34,34,.15)', transform: `scale(${hl && o.win ? pulse : 1})`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', fontFamily: FONT, fontWeight: 700, fontSize: 52, color: COL.ink, gap: 6}}>
            <div style={{height: 90}}>{o.icon === 'ball' ? <BallIcon size={90} /> : <CrescentIcon size={90} t={t} />}</div>
            <div style={{display: 'flex', alignItems: 'center', gap: 10}}>{o.label}{hl && o.win && <CheckMark size={46} color={COL.green} />}</div>
          </div>
        </Pop>
      ))}
      <Pop at={39.1} out={phase1End} t={t} style={{position: 'absolute', left: 90, top: 1280, width: 900, height: 190}}>
        <div style={{width: '100%', height: '100%', background: '#fff', border: `7px solid ${COL.red}`, borderRadius: 100, display: 'flex', alignItems: 'center', gap: 24, padding: '0 36px', boxSizing: 'border-box', fontFamily: FONT, boxShadow: '0 10px 0 rgba(34,34,34,.15)'}}>
          <Img src={staticFile('images/comment.png')} style={{width: 140, height: 140, flexShrink: 0}} />
          <div style={{fontSize: 56, fontWeight: 700, color: COL.ink, lineHeight: 1.2}}>কমেন্টে লিখুন:<br /><Marked text="*নামাজ আগে*" color={COL.green} /></div>
        </div>
      </Pop>

      {/* ধাপ ২: CTA */}
      <Pop at={41.95} t={t} style={{position: 'absolute', left: 540 - logoSize / 2, top: logoY, width: logoSize, height: logoSize}}>
        <div style={{width: '100%', height: '100%', transform: `scale(${pulse})`, filter: 'drop-shadow(0 12px 18px rgba(0,0,0,.35))'}}>
          <Img src={staticFile('images/logo.png')} style={{width: '100%', height: '100%'}} />
        </div>
      </Pop>
      <Row at={42.0} out={49.3} t={t} y={580} img="images/like.png" imgW={150} text="ভিডিওটি *লাইক* দিন" border="#1877F2" />
      <Row at={43.4} out={49.3} t={t} y={810} img="images/share.png" imgW={150} text="প্রিয়জনকে *শেয়ার* করুন" border="#C13DB3" />
      <Row at={45.5} out={49.3} t={t} y={1040} img="images/fb.png" imgW={150} text="Facebook পেজ *ফলো* করুন" border="#1877F2" />
      <Row at={47.5} out={49.3} t={t} y={1270} img="images/yt.png" imgW={190} text="YouTube *সাবস্ক্রাইব* করুন" border="#FF0000" />

      {/* ফিনালে */}
      <Pop at={49.4} t={t} style={{position: 'absolute', left: 150, top: 1000, width: 780}}>
        <Img src={staticFile('images/subscribe.png')} style={{width: 780, transform: `scale(${pulse})`}} />
      </Pop>
      <Pop at={50.2} t={t} style={{position: 'absolute', left: 0, right: 0, top: 1600, display: 'flex', justifyContent: 'center'}}>
        <div style={{fontFamily: FONT, fontSize: 96, fontWeight: 700, color: COL.ink, background: '#fff', border: `7px solid ${OUT}`, borderRadius: 70, padding: '6px 60px', boxShadow: '0 10px 0 rgba(34,34,34,.2)'}}>আল্লাহ হাফেজ।</div>
      </Pop>
    </AbsoluteFill>
  );
};
