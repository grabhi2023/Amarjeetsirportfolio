import Hero from '@/components/Hero';

const url = 'https://www.amarjeetsinghchauhan.com/';
const title = 'Dr. Amarjeet Singh Chauhan | Computer Science, DEI Agra';
const description =
  'Lecturer and researcher at DEI Agra working in IoT, AI, drones, embedded systems and cloud computing. View publications, patents and projects.';
const image = '/opengraph-image.png';

export const metadata = {
  title,
  description,
  authors: [{ name: 'Dr. Amarjeet Singh Chauhan' }],
  creator: 'Dr. Amarjeet Singh Chauhan',
  publisher: 'Dayalbagh Educational Institute',
  alternates: { canonical: url },
  openGraph: {
    title,
    description,
    url,
    siteName: 'Dr. Amarjeet Singh Chauhan',
    type: 'website',
    images: [{ url: image, width: 1200, height: 630, alt: title }],
  },
  twitter: {
    card: 'summary_large_image',
    title,
    description,
    images: [image],
    creator: '@amarjeetmentor',
  },
};

export default function Home() {
  return <Hero />;
}