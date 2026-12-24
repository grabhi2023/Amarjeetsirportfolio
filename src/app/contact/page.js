import { FaMapMarkerAlt, FaEnvelope, FaPhoneAlt, FaLinkedin } from 'react-icons/fa';

const contacts = [
  [FaEnvelope, 'Official email', 'amarjeetsinghchauhan@dei.ac.in', 'mailto:amarjeetsinghchauhan@dei.ac.in'],
  [FaEnvelope, 'Personal email', 'amarjeetsinghchauhan96@gmail.com', 'mailto:amarjeetsinghchauhan96@gmail.com'],
  [FaPhoneAlt, 'Phone', '+91 7248132510', 'tel:+917248132510'],
  [FaLinkedin, 'LinkedIn', 'View profile', 'https://www.linkedin.com/in/amarjeet-singh-chauhan-099243130'],
];

const address = '8427+89Q, Agarpur, Arela, Uttar Pradesh 283201, India';
const mapQuery = encodeURIComponent('8427+89Q Agarpur, Arela, Uttar Pradesh 283201');

export default function Contact() {
  return (
    <section className="wrap section">
      <h1 className="title">Contact</h1>
      <p className="mb-8 max-w-2xl leading-relaxed text-slate-600">
        For research collaboration, invited talks and academic queries, please get in touch by email or phone.
      </p>

      <ul className="grid gap-4 sm:grid-cols-2 sm:gap-6">
        {contacts.map(([Icon, label, value, href]) => (
          <li key={label}>
            <a
              href={href}
              target={href.startsWith('http') ? '_blank' : undefined}
              rel="noopener noreferrer"
              className="card flex h-full items-center gap-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-900"
            >
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-blue-950 text-lg text-white">
                <Icon />
              </span>
              <span className="min-w-0">
                <span className="block font-serif text-lg font-bold text-slate-900">{label}</span>
                <span className="block break-all text-sm text-blue-900">{value}</span>
              </span>
            </a>
          </li>
        ))}
      </ul>

      <div className="mt-6 overflow-hidden rounded-xl border border-slate-200 bg-white sm:mt-8 lg:grid lg:grid-cols-[320px_1fr]">
        <div className="p-6">
          <h2 className="flex items-center gap-2 text-lg font-bold">
            <FaMapMarkerAlt className="text-blue-900" /> Address
          </h2>
          <p className="mt-3 leading-relaxed text-slate-600">{address}</p>
          <a href={`https://www.google.com/maps/search/?api=1&query=${mapQuery}`} target="_blank" rel="noopener noreferrer" className="btn mt-5">
            Get directions
          </a>
        </div>
        <iframe
          title="Location map"
          src={`https://www.google.com/maps?q=${mapQuery}&output=embed`}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="h-64 w-full border-0 sm:h-80 lg:h-96"
        />
      </div>
    </section>
  );
}