export type SkillGroup = {
  title: string;
  icon: "brain" | "shield" | "network" | "code";
  /** Says where the skills were used. Edit this rather than adding percentages. */
  level: string;
  skills: string[];
};

/** Matches the CV in /public. */
export const skillGroups: SkillGroup[] = [
  {
    title: "Artificial Intelligence & Machine Learning",
    icon: "brain",
    level: "Applied in master’s research",
    skills: ["Python", "TensorFlow", "Machine Learning", "Deep Learning", "1D-CNN", "Semi-Supervised Learning", "Pseudo-Label Filtering"],
  },
  {
    title: "Cybersecurity",
    icon: "shield",
    level: "Applied in research and projects, with SOC fundamentals",
    skills: ["Network-Traffic Analysis", "Intrusion Detection", "Attack Classification", "STRIDE Threat Modeling", "Incident Documentation", "SOC Monitoring Fundamentals", "Hardening Fundamentals", "Vulnerability-Assessment Fundamentals"],
  },
  {
    title: "Network Operations",
    icon: "network",
    level: "Applied in IT support and lab work",
    skills: ["TCP/IP", "LAN/WAN", "IP Addressing", "Routing and Switching Fundamentals", "Network-Performance Monitoring", "Connectivity Troubleshooting", "Preventive Maintenance"],
  },
  {
    title: "Software & Tools",
    icon: "code",
    level: "Applied in research and projects",
    skills: ["Python", "Git", "REST APIs", "k6 Load Testing", "Technical Documentation"],
  },
];
