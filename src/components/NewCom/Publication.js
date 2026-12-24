const publications = [
  { no: 1, title: "Appraisal Study and Analytics of Industrial 4.0 - A Rebellion Towards Existing Twins", authors: "Mohit Yadav, Amarjeet Singh, Aditya Vardhan, Sanjay Saini", description: "IEEE International Students' Conference on Electrical, Electronics and Computer Science (SCEECS), MANIT, Bhopal, 2024." },
  { no: 2, title: "IoT and IoE Transformations in Precision Farming Agriculture: Sensor Based Monitoring, Automated Irrigation and Livestock Monitoring", authors: "Mohit Yadav, Amarjeet Singh, Varun Shrivastav, Sanjay Saini", description: "IEEE International Students' Conference on Electrical, Electronics and Computer Science (SCEECS), MANIT, Bhopal, 2024." },
  { no: 3, title: "A Study on Creation of Industry 5.0: New Innovations using Big Data Through Artificial Intelligence, Internet of Things and Next-Origination Technology Policy", authors: "Mohit Yadav, Amarjeet Singh, Aditya Vardhan, Sanjay Saini", description: "IEEE International Students' Conference on Electrical, Electronics and Computer Science (SCEECS), MANIT, Bhopal, 2023." },
  { no: 4, title: "A Review Study of Industry 5.0: Integrating Human Creativity with Advanced Technologies, IoT, AI, Big Data", authors: "Mohit Yadav, Amarjeet Singh Chauhan, Sanjay Saini", description: "45th National Systems Conference, September 26 – 30, 2022, SSI and DEI." },
  { no: 5, title: "A Survey on Aerial Swarm Robotics", authors: "Mohit Yadav, Amarjeet Singh Chauhan, Sanjay Saini", description: "45th National Systems Conference, September 26 – 30, 2022, SSI and DEI." },
  { no: 6, title: "Unmanned Aerial Vehicles (UAVs): A Step Towards Industry 5.0", authors: "Amarjeet Singh Chauhan, Sanjay Saini", description: "44th National Systems Conference, May 22 – 23, 2021, SSI and DEI." },
  { no: 7, title: "Integration of Smart Irrigation System and Water Quality Monitoring for Sustainable Management System", authors: "Mohit Yadav, Amarjeet Singh Chauhan, Sanjay Saini", description: "44th National Systems Conference, May 22 – 23, 2021, SSI and DEI." },
  { no: 8, title: "IoT based Smart Residence System", authors: "Mohit Yadav, Aditya Vardhan, Amarjeet Singh Chauhan, Sanjay Saini", description: "International Journal of Creative Research Thoughts, ISSN: 2320-2882, Volume 10, Issue 1, January 2022." },
  { no: 9, title: "IoT based Health Monitoring System", authors: "Mohit Yadav, Aditya Vardhan, Amarjeet Singh Chauhan, Sanjay Saini", description: "International Journal of Creative Research Thoughts, ISSN: 2320-2882, Volume 10, Issue 1, January 2022." },
  { no: 10, title: "IoT based Smart Electricity Meter with Energy Prediction and Consumption", authors: "Amarjeet Singh Chauhan, Mohit Yadav, Aditya Vardhan, Sanjay Saini", description: "Journal of Emerging Technologies and Innovative Research (JETIR), ISSN: 2349-5162, Volume 9, Issue 1, pp. 554-561, January 2022." },
  { no: 11, title: "IoT based Smart Agriculture Using LoRa Technology", authors: "Amarjeet Singh Chauhan, Sanjay Saini", description: "Intelligent Computing and Technologies Conference, ASTU, Assam & Central Institute of Technology, Kokrajhar, Assam, 2021." },
];

const bookChaptersData = [
  { no: 1, title: "Drone Swarms: Tactical Advancements with AI", coAuthors: "Mohit Yadav, Amarjeet Singh, Sanjay Saini", publisher: "Wiley", year: "2024", status: "In Press" },
  { no: 2, title: "Artificial Intelligence for monitoring and forecasting of air quality using IoT", coAuthors: "Amarjeet Singh, Mohit Yadav, Sanjay Saini", publisher: "CRC Press", year: "2024", status: "In Press" },
  { no: 3, title: "IoT based Smart indoor agriculture system using LoRa Technology and Cloud Computing", coAuthors: "Amarjeet Singh, Sanjay Saini", publisher: "CRC Press", year: "2024", status: "In Press" },
  { no: 4, title: "Precision Agriculture Techniques with Drone", coAuthors: "Amarjeet Singh, Mohit Yadav, Aditya Vardhan, Sanjay Saini", publisher: "Springer Nature", year: "2023", status: "Published" },
  { no: 5, title: "Artificial intelligence for sustainable agriculture", coAuthors: "Amarjeet Singh, Sanjay Saini", publisher: "CRC Press", year: "2023", status: "Published" },
  { no: 6, title: "Sustainability and Environmental Impact of Drone Technology in Agriculture", coAuthors: "Amarjeet Singh, Mohit Yadav", publisher: "Springer Nature", year: "2023", status: "Published" },
];

const proposedBooksData = [
  { no: 1, title: "Smart Forestry: Integration of IoT and AI in Ecosystem", coAuthors: "Amarjeet Singh, Mohit Yadav, Sanjay Saini", publisher: "Taylor and Francis", year: "2024", status: "Under Editing" },
  { no: 2, title: "Internet of Agriculture Drones", coAuthors: "Amarjeet Singh, Mohit Yadav, Sanjay Saini", publisher: "Springer Nature", year: "2024", status: "In Press" },
  { no: 3, title: "Smart Justice: Modern Law with Integration of IoT and Blockchain", coAuthors: "Amarjeet Singh, Sanjay Saini", publisher: "Springer Nature", year: "2024", status: "Proposal Submitted" },
  { no: 4, title: "Nature’s Algorithms: Harnessing Swarm Intelligence for Complex Computational Paradigms", coAuthors: "Mohit Yadav, Sanjay Saini, Amarjeet Singh Chauhan", publisher: "Taylor and Francis", year: "2024", status: "Under Review" },
];

export function CardSpotlightPublications() {
  return (
    <section className="wrap section">
      <h1 className="title">Research publications</h1>
      <ol className="grid gap-4 sm:gap-6 md:grid-cols-2 xl:grid-cols-3">
        {publications.map((item) => (
          <li key={item.no} className="card">
            <h3 className="text-lg font-bold leading-snug">{item.no}. {item.title}</h3>
            <p className="mt-3 text-sm font-semibold text-blue-900">{item.authors}</p>
            <p className="mt-2 break-words text-sm text-slate-600">{item.description}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}

export function CardSpotlightBooks() {
  const groups = [
    ['Book chapters', bookChaptersData],
    ['Proposed books', proposedBooksData],
  ];

  return (
    <>
      {groups.map(([heading, list]) => (
        <section key={heading} className="wrap section">
          <h2 className="title">{heading}</h2>
          <ol className="grid gap-4 sm:gap-6 md:grid-cols-2 xl:grid-cols-3">
            {list.map((item) => (
              <li key={item.no} className="card flex flex-col">
                <h3 className="text-lg font-bold leading-snug">{item.no}. {item.title}</h3>
                <p className="mt-3 text-sm font-semibold text-blue-900">{item.coAuthors}</p>
                <p className="mb-4 mt-2 text-sm text-slate-600">{item.publisher}, {item.year}</p>
                <span className={`mt-auto self-start rounded-md px-2.5 py-1 text-xs font-semibold ${item.status === 'Published' ? 'bg-green-100 text-green-800' : 'bg-amber-100 text-amber-900'}`}>
                  {item.status}
                </span>
              </li>
            ))}
          </ol>
        </section>
      ))}
    </>
  );
}