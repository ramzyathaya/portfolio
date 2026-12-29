import { loadTests, threats } from "@/data/payme";

function Box({ x, y, title, text }: { x: number; y: number; title: string; text: string }) {
  return (
    <g>
      <rect x={x} y={y} width="180" height="72" rx="12" fill="var(--panel-solid)" stroke="var(--line)" />
      <text x={x + 90} y={y + 32} textAnchor="middle" fill="var(--ink)" fontSize="16" fontWeight="600">{title}</text>
      <text x={x + 90} y={y + 54} textAnchor="middle" fill="var(--muted)" fontSize="14">{text}</text>
    </g>
  );
}

export function SystemDiagram() {
  const line = { stroke: "var(--muted)", strokeWidth: 1.5, fill: "none", markerEnd: "url(#tip)", markerStart: "url(#tip)" };
  return (
    <div className="scroll" tabIndex={0} role="group" aria-label="System architecture diagram, scrolls sideways on small screens">
      <svg viewBox="0 0 760 310" className="w-full min-w-[620px]" role="img" aria-label="The mobile app connects to the API server, which connects to the Midtrans payment gateway and the PostgreSQL database. The admin dashboard connects to the same database.">
        <defs><marker id="tip" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L8 4L0 8z" fill="var(--muted)" /></marker></defs>
        <path d="M182 56H240Q260 56 260 76V122Q260 142 280 142H288" {...line} /><path d="M182 254H578" {...line} />
        <path d="M472 142H480Q500 142 500 122V76Q500 56 520 56H578" {...line} /><path d="M472 168H480Q500 168 500 188V212Q500 232 520 232H578" {...line} />
        <Box x={0} y={20} title="Mobile app" text="Flutter, cashier" /><Box x={0} y={218} title="Admin dashboard" text="Next.js, web" />
        <Box x={290} y={119} title="API server" text="Go, REST, JWT" />
        <Box x={580} y={20} title="Midtrans" text="Payment gateway" /><Box x={580} y={218} title="PostgreSQL" text="Transactions, users" />
      </svg>
    </div>
  );
}

export function ThreatTable() {
  return (
    <div className="scroll" tabIndex={0} role="group" aria-label="Threat model table, scrolls sideways on small screens">
      <table className="data min-w-[620px] text-base">
        <thead><tr><th scope="col">Threat</th><th scope="col">Mitigation specified</th><th scope="col">STRIDE category</th><th scope="col">Where</th></tr></thead>
        <tbody>{threats.map((t) => <tr key={t.threat}><th scope="row">{t.threat}</th><td>{t.response}</td><td className="text-muted">{t.type}</td><td className="text-muted">{t.part}</td></tr>)}</tbody>
      </table>
    </div>
  );
}

export function LoadTestChart() {
  const max = 2000, ms = (n: number) => `${Math.round(n).toLocaleString("en-US")} ms`;
  return (
    <figure>
      <figcaption className="small mb-7">Response time that 95% of requests stayed under (p95), for each of the 30 test runs</figcaption>
      <div aria-hidden="true" className="relative ml-14 h-56">
        {[0, 500, 1500, 2000].map((v) => <div key={v} className="absolute inset-x-0 border-t border-line" style={{ bottom: `${(v / max) * 100}%` }}><span className="small absolute -left-14 -top-3 w-11 text-right !text-[13px] tabular-nums">{v.toLocaleString("en-US")}</span></div>)}
        <div className="absolute inset-0 flex items-end gap-[2px]">
          {loadTests.map(({ run, p95, failed }) => (
            <div key={run} className="group relative flex h-full flex-1 items-end justify-center">
              <div className="w-full max-w-6 rounded-t-[4px] bg-[var(--chart)] group-hover:opacity-75" style={{ height: `${(p95 / max) * 100}%` }} />
              <div className={`pointer-events-none absolute z-10 hidden whitespace-nowrap rounded-lg border border-line bg-bg px-3 py-1.5 text-sm group-hover:block ${run > 15 ? "right-1/2" : "left-1/2"}`} style={{ bottom: `min(${(p95 / max) * 100 + 3}%, 80%)` }}>Run {run}: {ms(p95)}, {failed}% failed</div>
            </div>
          ))}
        </div>
        <div className="pointer-events-none absolute inset-x-0 border-t-[1.5px] border-dashed border-muted" style={{ bottom: "50%" }}><span className="absolute -top-7 left-0 rounded bg-bg px-1 text-sm">1,000 ms limit</span></div>
      </div>
      <div aria-hidden="true" className="small ml-14 mt-2 flex justify-between !text-[13px]"><span>Run 1</span><span>Run 30</span></div>
      <details className="mt-4">
        <summary className="link cursor-pointer">Show the numbers</summary>
        <div className="scroll max-h-72 overflow-y-auto" tabIndex={0} role="group" aria-label="Load test results">
          <table className="data text-base tabular-nums">
            <thead><tr><th scope="col">Run</th><th scope="col">p95</th><th scope="col">Failed requests</th></tr></thead>
            <tbody>{loadTests.map((t) => <tr key={t.run}><th scope="row">{t.run}</th><td>{ms(t.p95)}</td><td>{t.failed}%</td></tr>)}</tbody>
          </table>
        </div>
      </details>
    </figure>
  );
}
