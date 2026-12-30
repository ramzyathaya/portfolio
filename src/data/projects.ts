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
    slug: "netsentry-ai",
    title: "NetSentry AI",
    subtitle: "Personal project, 2026. Built with AI assistance.",
    summary: "A network monitoring platform that scores traffic with machine learning, explains each score and groups suspicious activity into alerts.",
    problem: "A detection model can mark hundreds of flows during a single attack. Analysts need to know what happened, how serious it is and why it was flagged.",
    contribution: "Built the platform with AI assistance: packet capture, model training and evaluation, API, dashboard, automated tests and Docker deployment.",
    details: [
      "Reads live traffic, PCAP and CSV files, or clearly labeled synthetic data",
      "Tested on later traffic, without timestamps or IP addresses as model inputs",
      "Live capture tested only in an isolated Docker lab, not on a real network",
    ],
    results: [
      { value: "94.2%", label: "Attack flows detected in test data" },
      { value: "0.62%", label: "Normal flows flagged by mistake" },
      { value: "0.6–0.8 s", label: "Alert after a lab port scan began" },
    ],
    tags: ["Python", "FastAPI", "React", "TypeScript", "scikit-learn", "SHAP", "Scapy", "PostgreSQL", "Redis", "Docker", "GitHub Actions"],
    github: "https://github.com/ramzyathaya/netsentry-ai",
  },
  {
    slug: "secure-branch-network",
    title: "Secure Branch Network",
    subtitle: "Personal lab project, 2026. Built with AI assistance.",
    summary: "A company network with a headquarters and two branches, built as code. If one Internet provider fails, the VPN moves to the other in about a second.",
    problem: "Branches depend on their link to headquarters. A provider can also fail silently: the link stays up while traffic is lost, and default OSPF timers take up to 40 seconds to notice.",
    contribution: "Built the lab with AI assistance: VLANs, OSPF routing, WireGuard tunnels, firewall policy, and automated tests that also measure failover.",
    details: [
      "Staff reach only the web service on the server, and guests reach only the Internet",
      "Every push to GitHub rebuilds the network and tests it again",
      "Runs in one Docker container, so hardware and providers are simulated",
    ],
    results: [
      { value: "19 / 19", label: "Automated checks passed" },
      { value: "0.8–1.0 s", label: "VPN failover with BFD" },
      { value: "35–40 s", label: "Silent failure without BFD" },
    ],
    tags: ["FRRouting", "OSPF", "BFD", "VLAN", "WireGuard", "nftables", "Docker", "Python", "GitHub Actions"],
    github: "https://github.com/ramzyathaya/secure-branch-network",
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
