import Image from 'next/image';
import Link from 'next/link';
import { FaLinkedin } from 'react-icons/fa';

import Photo1 from '../../../public/as.jpg';
import Photo2 from '../../../public/aditya.jpg';
import Photo3 from '../../../public/mohit.jpg';
import Photo4 from '../../../public/nitin.jpg';
import Photo5 from '../../../public/amanraj.jpg';
import Photo6 from '../../../public/hariom.jpg';
import Photo7 from '../../../public/Gaurav.jpg';
import Photo8 from '../../../public/mohit1styear.jpg';
import Photo9 from '../../../public/varun.jpg';
import Photo10 from '../../../public/deepakkumar.jpg';
import Photo11 from '../../../public/sumitsharma.jpg';
import Photo12 from '../../../public/aman.jpg';

const teamMembers = [
  { name: 'Dr. Amarjeet Singh Chauhan', role: 'Lecturer | Researcher | AI | IoT | Automation | Swarm Intelligence | UAV, Drones', image: Photo1, linkedin: 'https://www.linkedin.com/in/amarjeet-singh-chauhan-099243130' },
  { name: 'Aditya Vardhan', role: 'Research Scholar', image: Photo2, linkedin: 'https://www.linkedin.com/in/adityavardhan3098/' },
  { name: 'Mohit Yadav', role: 'Research Scholar', image: Photo3, linkedin: 'https://www.linkedin.com/in/mohit-yadav-280233153/' },
  { name: 'Nitin Parmar', role: 'Data Analyst | Internet of Things | Drones Technology', image: Photo4, linkedin: 'https://www.linkedin.com/in/nitin-parmar-da/' },
  { name: 'Aman Raj', role: 'Pursuing a Bachelor’s of Vocational Courses in IoT (Internet of Things)', image: Photo5, linkedin: 'https://linkedin.com/in/aman-raj' },
  { name: 'Hariom Singh', role: 'Pursuing a Bachelor’s of Vocational Courses in IoT (Internet of Things)', image: Photo6, linkedin: 'https://www.linkedin.com/in/hariom-singh-3318532bb/' },
  { name: 'Gaurav Chaudhary', role: 'Data Science, ML, Python, SQL, Data Analytics, Data Visualisation, Power BI, Tableau, Django, Web Development', image: Photo7, linkedin: 'https://www.linkedin.com/in/gaurav-chaudhary-ds/' },
  { name: 'Mohit Sharma', role: 'Pursuing a Bachelor’s of Vocational Courses in IoT (Internet of Things)', image: Photo8, linkedin: 'https://www.linkedin.com/in/mohit-sharma-232780328/' },
  { name: 'Varun Shrivastav', role: 'Ex-Raspberry Pi Engineer', image: Photo9, linkedin: 'https://www.linkedin.com/in/varun-shrivastav-011b1022b/' },
  { name: 'Deepak Kumar', role: 'MERN Stack Developer', image: Photo10, linkedin: 'https://www.linkedin.com/in/deepakkumar182002/' },
  { name: 'Sumit Sharma', role: 'IoT | Arduino | Git | GitHub | Microsoft PowerPoint | Embedded Systems | PowerPoint Animation', image: Photo11, linkedin: 'https://www.linkedin.com/in/sumit-sharma-929167229/' },
  { name: 'Aman Sharma', role: 'Postman API Expert | Internet of Things | Machine Learning | Artificial Intelligence | Backend | Django | Drone Intelligence | Python | Arduino | Embedded Systems', image: Photo12, linkedin: 'https://www.linkedin.com/in/aman-sharma-b83a82222/' },
];

const title = 'Our Team | Dr. Amarjeet Singh Chauhan & Research Scholars';
const description =
  'Meet the research team led by Dr. Amarjeet Singh Chauhan in IoT, AI, Embedded Systems, Drones and Data Science.';
const url = 'https://www.amarjeetsinghchauhan.com/team-member';
const image = 'https://ik.imagekit.io/vtbtnuxcb/Website/team-banner.webp';

export const metadata = {
  title,
  description,
  authors: [{ name: 'Dr. Amarjeet Singh Chauhan' }],
  creator: 'Dr. Amarjeet Singh Chauhan',
  publisher: 'Dr. Amarjeet Singh Chauhan',
  openGraph: {
    title,
    description,
    url,
    siteName: 'Dr. Amarjeet Singh Chauhan',
    type: 'profile',
    images: [{ url: image, width: 1200, height: 630, alt: 'Team led by Dr. Amarjeet Singh Chauhan' }],
  },
  twitter: { card: 'summary_large_image', title, description, images: [image] },
};

export default function OurTeam() {
  const [leader, ...members] = teamMembers;

  const card = (member, size) => (
    <>
      <Image src={member.image} alt={member.name} width={size} height={size} style={{ width: size, height: size }} className="rounded-full border-4 border-slate-100 object-cover" />
      <h3 className="mt-4 text-lg font-bold">{member.name}</h3>
      <p className="mb-4 mt-2 text-sm text-slate-600">{member.role}</p>
      <Link href={member.linkedin} target="_blank" rel="noopener noreferrer" aria-label={`LinkedIn profile of ${member.name}`} className="mt-auto flex items-center gap-2 text-sm font-semibold text-blue-900 hover:underline">
        <FaLinkedin /> LinkedIn
      </Link>
    </>
  );

  return (
    <section className="wrap section">
      <h1 className="title">Our team</h1>
      <div className="card mx-auto mb-8 flex max-w-xl flex-col items-center text-center">
        {card(leader, 140)}
        <p className="mt-3 text-xs font-semibold text-slate-600">Team leader</p>
      </div>
      <ul className="grid gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3 xl:grid-cols-4">
        {members.map((member) => (
          <li key={member.name} className="card flex flex-col items-center text-center">
            {card(member, 100)}
          </li>
        ))}
      </ul>
    </section>
  );
}