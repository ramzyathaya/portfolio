export const education = [
  {
    degree: "Master’s Degree in Electrical Engineering",
    school: "Telkom University",
    detail: "Specialization: Network Engineering and Cybersecurity",
    period: "2025 – 2026",
  },
  { degree: "Bachelor’s Degree in Computer Engineering", school: "Telkom University", detail: "", period: "2021 – 2025" },
];

export const certifications = [
  { name: "CCNA: Switching, Routing, and Wireless Essentials", issuer: "Cisco Networking Academy" },
  { name: "English Proficiency Test (EPrT), score 520", issuer: "Telkom University, CEFR B2" },
];

export const publication = {
  title: "Performance Evaluation of Semi-Supervised 1D-CNN for IoT Network Intrusion Detection Using CIC IoT-DIAD 2024",
  venue: "ICONS-IoT 2026",
  kind: "Accepted conference paper",
  authors: "Ramzy Athaya Muhammad, Favian Dewanta, Nyoman Bogi Aditya Karna",
  abstract:
    "Supervised intrusion detection depends on expert-labeled traffic, which is expensive to obtain and maintain. This paper evaluates a 1D-CNN that starts from a small labeled set and learns from its own filtered predictions. With 30% of the labels, it stays within 0.0006 Macro-F1 of the fully supervised version of the same network. The evaluation is closed-set on a single dataset, so unseen attacks and other networks remain future work.",
  /** All figures below come from the paper: scenario SSL-C, 30% labeled data. */
  results: [
    { value: "99.89%", label: "Accuracy" },
    { value: "99.72%", label: "Macro-F1" },
    { value: "70%", label: "Fewer labels used" },
  ],
  /** Buttons appear when these are filled in. */
  paperUrl: "",
  conferenceUrl: "",
};
