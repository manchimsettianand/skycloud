import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'ORQEVIA | Space-Based Computing Infrastructure',
  description: 'ORQEVIA is researching next-generation computing and data storage infrastructure in orbit.',
  keywords: ['ORQEVIA', 'orbital data centres', 'space computing', 'aerospace infrastructure'],
  openGraph: { title: 'ORQEVIA | The Future of Computing Is Above Us', description: 'Researching the next generation of computing infrastructure in orbit.', images: ['/images/odc1-hero.webp'] },
};
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
