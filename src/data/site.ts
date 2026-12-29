export const site = {
  name: "Ramzy Athaya Muhammad",
  headline: "Engineering Intelligent Systems. Securing Digital Infrastructure.",
  intro:
    "Electrical Engineering graduate specializing in Network Engineering and Cybersecurity, with experience in AI/ML research, network infrastructure, cybersecurity, and software development.",
  description:
    "Portfolio of Ramzy Athaya Muhammad, Electrical Engineering graduate in network engineering and cybersecurity: IoT intrusion detection research, payment security and IT operations.",
  /** Public address of the site, with no trailing slash. Used for search and link previews. */
  url: "https://ramzyathaya.github.io/portfolio",
  location: "Depok, Indonesia",
  /** Set show to false to hide the indicator, or change the label. */
  availability: { show: true, label: "Open to new opportunities" },
  email: "mramzyathaya27@gmail.com",
  linkedin: { label: "linkedin.com/in/ramzyathaya", href: "https://www.linkedin.com/in/ramzyathaya" },
  github: { label: "github.com/ramzyathaya", href: "https://github.com/ramzyathaya" },
  /** Replace the file in /public to update your CV. */
  cv: "/Ramzy-Athaya-Muhammad-CV.pdf",
};

/** Strip under the hero: what a recruiter should know first. */
export const highlights = [
  { label: "Master’s degree", value: "Electrical Engineering, Telkom University" },
  { label: "Specialization", value: "Network Engineering and Cybersecurity" },
  { label: "Research", value: "Paper accepted at ICONS-IoT 2026" },
  { label: "Location", value: site.location },
];

export const nav = [
  { id: "about", label: "About" },
  { id: "skills", label: "Expertise" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "education", label: "Research" },
  { id: "contact", label: "Contact" },
];

export const about = {
  heading: "I work where machine learning meets the network",
  paragraphs: [
    "I hold a Master’s degree in Electrical Engineering, specializing in Network Engineering and Cybersecurity, and a Bachelor’s degree in Computer Engineering, both from Telkom University.",
    "My research asks how an intrusion detection model can recognize attacks on IoT networks when only part of the training data is labeled. Before that, I worked in a team of three on a payment app that protects small merchants from fake proof of payment, where I focused on verification, threat modeling and testing.",
    "Alongside research, I have supported networks, computers and users in IT support roles and in a university security laboratory. I want to build technology that is reliable, intelligent and secure, and to be clear about what it cannot do yet.",
  ],
  rolesHeading: "Roles I am looking for",
  roles: ["AI / Machine Learning Engineer", "Cybersecurity Engineer", "Network Engineer", "IT Infrastructure Engineer", "IT Support / Technical Operations"],
};
