export type SkillGroup = {
  title: string;
  /** Where the skills were used. Keep this truthful rather than adding ratings. */
  evidence: string;
  skills: string[];
  /** Studied or supported, but not a main responsibility so far. */
  fundamentals?: string[];
};

/** Every entry is backed by the CV, the research paper or a project. */
export const skillGroups: SkillGroup[] = [
  {
    title: "AI & Machine Learning",
    evidence: "Used in my master’s research. The final model was built in PyTorch.",
    skills: ["Python", "PyTorch", "TensorFlow", "Deep Learning", "1D-CNN", "Semi-Supervised Learning", "Pseudo-Label Filtering", "Data Analysis", "Model Evaluation"],
  },
  {
    title: "Cybersecurity",
    evidence: "Used in research, PayMe and laboratory work",
    skills: ["Network Traffic Analysis", "Intrusion Detection Systems (IDS)", "Attack Classification", "STRIDE Threat Modeling", "Security Documentation"],
    fundamentals: ["Security monitoring (SOC)", "Vulnerability assessment", "Hardening", "Firewalls", "Patch management"],
  },
  {
    title: "Network Engineering",
    evidence: "Used in IT support and laboratory work",
    skills: ["TCP/IP", "LAN/WAN", "IP Addressing", "Network Troubleshooting", "Network Performance Monitoring", "Preventive Maintenance"],
    fundamentals: ["Routing and switching"],
  },
  {
    title: "Software & Tools",
    evidence: "Used in research and projects",
    skills: ["Python", "Git / GitHub", "REST APIs", "k6 Load Testing", "Technical Documentation"],
  },
];
