import './globals.css';
import Link from 'next/link';
import { Newsreader, Instrument_Sans } from 'next/font/google';
const serif = Newsreader({ subsets:['latin'], variable:'--serif', style:['normal','italic'] });
const sans = Instrument_Sans({ subsets:['latin'], variable:'--sans' });

export const metadata = { title:'NurseTunza: skilled nurses at home', description:'Find a nurse for critical, palliative or general care at home.' };
export const viewport = { width: 'device-width', initialScale: 1 };

export default function Layout({ children }) {
  return (
    <html lang="en" className={`${serif.variable} ${sans.variable}`}>
      <body>
        <header className="top">
          <Link href="/" className="logo">NurseTunza</Link>
          <nav>
            <Link href="/nurses" className="btn ghost">Browse nurses</Link>
            <Link href="/join" className="btn ghost">I’m a nurse</Link>
          </nav>
        </header>
        <main>{children}</main>
        <footer>
          NurseTunza connects families with licensed nurses. In an emergency, call 999 or 112.
          Questions? Call <a href="tel:0702776546">0702776546</a>.
        </footer>
      </body>
    </html>
  );
}