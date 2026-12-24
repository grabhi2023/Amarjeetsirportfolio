import { FaCloud, FaMicrochip, FaProjectDiagram, FaRobot, FaSatelliteDish, FaSwatchbook, FaNetworkWired, FaCode } from 'react-icons/fa';

const skills = [
  [FaNetworkWired, 'Internet of Things (IoT)', 'Interconnected systems with sensors, microcontrollers (Arduino, ESP32), and protocols like MQTT, BLE, and HTTP.'],
  [FaProjectDiagram, 'Swarm Intelligence', 'Modeling distributed systems inspired by collective intelligence, applied in robotics and optimization.'],
  [FaCloud, 'Cloud Computing', 'Scalable deployment using AWS, Azure, GCP for real-time analytics and IoT applications.'],
  [FaRobot, 'Machine Learning', 'Supervised and unsupervised learning for intelligent decision systems and predictive models.'],
  [FaSwatchbook, 'Particle Swarm Optimization', 'Metaheuristic optimization for complex computational problems in AI and engineering.'],
  [FaMicrochip, 'Embedded Programming', 'Real-time firmware for microcontrollers using C/C++, peripherals, and RTOS.'],
  [FaSatelliteDish, 'Drone Piloting & Development', 'UAV design, path planning, IoT-based aerial monitoring, and autonomous flight control.'],
  [FaSwatchbook, 'Technical Content Writing', 'Authoring clear, technical documentation, research articles, and tutorials in CS and IoT.'],
  [FaProjectDiagram, 'Mobile App Development', 'Cross-platform apps using Flutter & React Native with IoT dashboards and real-time sync.'],
  [FaNetworkWired, 'Web Development', 'Full-stack interfaces with Next.js, React, Node.js, REST APIs and real-time visualizations.'],
  [FaMicrochip, 'Cryptography', 'Implementation of AES, RSA, SSL/TLS, secure key exchange, and network security protocols.'],
  [FaRobot, 'Robotics', 'Hardware-software integration using ROS, sensor fusion, AI planning, and motion control.'],
  [FaCloud, 'Database Technologies', 'Expertise in MySQL, Oracle, MongoDB, Supabase for structured and NoSQL data.'],
  [FaCode, 'Programming Languages', 'Proficient in Python, C/C++, Java, SQL, JS, Ruby, Arduino, and systems programming.'],
];

const courses = [
  'Programming of IoT Principles', 'Cognitive Robotics', 'Big Data Technologies', 'Cloud Computing', 'Digital Electronics',
  'Programming Paradigms', 'Cryptography & Network Security', 'C Programming', 'Computer Networks', 'Applied Computer Vision',
  'Operating Systems', 'Computer Architecture', 'Applied Machine Learning', 'Languages: Python, C/C++, Java, SQL, HTML, JS, Arduino',
];

export default function SkillsPage() {
  return (
    <div className="wrap section space-y-14">
      <section>
        <h1 className="title">Skills and expertise</h1>
        <ul className="grid gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
          {skills.map(([Icon, name, desc]) => (
            <li key={name} className="card">
              <h3 className="flex items-center gap-3 text-lg font-bold">
                <Icon className="shrink-0 text-2xl text-blue-900" />
                {name}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">{desc}</p>
            </li>
          ))}
        </ul>
      </section>
      <section>
        <h2 className="title">Teaching experience</h2>
        <div className="card border-l-4 !border-l-blue-900">
          <h3 className="text-lg font-bold">Lecturer, Department of Physics and Computer Science</h3>
          <p className="mt-1">Faculty of Science, Dayalbagh Educational Institute (Deemed University), Agra</p>
          <p className="mt-1 text-sm text-slate-600">2019 – Present</p>
        </div>
        <h3 className="mb-4 mt-8 text-xl font-bold">Courses taught</h3>
        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {courses.map((course) => (
            <li key={course} className="card !p-4 text-sm">{course}</li>
          ))}
        </ul>
      </section>
    </div>
  );
}