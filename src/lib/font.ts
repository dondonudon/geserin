import { Plus_Jakarta_Sans } from 'next/font/google';

/**
 * One font instance shared by both root layouts (`/` and `/en`). Defining it
 * here rather than in each layout keeps Next from registering the font twice.
 */
export const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-jakarta',
  display: 'swap',
});
