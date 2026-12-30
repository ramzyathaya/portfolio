/** From the model manifests in backend/models of the netsentry-ai repository. Last 20% of each recording by time. */
export const detectors = [
  { name: "Random Forest", labels: "Yes", precision: 98.9, recall: 94.2, f1: 96.5, falseAlarms: 0.62 },
  { name: "Isolation Forest", labels: "No", precision: 88.4, recall: 14.5, f1: 24.9, falseAlarms: 1.18 },
];
