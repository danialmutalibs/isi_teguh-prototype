import type { Metadata } from 'next';
import './globals.css';
export const metadata: Metadata = { title: 'ISI TEGUH AI-BOS', description: 'AI Business Operating System prototype for ISI TEGUH Resources' };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
