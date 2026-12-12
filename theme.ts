import {loadFont} from '@remotion/google-fonts/HindSiliguri';

// লোকাল টেস্টে (ফন্ট ডাউনলোড ছাড়া) REMOTION_SKIP_FONT=1 দেওয়া যায়
export const FONT: string = process.env.REMOTION_SKIP_FONT
  ? 'Hind Siliguri'
  : loadFont('normal', {weights: ['500', '700'], subsets: ['bengali', 'latin']}).fontFamily;

export const FPS = 30;
export const W = 1080;
export const H = 1920;
export const TOTAL_FRAMES = 1537; // 51.226s * 30

export const OUT = '#222222';
export const SW = 3;

export const COL = {
  red: '#E63946',
  green: '#2E9E5B',
  yellow: '#FFD23F',
  ink: '#222222',
  cream: '#FFF7E8',
};

export const sec = (s: number) => Math.round(s * FPS);
export const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));
export const lerp = (a: number, b: number, t: number) => a + (b - a) * clamp(t, 0, 1);
/** t সেকেন্ডে a→b, এর মধ্যে ০..১ প্রগ্রেস */
export const prog = (t: number, a: number, b: number) => clamp((t - a) / (b - a), 0, 1);
export const easeIO = (x: number) => (x < 0.5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2);
