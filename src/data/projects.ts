export type Project = {
  slug: string;
  name: string;
  title: string;
  description: string;
  highlights?: string[];
  tags: string[];
  /** Built-in illustration, used until you add a screenshot. */
  visual: "ids" | "payme";
  /** Put a screenshot in /public/projects and set, for example, "/projects/payme.webp". */
  image?: string;
  /** Buttons appear when these are filled in. Until then the card links to Contact. */
  github?: string;
  demo?: string;
};

export const projects: Project[] = [
  {
    slug: "ids",
    name: "IoT Network Intrusion Detection System",
    title: "Semi-Supervised 1D-CNN Intrusion Detection System",
    description:
      "A semi-supervised deep learning approach to IoT network intrusion detection using the CIC IoT-DIAD 2024 dataset. The research investigates how pseudo-label filtering can reduce the need for labeled data while maintaining high classification performance.",
    highlights: [
      "Separates benign traffic from seven attack categories",
      "Keeps a pseudo-label only when the model is confident and its uncertainty is low",
      "Compares semi-supervised training with full supervision, class by class",
    ],
    tags: ["Semi-Supervised Learning", "1D-CNN", "Pseudo-Label Filtering", "IoT Network Security", "CIC IoT-DIAD 2024"],
    visual: "ids",
  },
  {
    slug: "payme",
    name: "PayMe QRIS Audio",
    title: "PayMe QRIS Audio",
    description:
      "A QRIS-based payment security concept that helps micro and small businesses reduce payment fraud by announcing each transaction aloud with text-to-speech.",
    highlights: [
      "Checks payment status and logs each transaction, so a faked proof of payment is easier to catch",
      "Threat-modeled with STRIDE across the app, web administration, API, payment gateway and notifications",
      "Tested with 63 alpha-test scenarios and k6 load testing",
    ],
    tags: ["Application Development", "QRIS Integration Concept", "Text-to-Speech", "Fraud Mitigation"],
    visual: "payme",
  },
];
