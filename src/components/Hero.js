'use client';

import Image from 'next/image';
import Link from 'next/link';
import { FaBookOpen, FaBrain, FaRobot, FaNetworkWired, FaCogs, FaMicrochip, FaProjectDiagram } from 'react-icons/fa';
import photo from '../../public/as.jpg';

const expertise = [
  [FaBrain, 'Swarm Intelligence'],
  [FaProjectDiagram, 'Evolutionary Algorithms'],
  [FaCogs, 'Real-Time Systems'],
  [FaBookOpen, 'Optimization Techniques'],
  [FaMicrochip, 'Embedded Systems'],
  [FaRobot, 'Artificial Intelligence'],
  [FaNetworkWired, 'IoT Applications'],
];

const about = [
  'I am a dedicated academician and researcher with a Ph.D. in Computer Science, specializing in Resource Allocation in IoT Cloud Environments using Swarm Optimization, and over five years of teaching experience at both undergraduate and postgraduate levels.',
  'As a multidisciplinary researcher, my interests lie in the Internet of Things (IoT), Drone Technologies, AI-Driven Agriculture, Embedded Systems, and Cloud Computing. I have authored multiple publications in reputed conferences, journals, and book chapters with international publishers such as Springer, Wiley, and CRC Press. I have also filed and been granted over 10 national and international patents.',
  'As a faculty member at DEI, I have independently taught a wide range of subjects, including Big Data Technologies, Cognitive Robotics, Applied Machine Learning, Cloud Computing, and Cryptography and Network Security. I also possess hands-on expertise in programming (Python, C/C++, Java), web and mobile development, and hardware integration for IoT and drone-based systems.',
  'Beyond my academic and research endeavors, I have successfully led and supervised student innovations and projects in areas such as air quality monitoring, precision farming, mobile robotics, and drone-assisted services. My skill set also includes technical writing, drone piloting, embedded systems, full-stack web development, and mobile app development, areas I continuously explore to stay aligned with emerging technological trends.',
  'This portfolio serves as a comprehensive reflection of my journey through research, teaching, technological innovation, and academic contributions. It highlights not only my scholarly achievements but also my commitment to developing impactful, real-world IoT and AI solutions for sustainable development.',
];

export default function Hero() {
  return (
    <section className="wrap section grid items-start gap-10 lg:grid-cols-[1fr_360px]">
      <div className="mx-auto w-full max-w-xs lg:sticky lg:top-20 lg:order-2 lg:max-w-none">
        <Image src={photo} alt="Dr. Amarjeet Singh Chauhan" priority className="h-auto w-full rounded-xl border border-slate-200 shadow-lg" />
      </div>
      <div>
        <h1 className="title">About me</h1>
        <div className="max-w-3xl space-y-4 leading-relaxed">
          {about.map((text) => (
            <p key={text}>{text}</p>
          ))}
        </div>
        <ul className="mt-8 grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
          {expertise.map(([Icon, text]) => (
            <li key={text} className="card flex items-center gap-3 !p-3 text-sm font-semibold">
              <Icon className="shrink-0 text-lg text-blue-900" />
              {text}
            </li>
          ))}
        </ul>
        <Link href="/book" className="btn mt-8">
          <FaBookOpen /> View publications
        </Link>
      </div>
    </section>
  );
}