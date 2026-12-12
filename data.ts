// সব সময় সেকেন্ডে (SRT/অডিও থেকে)।  *শব্দ* = হাইলাইট কিওয়ার্ড
export type Cap = {from: number; to: number; text: string};

const distribute = (start: number, end: number, chunks: string[]): Cap[] => {
  const len = chunks.map((c) => c.replace(/\*/g, '').length);
  const sum = len.reduce((a, b) => a + b, 0);
  let t = start;
  return chunks.map((text, i) => {
    const from = t;
    t += ((end - start) * len[i]) / sum;
    return {from, to: i === chunks.length - 1 ? end + 0.15 : t, text};
  });
};

// শুধু যেসব সময়ে পর্দায় কলআউট বাবল/কার্ড নেই (সাধারণ ন্যারেশন)
export const CAPTIONS: Cap[] = [
  ...distribute(0.16, 2.24, ['বাংলাদেশের দরকার *দুই বলে ছয় রান*।']),
  ...distribute(3.14, 5.82, ['আর ঠিক তখনই বিছানা থেকে', '*অসুস্থ মা* ডাকলেন।']),
  ...distribute(10.32, 14.94, ['সাউথ আফ্রিকার *বোলার*', 'তখন দৌড় শুরু করবে।', 'তাই রায়হান টিভি থেকে', '*চোখই সরাল না।*']),
  ...distribute(17.64, 25.94, [
    'পরের বলে *রান হলো না।*',
    'হতাশ হয়ে পাশে তাকাতেই',
    'রায়হান দেখল',
    '*জ্বরে কাঁপতে থাকা* মা',
    'বিছানায় বসেই',
    '*নামাজে দাঁড়ানোর নিয়ত* করছেন।',
  ]),
  ...distribute(26.64, 30.96, ['*শেষ বলটা* তখনও বাকি।', 'তবু রায়হান নিজেই টিভি বন্ধ করে', '*ওজু* করে এল।']),
];

// কে কখন কথা বলছে (মুখ নড়বে)
export const MOTHER_SPEECH: [number, number][] = [
  [6.52, 7.06],
  [7.76, 9.62],
];
export const RAIHAN_SPEECH: [number, number][] = [[15.7, 16.72]];
export const inRanges = (t: number, r: [number, number][]) => r.some(([a, b]) => t >= a && t <= b);

// সিনের শুরু/শেষ (সেকেন্ড)
export const S7_START = 31.0;
export const S8_START = 37.0;
