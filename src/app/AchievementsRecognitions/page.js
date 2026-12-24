const fellowships = [
  'Undergraduate research fellowship in BTech, 2015-2017.',
  'GATE Fellowship in MTech, 2017-2019.',
];

const recognitions = [
  'Invited Editor at International Journal of Statistics in Medical Research in 2024.',
  'Appointed as a Reviewer on the International journal of Internet of Things in 2024.',
  'Invited Reviewer at Journal Recent Advances in Electrical & Electronic Engineering in 2024.',
  'Invited as a Speaker at IoT-Club at Guru Gobind Singh Indraprastha University New Delhi, India, 7 September 2023.',
  'Invited as a Session Chair at Science Model Competition, Queen Victoria College, Agra, India, April 24, 2023.',
  'Invited as a keynote speaker to give a talk on “Mobile Applications Development” at 15-Days IoT Boot Camp Organized by Dayalbagh Educational Institute, Agra, 2023.',
  'Invited as a keynote speaker to give a talk on “Agri-Bot Drone” at 15-Days Unmanned Aerial System Boot Camp Organized by Dayalbagh Educational Institute, Agra, 2023.',
  'Invited as a keynote speaker to give a talk on “Fundamental and Practical implementation of IoT” at M.D. Jain Inter College, Agra, One Day Workshop on IoT and AI, 2023.',
  'Invited as a keynote speaker to give a talk on “Arduino Programming and its Applications” at Baluni Public School, Agra, One Day Camp on Learn Technology, 2022.',
  'Invited as a keynote speaker to give a talk on “Implementation of Garbage Collection system” at Agra Smart City Ltd., Agra, One Day Smart City Idea Hackathon 2.0.',
];

export default function ScholarshipsRecognitions() {
  return (
    <div className="wrap section space-y-12">
      <h1 className="title">Achievements and recognitions</h1>
      {[
        ['Scholarships and fellowships', fellowships],
        ['Professional recognitions', recognitions],
      ].map(([heading, list]) => (
        <section key={heading}>
          <h2 className="title">{heading}</h2>
          <ul className="grid gap-4 lg:grid-cols-2">
            {list.map((item) => (
              <li key={item} className="card leading-relaxed">{item}</li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}