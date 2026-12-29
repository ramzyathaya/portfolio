/** Figures from the accepted IEEE ICONS-IoT 2026 paper. */
export const dataset = [
  { name: "Benign", rows: 60000 }, { name: "DDoS", rows: 60000 }, { name: "DoS", rows: 60000 }, { name: "Mirai", rows: 60000 },
  { name: "Recon", rows: 60000 }, { name: "Spoofing", rows: 60000 }, { name: "Web", rows: 11325 }, { name: "BruteForce", rows: 3619 },
];

export const layers = [
  { name: "Input", detail: "Numerical flow features" },
  { name: "Conv1D, 32 filters", detail: "Batch norm, ReLU, max pool" },
  { name: "Conv1D, 64 filters", detail: "Batch norm, ReLU, max pool" },
  { name: "Dense, 96 units", detail: "Dropout before and after" },
  { name: "Softmax", detail: "8 classes" },
];

export const models = [
  { name: "Random Forest", labels: 100, f1: 0.999902, acc: 0.99996 },
  { name: "LightGBM", labels: 100, f1: 0.999607, acc: 0.99984 },
  { name: "Extra Trees", labels: 100, f1: 0.999574, acc: 0.999827 },
  { name: "XGBoost", labels: 100, f1: 0.999148, acc: 0.999653 },
  { name: "1D-CNN", labels: 100, f1: 0.997787, acc: 0.999093 },
  { name: "MLP", labels: 100, f1: 0.997506, acc: 0.998973 },
  { name: "Semi-supervised 1D-CNN", labels: 30, f1: 0.997242, acc: 0.998867 },
  { name: "Semi-supervised 1D-CNN", labels: 20, f1: 0.996266, acc: 0.99836 },
  { name: "Semi-supervised 1D-CNN", labels: 10, f1: 0.996055, acc: 0.998093 },
];
