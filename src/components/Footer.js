import { FaEnvelope, FaLinkedin, FaPhoneAlt } from 'react-icons/fa';

const contacts = [
  [FaEnvelope, 'amarjeetsinghchauhan96@gmail.com', 'mailto:amarjeetsinghchauhan96@gmail.com'],
  [FaEnvelope, 'amarjeetsinghchauhan@dei.ac.in', 'mailto:amarjeetsinghchauhan@dei.ac.in'],
  [FaLinkedin, 'LinkedIn profile', 'https://www.linkedin.com/in/amarjeet-singh-chauhan-099243130'],
  [FaPhoneAlt, '+91 7248132510', 'tel:+917248132510'],
];

export default function Footer() {
  return (
    <footer className="bg-blue-950 text-blue-100">
      <div className="wrap py-10">
        <p className="font-serif text-lg font-bold text-white">Dr. Amarjeet Singh Chauhan</p>
        <ul className="mt-4 grid gap-3 text-sm sm:grid-cols-2 lg:grid-cols-4">
          {contacts.map(([Icon, text, href]) => (
            <li key={href}>
              <a href={href} target={href.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer" className="flex items-center gap-3 break-all hover:text-white hover:underline">
                <Icon className="shrink-0" />
                {text}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}