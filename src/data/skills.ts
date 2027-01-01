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
    title: "AI and machine learning",
    evidence: "Used in my master’s research. The final model was built in PyTorch.",
    skills: ["Python", "PyTorch", "TensorFlow", "Deep learning", "1D-CNN", "Semi-supervised learning", "Pseudo-label filtering", "Data analysis", "Model evaluation"],
  },
  {
    title: "Cybersecurity",
    evidence: "Used in research, PayMe and laboratory work",
    skills: ["Network traffic analysis", "Intrusion detection systems (IDS)", "Attack classification", "STRIDE threat modeling", "Security documentation"],
    fundamentals: ["Security monitoring (SOC)", "Vulnerability assessment", "Hardening", "Firewalls", "Patch management"],
  },
  {
    title: "Network engineering",
    evidence: "Used in IT support and laboratory work",
    skills: ["TCP/IP", "LAN/WAN", "IP addressing", "Network troubleshooting", "Network performance monitoring", "Preventive maintenance"],
    fundamentals: ["Routing and switching"],
  },
  {
    title: "Software and tools",
    evidence: "Used in research and projects",
    skills: ["Python", "Git / GitHub", "REST APIs", "k6 load testing", "Technical documentation"],
  },
];
