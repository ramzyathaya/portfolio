import { models } from "@/data/ids";
import { detectors } from "@/data/netsentry";
import { failover } from "@/data/network";
import { loadTests } from "@/data/payme";
import { Race } from "./Race";

/** Recovery from a silent provider failure, with and without BFD. */
export function FailoverEvidence() {
  const silent = failover.filter((f) => f.scenario.startsWith("Link stays up"));
  const worst = (bfd: string) => Math.max(...silent.find((f) => f.bfd === bfd)!.runs);
  return (
    <figure className="board">
      <h3>How long a branch is cut off when a provider fails silently</h3>
      <Race lanes={[{ label: "With BFD", seconds: worst("On") }, { label: "Without BFD", seconds: worst("Off"), failed: true }]} />
      <figcaption>Longest gap in replies out of three runs each. BFD is a protocol that checks the path every 300 ms.</figcaption>
    </figure>
  );
}

/** One thousand attack flows, 40 per row. */
export function DetectionEvidence() {
  const caught = Math.round(detectors[0].recall * 10), rows = Math.floor(caught / 40), rest = caught % 40;
  const dots = (id: string) => (
    <pattern id={id} width="1" height="1" patternUnits="userSpaceOnUse"><circle cx=".5" cy=".5" r=".38" /></pattern>
  );
  return (
    <figure className="board">
      <h3>Of every 1,000 attack flows, {caught} were caught</h3>
      <svg viewBox="0 0 40 25" role="img" aria-label={`One thousand dots: ${caught} caught, ${1000 - caught} missed`}>
        <defs><g className="good">{dots("caught")}</g><g className="bad">{dots("missed")}</g></defs>
        <path d={`M0 0H40V${rows}H${rest}V${rows + 1}H0Z`} fill="url(#caught)" />
        <path d={`M40 ${rows}H${rest}V${rows + 1}H0V25H40Z`} fill="url(#missed)" />
      </svg>
      <p className="legend"><span><i className="good" />{caught} caught</span><span><i className="bad" />{1000 - caught} missed</span></p>
      <figcaption>Random Forest, tested on the last 20% of each recording.</figcaption>
    </figure>
  );
}

/** One hundred bars, one for each percent of the training labels. */
export function LabelEvidence() {
  const score = (name: string, labels: number) => `${(models.find((m) => m.name === name && m.labels === labels)!.f1 * 100).toFixed(2)}%`;
  return (
    <figure className="board sign">
      <div className="scores">
        <p><strong>{score("Semi-supervised 1D-CNN", 30)}</strong> Macro-F1 with 30% of the labels</p>
        <p><strong>{score("1D-CNN", 100)}</strong> same network with all of them</p>
      </div>
      <svg viewBox="0 0 100 10" preserveAspectRatio="none" role="img" aria-label="One hundred bars, thirty of them filled">
        <defs><pattern id="label" width="1" height="10" patternUnits="userSpaceOnUse"><rect width=".66" height="10" /></pattern></defs>
        <rect width="30" height="10" fill="url(#label)" /><rect x="30" width="70" height="10" fill="url(#label)" opacity=".2" />
      </svg>
      <figcaption>Each bar is 1% of the training data. The solid ones had labels.</figcaption>
    </figure>
  );
}

/** 95th-percentile response time for each load test run. */
export function LoadEvidence() {
  const top = 2000, limit = 1000, within = loadTests.filter((t) => t.p95 < limit).length;
  return (
    <figure className="board">
      <h3>{within} of {loadTests.length} load test runs kept 95% of responses under a second</h3>
      <div className="load" role="img" aria-label={`Slower runs: ${loadTests.filter((t) => t.p95 >= limit).map((t) => `run ${t.run}, ${(t.p95 / 1000).toFixed(2)} seconds`).join("; ")}`}>
        {loadTests.map((t) => <i key={t.run} className={t.p95 < limit ? "good" : "bad"} style={{ height: `${(t.p95 / top) * 100}%` }} />)}
        <span>1 second</span>
      </div>
      <figcaption>Each bar is one run. In the slowest two, some requests also failed.</figcaption>
    </figure>
  );
}
