import { Source_Sans_3, Source_Serif_4 } from 'next/font/google';
import './globals.css';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

const body = Source_Sans_3({ variable: '--font-body', subsets: ['latin'] });
const heading = Source_Serif_4({ variable: '--font-heading', subsets: ['latin'] });

const title = 'Dr. Amarjeet Singh Chauhan | DEI Agra';
const description = 'Official website of Dr. Amarjeet Singh Chauhan, Lecturer at Dayalbagh Educational Institute, Agra.';

export const metadata = {
  metadataBase: new URL('https://www.amarjeetsinghchauhan.com'),
  title,
  description,
  icons: { icon: '/favicon.ico' },
  robots: 'index, follow',
  verification: { google: 'q74cqb8_1rbbIDl01X6TFZBxOvbAxBpn9_6ueKfCfPM' },
  openGraph: { title, description, type: 'website', images: ['/opengraph-image.png'] },
  twitter: { card: 'summary_large_image', title, description, images: ['/opengraph-image.png'] },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${body.variable} ${heading.variable}`}>
      <body className="flex min-h-screen flex-col">
        <Header />
        <main className="flex-1">{children}</main>
        
      </body>
    </html>
  );
}