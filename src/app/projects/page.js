const funded = [
  ['Internet of Things', 'MHRD Virtual Labs', '₹20 Lakhs', 'A project sanctioned under MHRD Virtual Labs focusing on IoT development and research.'],
  ['Smart Home Automation Kit', 'University Research Grant', '₹2 Lakhs', 'Research grant for developing innovative smart home automation solutions.'],
  ['AI based Agricultural Drone', 'University Research Grant', '₹2 Lakhs', 'Project focusing on AI integration with drones for agricultural applications.'],
];

const supervised = [
  'IoT based Automatic Irrigation System in Agriculture', 'Smart Polyhouse using IoT', 'Plant disease detection using Image Processing',
  'Smart Garbage Collection using LORA Technology and IoT', 'IoT Lab Automation', 'Air Quality Monitoring and Analysis System using IoT',
  'Mobile Robot', 'Smart Attendance System using Fingerprint and Face Recognition', 'Smart Health Kit', 'Fire Detection Alarm System using IoT',
  'Soil and Water Quality Monitoring System using IoT', 'Baal Jyoti: An E-Learning Android Application for Kids Learning',
  'Women’s Safety Mobile Application', 'Mobile Application for Multi-QR Scanning', 'Inventory Management System', 'Blog Application using Python',
  'Quad-copter Drone', 'Flower Dropping Drone', 'Medicine Delivery Drone', 'High Payload Drone using 16 Rotors', '32-Rotor High Payload Drone',
  'Air-Ambulance up to 45 KG Payload',
];

export default function ProjectsPage() {
  return (
    <div className="wrap section space-y-14">
      <section>
        <h1 className="title">Funded research projects</h1>
        <ul className="grid gap-4 sm:gap-6 md:grid-cols-3">
          {funded.map(([name, sponsor, amount, desc]) => (
            <li key={name} className="card">
              <h3 className="text-lg font-bold">{name}</h3>
              <p className="mt-3 text-sm font-semibold text-blue-900">{sponsor}, {amount}</p>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{desc}</p>
            </li>
          ))}
        </ul>
      </section>
      <section>
        <h2 className="title">Academic projects supervised</h2>
        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {supervised.map((name) => (
            <li key={name} className="card !p-4 text-sm font-semibold">{name}</li>
          ))}
        </ul>
      </section>
    </div>
  );
}