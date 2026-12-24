import { MdLocationOn } from 'react-icons/md';

const visits = [
  ['IoT Expo', 'Pragati Maidan, New Delhi', 2022],
  ['Bharat Drone Shakti', 'Hindan Air Force Station, Ghaziabad', 2023],
  ['Two-day Akhil Bharatiya Shiksha Samagam', 'Pragati Maidan, New Delhi', 2023],
  ['Traffic Infra Tech', 'Pragati Maidan, New Delhi', 2023],
  ['IoT Expo', 'Pragati Maidan, New Delhi', 2023],
  ['Narora Atomic Power Plant', 'Narora, Uttar Pradesh', 2023],
  ['Yara Fertilizers', 'Babrala, Uttar Pradesh', 2023],
  ['Aerial Delivery Research and Development Establishment', 'Agra', 2023],
  ['IFFCO', 'Aonla, Bareilly', 2022],
];

export default function IndustrialVisits() {
  return (
    <section className="wrap section">
      <h2 className="title">Industrial visits and expos</h2>
      <ul className="grid gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
        {visits.map(([place, location, year]) => (
          <li key={`${place}-${year}`} className="card">
            <h3 className="text-lg font-bold">{place}</h3>
            <p className="mt-2 flex items-start gap-2 text-sm text-slate-600">
              <MdLocationOn className="mt-0.5 shrink-0 text-lg text-blue-900" />
              {location}
            </p>
            <p className="mt-2 text-sm font-semibold text-blue-900">{year}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}