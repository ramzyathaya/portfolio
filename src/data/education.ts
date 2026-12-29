export const education = [
  { degree: "Master’s Degree in Electrical Engineering", school: "Telkom University, Bandung", detail: "Fast Track Program. Network Engineering and Cybersecurity. GPA 3.59/4.00", period: "Sep 2025 – Aug 2026" },
  { degree: "Bachelor’s Degree in Computer Engineering", school: "Telkom University, Bandung", detail: "GPA 3.42/4.00", period: "Aug 2021 – Jul 2025" },
];

export const publication = {
  title: "Performance Evaluation of Semi-Supervised 1D-CNN for IoT Network Intrusion Detection using CIC IoT-DIAD 2024",
  venue: "IEEE ICONS-IoT 2026",
  status: "Accepted conference paper",
  authors: ["Ramzy Athaya Muhammad", "Favian Dewanta", "Nyoman Karna"],
  abstract:
    "Supervised intrusion detection depends on expert-labeled traffic, which is expensive to obtain and maintain. This paper evaluates a 1D-CNN that starts from a small labeled set and learns from its own filtered predictions. With 30% of the labels, it stays within 0.0006 Macro-F1 of the same network trained on all of them. The evaluation is closed-set on a single dataset.",
  /** Buttons appear when these are filled in. */
  paperUrl: "",
  conferenceUrl: "",
};

/** A certificate link appears when url is filled in. */
export const credentials = [
  { name: "CCNA: Switching, Routing, and Wireless Essentials", issuer: "Cisco Networking Academy", note: "Course", url: "https://www.credly.com/badges/a450a871-5108-4e45-aa5c-272a6cf3e020" },
  { name: "English Proficiency Test (EPrT), score 520", issuer: "Telkom University", note: "CEFR B2", url: "" },
];
