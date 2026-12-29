/** 95th-percentile response time (ms) and failed requests (%) for k6 runs 1 to 30, from the final project report. */
const p95 = [846.21, 724.33, 538.8, 438.91, 777.65, 564.56, 598.67, 647.37, 624.7, 648.48, 967.04, 562.13, 717.95, 964.07, 625.67, 1070, 779.55, 519.24, 434.18, 621.09, 1900, 1390, 922.81, 864.35, 600.51, 641.42, 651.76, 783.85, 988.08, 566.62];
const failed: Record<number, number> = { 21: 0.32, 22: 18.27 };

export const loadTests = p95.map((ms, i) => ({ run: i + 1, p95: ms, failed: failed[i + 1] ?? 0 }));

export const threats = [
  { threat: "A payment notification is forged", type: "Spoofing", part: "API server", response: "Validate the payment gateway’s signature key" },
  { threat: "The amount is changed in transit", type: "Tampering", part: "Data in transit", response: "HTTPS/TLS and server-side input validation" },
  { threat: "A user denies making a transaction", type: "Repudiation", part: "Transactions", response: "Log each action with its user and time" },
  { threat: "Credentials are read on a public network", type: "Information disclosure", part: "Data in transit", response: "HTTPS/TLS, with passwords hashed using bcrypt" },
  { threat: "Heavy traffic overloads the server", type: "Denial of service", part: "API server", response: "None specified. The load tests showed this risk; rate limiting and more capacity are the next step" },
  { threat: "A cashier opens owner or admin features", type: "Elevation of privilege", part: "API server", response: "Check the user’s role on the server" },
];
