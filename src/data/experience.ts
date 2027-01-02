export type Role = { role: string; org: string; period: string; points: string[] };

/** Job titles and dates match the CV in /public. Most recently finished first. */
export const experience: Role[] = [
  {
    role: "Laboratory Assistant",
    org: "Security Laboratory (SECULAB), Telkom University",
    period: "May 2024 – Sep 2025",
    points: [
      "Kept laboratory computers, networking devices and security tools ready for cybersecurity and network defense classes.",
      "Guided students through practical sessions and fixed system and network problems as they came up.",
      "Prepared learning materials and network defense simulations with faculty, and documented technical procedures.",
    ],
  },
  {
    role: "IT Support / IT Technician Intern",
    org: "BP3IP Jakarta",
    period: "Jul 2024 – Sep 2024",
    points: [
      "Monitored network performance and supported LAN/WAN connectivity to help keep services available.",
      "Supported user accounts, backups, software updates and information security procedures under IT staff supervision.",
      "Diagnosed endpoint, software and connectivity faults, and kept hardware and software asset records.",
    ],
  },
  {
    role: "IT Support Technician Intern",
    org: "PUSDATIN Kemdikbudristek",
    period: "Oct 2019 – Dec 2019",
    points: [
      "Supported LAN/WAN operations and network monitoring.",
      "Diagnosed endpoint and software faults, and helped users with updates and technical issues.",
      "Carried out preventive maintenance and supported infrastructure documentation.",
    ],
  },
];

export const organizations: Role[] = [
  {
    role: "Staff, Entrepreneurship Department",
    org: "HMTK Computer Engineering, Telkom University",
    period: "Dec 2024 – Dec 2025",
    points: ["Coordinated logistics, vendors, budgets and team operations for apparel, merchandise and event branding programs."],
  },
];
