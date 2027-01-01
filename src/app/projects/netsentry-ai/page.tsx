import { CaseStudy, caseMetadata, Part, Steps } from "@/components/case/CaseStudy";
import { DetectorTable } from "@/components/case/NetSentryFigures";
import { GitHubIcon } from "@/components/BrandIcons";
import { NetSentryScreen } from "@/components/NetSentryScreens";
import { projects } from "@/data/projects";

const slug = "netsentry-ai";
export const metadata = caseMetadata(slug);
const github = projects.find((p) => p.slug === slug)?.github;

export default function Page() {
  return (
    <CaseStudy slug={slug} visual={<NetSentryScreen name="overview" />}
      facts={[["Type", "Personal project, 2026"], ["Inputs", "Live capture, PCAP, CSV, demo data"], ["Tools", "FastAPI, React, scikit-learn, PostgreSQL, Redis"], ["Built with", "AI assistance (Claude Code)"]]}>
      <Part title="What NetSentry does">
        <p>NetSentry AI turns network packets into flows, which are summaries of one conversation between two devices. A model scores each flow, and related suspicious flows become one alert that an analyst can investigate, comment on and close.</p>
        <p className="text-muted">It runs with one Docker Compose command. A built-in generator provides demo traffic, which is labeled as synthetic on every page.</p>
        {github && <div><a className="btn btn-main" href={github}><GitHubIcon size={17} /> View the code on GitHub</a></div>}
      </Part>
      <Part title="The problem: a score alone does not help">
        <p>A detection model can mark hundreds of flows during one port scan. A list of scores does not say what happened, which device to check first or why the model reacted.</p>
        <p className="font-semibold">How can model output become something an analyst can act on?</p>
      </Part>
      <Part title="From packet to alert">
        <Steps items={[
          ["Collect", "A capture agent reads packet headers on the monitored computer, or the user uploads a PCAP or CSV file. Payload is never stored."],
          ["Score", "Each flow is scored when it ends: when the connection closes, after 15 seconds of silence, or after 120 seconds."],
          ["Explain", "SHAP shows which features pushed the score up or down."],
          ["Group", "Related flows become one alert with a pattern, such as a port scan or repeated logins, and a severity."],
          ["Show", "New flows and alerts reach the dashboard through a WebSocket."],
        ]} />
        <NetSentryScreen name="alert" />
      </Part>
      <Part title="Testing the model on later traffic">
        <p>The model is trained on the earlier part of each recording and tested on the last 20%. Timestamps, IP addresses and raw port numbers are left out, because they can reveal which recording a flow came from instead of how it behaves.</p>
        <DetectorTable />
        <p>Random Forest is the active model. Isolation Forest learns without labels, but it missed most attacks here: floods and scans form dense groups, while the method looks for isolated points.</p>
      </Part>
      <Part title="Live detection test">
        <p>In an isolated Docker network, one container scanned 300 ports on another while normal web requests continued. All 300 attempts were flagged, none of the 23 web flows were, and the alert appeared 0.6 to 0.8 seconds after the scan began.</p>
        <p className="text-muted">This was one easy type of attack on a quiet network, so it shows that the pipeline works, not a general detection rate.</p>
      </Part>
      <Part title="Topology">
        <NetSentryScreen name="topology" />
      </Part>
      <Part title="Security and quality">
        <ul className="dash">
          <li>Viewer, analyst and administrator roles, with changes recorded in an audit log</li>
          <li>Passwords hashed with Argon2, and a limit on failed sign-ins</li>
          <li>Uploaded captures are deleted after analysis</li>
          <li>Model files load only if their SHA-256 checksum matches the registry</li>
          <li>84 backend tests, run against PostgreSQL and Redis, and 9 frontend tests</li>
          <li>Every push to GitHub runs these tests again and starts the full application in Docker</li>
        </ul>
      </Part>
      <Part title="Limitations and next steps">
        <ul className="dash">
          <li><span><strong className="font-semibold">It has not been tested on a real network.</strong> Training and test data come from the same laboratory, so expect more false alarms elsewhere.</span></li>
          <li><span><strong className="font-semibold">Some attacks are barely tested.</strong> The test set has only 13 web attack flows and one brute-force flow.</span></li>
          <li><span><strong className="font-semibold">It detects but does not block.</strong> A flow is scored after it ends, so this is near real time.</span></li>
          <li><span><strong className="font-semibold">Only IPv4 is analyzed.</strong> IPv6 packets are counted.</span></li>
        </ul>
      </Part>
    </CaseStudy>
  );
}
