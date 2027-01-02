import { CaseStudy, caseMetadata, Part, Points, Steps } from "@/components/case/CaseStudy";
import { DetectorTable, Screenshot } from "@/components/case/Figures";
import { DetectionEvidence } from "@/components/Evidence";

const slug = "netsentry-ai";
export const metadata = caseMetadata(slug);

export default function Page() {
  return (
    <CaseStudy slug={slug} facts={[["Type", "Personal project, 2026"], ["Inputs", "Live capture, PCAP, CSV, demo data"], ["Tools", "FastAPI, React, scikit-learn, PostgreSQL, Redis"]]}>
      <Part title="A score alone does not help an analyst">
        <p>One port scan can produce hundreds of suspicious flows. A list of scores does not say what happened, which device to check first or why the model reacted.</p>
        <p>NetSentry AI turns those scores into one alert that a person can investigate, comment on and close.</p>
        <Screenshot name="alert" />
      </Part>
      <Part title="From packet to alert">
        <Steps items={[
          ["Collect", "A capture agent reads packet headers on the monitored computer, or the user uploads a PCAP or CSV file. Payload is never stored."],
          ["Score", "A flow is one conversation between two devices. It is scored when the connection closes, after 15 seconds of silence, or after 120 seconds."],
          ["Explain", "SHAP shows which features pushed the score up or down."],
          ["Group", "Related flows become one alert with a severity and a pattern, such as a port scan or repeated logins."],
          ["Show", "New flows and alerts reach the dashboard through a WebSocket."],
        ]} />
      </Part>
      <Part title="Trained on the past, tested on what came after">
        <p>The model learns from the earlier part of each recording and is tested on the last 20%. Timestamps, IP addresses and raw port numbers are left out, because they can reveal which recording a flow came from instead of how it behaves.</p>
        <DetectionEvidence />
        <DetectorTable />
        <p>Random Forest is the active model. Isolation Forest needs no labels, but it missed most attacks here. Floods and scans form dense groups, and the method looks for isolated points.</p>
      </Part>
      <Part title="One live test in an isolated network">
        <p>One container scanned 300 ports on another while normal web requests continued. All 300 attempts were flagged, none of the 23 web flows were, and the alert appeared 0.6 to 0.8 seconds after the scan began.</p>
        <p>This was one easy attack on a quiet network. It shows that the pipeline works, not how well it detects attacks in general.</p>
      </Part>
      <Part title="Security and quality">
        <Points items={[
          "Viewer, analyst and administrator roles, with changes recorded in an audit log",
          "Passwords hashed with Argon2, and a limit on failed sign-ins",
          "Uploaded captures deleted after analysis",
          "Model files loaded only if their SHA-256 checksum matches the registry",
          "84 backend tests against PostgreSQL and Redis, and 9 frontend tests, run again on every push",
        ]} />
        <Screenshot name="topology" />
      </Part>
      <Part title="What it does not prove">
        <Points items={[
          ["It has not been tested on a real network.", "Training and test data come from the same laboratory, so expect more false alarms elsewhere."],
          ["Some attacks are barely tested.", "The test set has only 13 web attack flows and one brute-force flow."],
          ["It detects but does not block.", "A flow is scored after it ends, so this is near real time."],
          ["Only IPv4 is analyzed.", "IPv6 packets are counted."],
        ]} />
      </Part>
    </CaseStudy>
  );
}
