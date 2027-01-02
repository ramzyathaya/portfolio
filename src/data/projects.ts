export type Project = {
  slug: string;
  /** One verb: the name of this stop on the route. */
  stop: string;
  title: string;
  /** Used on the map, where space is short. */
  short: string;
  summary: string;
  /** What kind of project it was and what it does not prove. */
  note: string;
  tools: string[];
  github?: string;
};

/** In route order. The map, the home page and the "next stop" links all follow it. */
export const projects: Project[] = [
  {
    slug: "secure-branch-network",
    stop: "Build",
    title: "Secure Branch Network",
    short: "Secure Branch Network",
    summary: "A headquarters and two branches, built as code. When an Internet provider fails without warning, the VPN moves to the other one in under a second.",
    note: "Personal lab, 2026. It runs in Docker, so the hardware and providers are simulated.",
    tools: ["FRRouting", "OSPF", "BFD", "VLAN", "WireGuard", "nftables", "Docker", "GitHub Actions"],
  },
  {
    slug: "netsentry-ai",
    stop: "Watch",
    title: "NetSentry AI",
    short: "NetSentry AI",
    summary: "A monitoring platform that scores network traffic, explains each score and groups suspicious flows into one alert. It also flagged about 6 in every 1,000 normal flows by mistake.",
    note: "Personal project, 2026. Live capture was tested only in an isolated lab.",
    tools: ["Python", "FastAPI", "React", "TypeScript", "scikit-learn", "SHAP", "Scapy", "PostgreSQL", "Redis", "Docker"],
  },
  {
    slug: "iot-intrusion-detection",
    stop: "Recognise",
    title: "IoT Network Intrusion Detection",
    short: "IoT intrusion research",
    summary: "Labeling network traffic takes expert time. I trained a 1D-CNN that starts from a small labeled set and learns from its own filtered predictions.",
    note: "Master’s research, first author, accepted at IEEE ICONS-IoT 2026. A closed-set study on one dataset, so unseen attack types remain future work.",
    tools: ["Python", "PyTorch", "1D-CNN", "Semi-supervised learning", "CIC IoT-DIAD 2024"],
  },
  {
    slug: "payme-qris-audio",
    stop: "Protect",
    title: "PayMe QRIS Audio",
    short: "PayMe QRIS Audio",
    summary: "Customers can show a cashier an edited screenshot as proof of payment. PayMe makes a new QRIS code for each sale and says out loud when the money has arrived.",
    note: "Bachelor’s final project, 2025, team of three. I designed the verification workflow, did the threat modeling and tested the system.",
    tools: ["Flutter", "Go", "Next.js", "PostgreSQL", "QRIS via Midtrans", "STRIDE", "k6"],
  },
];

export const findProject = (slug: string) => {
  const project = projects.find((p) => p.slug === slug);
  if (!project) throw new Error(`Unknown project: ${slug}`);
  return project;
};

/** Smaller academic projects, as listed in the CV. */
export const otherProjects = [
  { title: "Hybrid AES-GCM and RSA-OAEP security analysis", period: "2024 – 2025", text: "Compared AES-128/256 and RSA-2048/4096 for protecting data and wrapping session keys, measuring avalanche effect, latency, throughput and storage overhead." },
  { title: "Video-to-audio steganography", period: "2024 – 2025", text: "Hid MP4 video inside WAV audio using least-significant-bit techniques, then evaluated capacity, payload recovery and integrity." },
];
