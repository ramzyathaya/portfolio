import { dataset, layers, models } from "@/data/ids";
import { detectors } from "@/data/netsentry";
import { failover, policy } from "@/data/network";
import { loadTests, threats } from "@/data/payme";
import { asset } from "@/lib/asset";

const count = (n: number) => n.toLocaleString("en-US");
/** Two decimals, or three where rounding would wrongly show 100%. */
const percent = (n: number) => `${(n * 100).toFixed(n > 0.99995 ? 3 : 2)}%`;

/** Lets a wide table scroll inside the page on a phone, also from the keyboard. */
function Scroll({ label, note, children }: { label: string; note?: string; children: React.ReactNode }) {
  return (
    <div className="table">
      {note && <p className="note">{note}</p>}
      <div className="scroll" tabIndex={0} role="group" aria-label={`${label}, scrolls sideways on small screens`}>{children}</div>
    </div>
  );
}

const Head = ({ cells }: { cells: string[] }) => <thead><tr>{cells.map((c) => <th key={c} scope="col">{c}</th>)}</tr></thead>;

/* Secure Branch Network */

export function PolicyTable() {
  return (
    <Scroll label="Access policy">
      <table>
        <Head cells={["From", "To", "Allowed"]} />
        <tbody>{policy.map((p) => <tr key={p.from + p.to}><th scope="row">{p.from}</th><td>{p.to}</td><td>{p.allowed}</td></tr>)}</tbody>
      </table>
    </Scroll>
  );
}

export function FailoverTable() {
  return (
    <Scroll label="Failover results" note="Longest gap in replies from the headquarters server">
      <table>
        <Head cells={["How provider A fails", "BFD", "Run 1", "Run 2", "Run 3"]} />
        <tbody>
          {failover.map(({ scenario, bfd, runs }) => (
            <tr key={scenario + bfd}><th scope="row">{scenario}</th><td>{bfd}</td>{runs.map((s, i) => <td key={i} className={s > 10 ? "n fail" : "n"}>{s.toFixed(2)} s</td>)}</tr>
          ))}
        </tbody>
      </table>
    </Scroll>
  );
}

type BoxProps = { x: number; y: number; name: string; text?: string };
function Box({ x, y, name, text }: BoxProps) {
  return (
    <g>
      <rect x={x} y={y} width="230" height="76" fill="var(--ink)" />
      <text x={x + 115} y={y + (text ? 34 : 47)} className="name">{name}</text>
      {text && <text x={x + 115} y={y + 59}>{text}</text>}
    </g>
  );
}

export function TopologyDiagram() {
  return (
    <figure className="diagram">
      <svg viewBox="0 0 600 440" role="img" aria-label="Both branches reach headquarters through provider A. Each also has a backup tunnel through provider B.">
        <g fill="none" stroke="var(--ink)">
          <path d="M115 360V220L250 60M430 360L150 220" strokeWidth="10" />
          <path d="M485 360V220L350 60M170 360L450 220" strokeWidth="5" strokeDasharray="12 9" />
        </g>
        <Box x={185} y={4} name="Headquarters" text="4 VLANs, access rules" />
        <Box x={4} y={176} name="Provider A" /><Box x={366} y={176} name="Provider B" />
        <Box x={4} y={360} name="Branch 1" text="Staff and guest" /><Box x={366} y={360} name="Branch 2" text="Staff and guest" />
      </svg>
      <figcaption>Thick lines are the main tunnels. Dashed lines are the backups.</figcaption>
    </figure>
  );
}

/* NetSentry AI */

const screens = {
  overview: { alt: "NetSentry overview page with flow counts, open alerts, a traffic chart and an anomaly timeline", caption: "Overview page. All traffic shown is synthetic demo data." },
  alert: { alt: "NetSentry alert for a port scan, with severity, response buttons and the highest-scoring flow", caption: "One simulated port scan, 97 flows, one alert. Synthetic data." },
  topology: { alt: "NetSentry topology page: devices linked by lines, with mostly anomalous connections in orange", caption: "Device map built from synthetic flows. On orange lines, at least 20% of flows are anomalous." },
};

export function Screenshot({ name }: { name: keyof typeof screens }) {
  const { alt, caption } = screens[name], src = asset(`/projects/netsentry-${name}.webp`);
  return (
    <figure className="shot">
      <a href={src} aria-label={`Open full size: ${alt}`}><img src={src} width={1440} height={1000} loading="lazy" alt={alt} /></a>
      <figcaption>{caption}</figcaption>
    </figure>
  );
}

export function DetectorTable() {
  return (
    <Scroll label="Model results" note="28,413 test flows from CIC IoT-DIAD 2024">
      <table>
        <Head cells={["Model", "Uses labels", "Precision", "Recall", "F1", "False alarms"]} />
        <tbody>
          {detectors.map((d, i) => (
            <tr key={d.name} className={i === 0 ? "key" : undefined}><th scope="row">{d.name}</th><td>{d.labels}</td>{[d.precision, d.recall, d.f1].map((v, n) => <td key={n} className="n">{v.toFixed(1)}%</td>)}<td className="n">{d.falseAlarms.toFixed(2)}%</td></tr>
          ))}
        </tbody>
      </table>
    </Scroll>
  );
}

/* IoT intrusion detection */

export function DatasetChart() {
  const most = Math.max(...dataset.map((d) => d.rows));
  return (
    <figure className="bars">
      <dl>
        {dataset.map(({ name, rows }) => (
          <div key={name} className={rows < most ? "few" : undefined}><dt>{name}</dt><dd><i style={{ width: `calc((100% - 5rem) * ${rows / most})` }} />{count(rows)}</dd></div>
        ))}
      </dl>
      <figcaption>Flows per class after preprocessing. Web and BruteForce are the rare ones.</figcaption>
    </figure>
  );
}

export function Layers() {
  return (
    <table>
      <Head cells={["Layer, in order", "Details"]} />
      <tbody>{layers.map(({ name, detail }) => <tr key={name}><th scope="row">{name}</th><td>{detail}</td></tr>)}</tbody>
    </table>
  );
}

/** Dots, not bars, because the scale starts at 99.5%. */
export function ResultsTable() {
  return (
    <Scroll label="Model results" note="The dots sit on a scale from 99.5% to 100%, not from zero">
      <table>
        <Head cells={["Model", "Labels", "Macro-F1", "99.5% to 100%", "Accuracy"]} />
        <tbody>
          {models.map(({ name, labels, f1, acc }) => (
            <tr key={name + labels} className={labels === 30 ? "key" : undefined}>
              <th scope="row">{name}</th><td className="n">{labels}%</td><td className="n">{percent(f1)}</td>
              <td><span className="dot" aria-hidden="true"><i style={{ left: `${((f1 - 0.995) / 0.005) * 100}%` }} /></span></td>
              <td className="n">{percent(acc)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </Scroll>
  );
}

/* PayMe */

const phones = [
  { file: "payme-confirm", caption: "The cashier enters the amount", alt: "PayMe screen for a sale of Rp 100.000, with a number pad" },
  { file: "payme-qr", caption: "The app shows a code for this sale", alt: "PayMe screen with a QR code, waiting for payment" },
  { file: "payme-received", caption: "The payment is confirmed", alt: "PayMe screen with a green check mark and the words Pembayaran diterima, which means payment received" },
];

export function Phones() {
  return (
    <figure className="phones">
      <ul>{phones.map(({ file, caption, alt }) => <li key={file}><img src={asset(`/projects/${file}.webp`)} width={430} height={932} loading="lazy" alt={alt} /><p>{caption}</p></li>)}</ul>
      <figcaption>Interface designs from the project report, with demo data.</figcaption>
    </figure>
  );
}

export function SystemDiagram() {
  return (
    <figure className="diagram">
      <svg viewBox="0 0 600 440" role="img" aria-label="The mobile app talks to the API server. The server talks to the Midtrans payment gateway and the PostgreSQL database. The admin dashboard uses the same database.">
        <path d="M119 60L250 220M350 220L481 60M350 220L481 380M200 398H400" fill="none" stroke="var(--ink)" strokeWidth="10" />
        <Box x={4} y={4} name="Mobile app" text="Flutter, cashier" /><Box x={366} y={4} name="Midtrans" text="Payment gateway" />
        <Box x={185} y={182} name="API server" text="Go, REST, JWT" />
        <Box x={4} y={360} name="Admin dashboard" text="Next.js" /><Box x={366} y={360} name="PostgreSQL" text="Transactions, users" />
      </svg>
      <figcaption>The cashier’s app never contacts the payment gateway or the database directly.</figcaption>
    </figure>
  );
}

export function ThreatTable() {
  return (
    <Scroll label="Threat model">
      <table>
        <Head cells={["Threat", "Mitigation in the design", "STRIDE category", "Where"]} />
        <tbody>{threats.map((t) => <tr key={t.threat}><th scope="row">{t.threat}</th><td>{t.response}</td><td>{t.type}</td><td>{t.part}</td></tr>)}</tbody>
      </table>
    </Scroll>
  );
}

export function LoadNumbers() {
  return (
    <details>
      <summary>Show the numbers for all 30 runs</summary>
      <table>
        <Head cells={["Run", "95% of responses within", "Failed requests"]} />
        <tbody>{loadTests.map((t) => <tr key={t.run}><th scope="row">{t.run}</th><td className={t.p95 >= 1000 ? "n fail" : "n"}>{count(Math.round(t.p95))} ms</td><td className={t.failed > 0 ? "n fail" : "n"}>{t.failed}%</td></tr>)}</tbody>
      </table>
    </details>
  );
}
