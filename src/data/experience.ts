export type Role = { role: string; org: string; period: string; points: string[] };

/** Most recently finished first. Matches the CV in /public. */
export const experience: Role[] = [
  {
    role: "Staff, Entrepreneurship Department",
    org: "HMTK Computer Engineering, Telkom University",
    period: "December 2024 – December 2025",
    points: [
      "Supported programs for official apparel, merchandise, event branding and student-community initiatives.",
      "Coordinated logistics, vendor communication, budget planning and team operations.",
    ],
  },
  {
    role: "Laboratory Assistant",
    org: "Security Laboratory (SECULAB), Telkom University",
    period: "May 2024 – September 2025",
    points: [
      "Maintained laboratory computers, networking devices and security tools.",
      "Guided students through hands-on sessions and troubleshot system and network issues.",
      "Prepared cybersecurity and network defense learning materials and simulations with faculty.",
    ],
  },
  {
    role: "IT Support / IT Technician Intern",
    org: "BP3IP Jakarta",
    period: "July 2024 – September 2024",
    points: [
      "Monitored network performance and supported LAN/WAN connectivity.",
      "Supported user accounts, backups, software updates and information security procedures under IT staff supervision.",
      "Diagnosed endpoint, software and connectivity issues.",
      "Maintained hardware and software asset records.",
    ],
  },
  {
    role: "IT Support Technician",
    org: "PUSDATIN Kemdikbudristek",
    period: "October 2019 – December 2019",
    points: [
      "Supported LAN/WAN operations and network monitoring.",
      "Diagnosed endpoint and software issues, and assisted users with updates and technical support.",
      "Performed preventive maintenance and supported infrastructure documentation.",
    ],
  },
];
