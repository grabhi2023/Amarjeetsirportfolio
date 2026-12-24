'use client';

import Link from 'next/link';
import { useState } from 'react';
import { usePathname } from 'next/navigation';
import { Menu, X } from 'lucide-react';

const links = [
  ['/', 'Home'],
  ['/skills', 'Skills'],
  ['/projects', 'Projects'],
  ['/patents', 'Patents'],
  ['/book', 'Publications'],
  ['/AchievementsRecognitions', 'Achievements'],
  ['/gallery', 'Gallery'],
  ['/team-member', 'Team'],
  ['/contact', 'Contact'],
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  const items = links.map(([href, label]) => (
    <li key={href}>
      <Link
        href={href}
        onClick={() => setOpen(false)}
        aria-current={pathname === href ? 'page' : undefined}
        className={`block border-b-2 py-2 text-sm font-semibold ${pathname === href ? 'border-white text-white' : 'border-transparent text-blue-200 hover:text-white'}`}
      >
        {label}
      </Link>
    </li>
  ));

  return (
    <>
      <header className="bg-blue-950 text-center text-white">
        <div className="wrap py-4">
          <p className="font-serif text-2xl font-bold sm:text-4xl">Dr. Amarjeet Singh Chauhan</p>
          <p className="mt-1 text-sm text-blue-200">Ph.D. (CS) | M.Tech. (CS) | B.Tech. (CS)</p>
          <p className="mt-1 text-sm">Lecturer, Department of Physics and Computer Science</p>
          <p className="text-xs text-blue-200 sm:text-sm">Faculty of Science, Dayalbagh Educational Institute (Deemed University), Agra</p>
        </div>
      </header>
      <nav className="sticky top-0 z-50 border-t border-white/10 bg-blue-950 shadow-md">
        <div className="wrap">
          <ul className="hidden h-14 items-center justify-center gap-7 lg:flex">{items}</ul>
          <div className="flex h-14 items-center justify-between text-white lg:hidden">
            <span className="text-sm font-semibold">Menu</span>
            <button onClick={() => setOpen(!open)} aria-label="Toggle menu" aria-expanded={open} className="p-2">
              {open ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
          {open && <ul className="grid grid-cols-2 gap-x-6 pb-4 lg:hidden">{items}</ul>}
        </div>
      </nav>
    </>
  );
}