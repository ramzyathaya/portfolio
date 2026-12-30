/** From docs/design.md and docs/testing.md in the secure-branch-network repository. */
export const policy = [
  { from: "Staff, all sites", to: "Servers", allowed: "Web (TCP 80), ping" },
  { from: "Management", to: "Servers", allowed: "Port 22, web, ping" },
  { from: "Management", to: "Branches", allowed: "Ping" },
  { from: "Staff, guests, management", to: "Internet", allowed: "All" },
  { from: "Servers", to: "Internet", allowed: "Replies only" },
  { from: "Branch", to: "Other branch", allowed: "Nothing" },
  { from: "Internet", to: "Inside", allowed: "Replies only" },
];

/** Longest gap in replies, in seconds, for three runs. */
export const failover = [
  { scenario: "Link goes down", bfd: "On", runs: [0.77, 1.03, 0.82] },
  { scenario: "Link stays up, traffic is lost", bfd: "On", runs: [0.83, 0.82, 0.93] },
  { scenario: "Link stays up, traffic is lost", bfd: "Off", runs: [34.99, 39.85, 34.79] },
];
