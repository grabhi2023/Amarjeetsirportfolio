export const siteUrl = 'https://www.amarjeetsinghchauhan.com';

const name = 'Dr. Amarjeet Singh Chauhan';
const image = 'https://ik.imagekit.io/vtbtnuxcb/Website/IMG_20250130_190120.jpg?updatedAt=1748898867298';

export const pages = {
  home: ['/', `${name} | Computer Science, DEI Agra`, 'Academic website of Dr. Amarjeet Singh Chauhan, Lecturer at Dayalbagh Educational Institute, Agra, working in IoT, AI, swarm intelligence and drones.'],
  skills: ['/skills', `Skills and Teaching | ${name}`, 'Research skills and courses taught by Dr. Amarjeet Singh Chauhan in IoT, cloud computing, machine learning, embedded systems and drones.'],
  projects: ['/projects', `Funded and Supervised Projects | ${name}`, 'Funded research projects and student projects supervised by Dr. Amarjeet Singh Chauhan in IoT, AI, automation and drone technology.'],
  patents: ['/patents', `Patents and Design Registrations | ${name}`, 'Indian patent entries and UK registered designs of Dr. Amarjeet Singh Chauhan in drones, smart irrigation, hydroponics and electronics.'],
  book: ['/book', `Publications and Book Chapters | ${name}`, 'Research papers, book chapters and proposed books by Dr. Amarjeet Singh Chauhan on IoT, AI, drones and smart agriculture.'],
  achievements: ['/AchievementsRecognitions', `Achievements and Recognitions | ${name}`, 'Fellowships, editorial and reviewer roles, and invited talks of Dr. Amarjeet Singh Chauhan.'],
  gallery: ['/gallery', `Project Gallery and Industrial Visits | ${name}`, 'Photos of student projects, expos and industrial visits guided by Dr. Amarjeet Singh Chauhan.'],
  team: ['/team-member', `Research Team | ${name}`, 'Meet the research scholars and students working with Dr. Amarjeet Singh Chauhan on IoT, AI and drone technology.'],
  contact: ['/contact', `Contact | ${name}`, 'Contact Dr. Amarjeet Singh Chauhan for research collaboration, invited talks and academic queries.'],
};

export function pageMeta(key) {
  const [path, title, description] = pages[key];
  const url = `${siteUrl}${path}`;
  return {
    title,
    description,
    authors: [{ name }],
    creator: name,
    alternates: { canonical: url },
    openGraph: { title, description, url, siteName: name, type: 'website', images: [{ url: image, alt: name }] },
    twitter: { card: 'summary_large_image', title, description, images: [image] },
  };
}