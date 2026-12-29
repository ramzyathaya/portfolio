export type Project = {
  slug: string;
  title: string;
  subtitle: string;
  summary: string;
  problem: string;
  contribution: string;
  details: string[];
  results: { value: string; label: string }[];
  tags: string[];
  /** Buttons appear when these are filled in. */
  github?: string;
  paper?: string;
  demo?: string;
};

/** Smaller academic projects, as listed in the CV. */
export const otherProjects = [
  { title: "Hybrid AES-GCM and RSA-OAEP security analysis", period: "2024 – 2025", text: "Compared AES-128/256 and RSA-2048/4096 for protecting data and wrapping session keys, measuring avalanche effect, latency, throughput and storage overhead." },
  { title: "Video-to-audio steganography", period: "2024 – 2025", text: "Hid MP4 video inside WAV audio using least-significant-bit (LSB) techniques, then evaluated capacity, payload recovery and integrity." },
];

export const projects: Project[] = [
  {
    slug: "iot-intrusion-detection",
    title: "IoT Network Intrusion Detection System",
    subtitle: "Master’s research, 2026. Paper accepted at IEEE ICONS-IoT 2026.",
    summary: "A semi-supervised 1D-CNN that sorts IoT network traffic into benign traffic and seven attack categories.",
    problem: "Intrusion detection models usually need fully labeled traffic, and labeling takes expert time.",
    contribution: "Built and trained the model, compared it with full supervision, analyzed results class by class, and wrote the paper as first author.",
    details: [
      "Pseudo-labels are kept only at 0.90 confidence or higher, with low uncertainty",
      "Trained and tested on 374,944 flows from CIC IoT-DIAD 2024",
      "Closed-set study: unseen attack types remain future work",
    ],
    results: [
      { value: "99.89%", label: "Accuracy" },
      { value: "99.72%", label: "Macro-F1" },
      { value: "30%", label: "Labeled data used" },
    ],
    tags: ["Python", "PyTorch", "1D-CNN", "Semi-supervised learning", "CIC IoT-DIAD 2024"],
  },
  {
    slug: "payme-qris-audio",
    title: "PayMe QRIS Audio",
    subtitle: "Bachelor’s final project, 2025. Team of three.",
    summary: "A payment app for small merchants that creates a new QRIS code for each sale and says out loud when the money has arrived.",
    problem: "Customers can show an edited screenshot as proof of payment, and a busy cashier has no quick way to check it.",
    contribution: "Designed the transaction-verification workflow, applied STRIDE threat modeling across the system, and validated it through functional and load testing.",
    details: [
      "The amount is fixed in the code, so the buyer cannot change it",
      "The voice depends on the recorded transaction status, not on the customer’s screen",
      "Load tests also showed where the system starts to fail",
    ],
    results: [
      { value: "63 / 63", label: "Alpha-test scenarios passed" },
      { value: "27 / 30", label: "Load tests with p95 under 1 s" },
      { value: "30", label: "Beta-test respondents" },
    ],
    tags: ["Flutter", "Go", "Next.js", "PostgreSQL", "QRIS via Midtrans", "Text-to-speech", "STRIDE", "k6"],
  },
];
