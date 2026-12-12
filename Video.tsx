import React from 'react';
import {AbsoluteFill, Audio, Sequence, staticFile} from 'remotion';
import {RoomScene} from './scenes/RoomScene';
import {CompareScene} from './scenes/CompareScene';
import {CtaScene} from './scenes/CtaScene';
import {TOTAL_FRAMES, sec} from './theme';
import {S7_START, S8_START} from './data';

export const Video: React.FC = () => (
  <AbsoluteFill style={{background: '#000'}}>
    <Audio src={staticFile('voice.mp3')} volume={1} />
    {/* সিন ১–৬: ঘর (০:০০–৩১.৫) */}
    <Sequence from={0} durationInFrames={sec(31.5)} name="Scenes 1-6 Room"><RoomScene /></Sequence>
    {/* সিন ৭: তুলনা কার্ড */}
    <Sequence from={sec(S7_START)} durationInFrames={sec(S8_START) + 12 - sec(S7_START)} name="Scene 7 Compare"><CompareScene /></Sequence>
    {/* সিন ৮: প্রশ্ন + CTA */}
    <Sequence from={sec(S8_START)} durationInFrames={TOTAL_FRAMES - sec(S8_START)} name="Scene 8 CTA"><CtaScene /></Sequence>
  </AbsoluteFill>
);
