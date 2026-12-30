import { failover, policy } from "@/data/network";

export function PolicyTable() {
  return (
    <div className="scroll" tabIndex={0} role="group" aria-label="Access policy table, scrolls sideways on small screens">
      <table className="data min-w-[480px] text-base">
        <thead><tr><th scope="col">From</th><th scope="col">To</th><th scope="col">Allowed</th></tr></thead>
        <tbody>{policy.map((p) => <tr key={p.from + p.to}><th scope="row">{p.from}</th><td>{p.to}</td><td className="text-muted">{p.allowed}</td></tr>)}</tbody>
      </table>
    </div>
  );
}

export function FailoverTable() {
  return (
    <div className="scroll" tabIndex={0} role="group" aria-label="Failover results, scrolls sideways on small screens">
      <table className="data min-w-[560px] text-base">
        <caption className="small pb-3 text-left">Longest gap in replies from the headquarters server, in three runs</caption>
        <thead><tr><th scope="col">ISP-A failure</th><th scope="col">BFD</th><th scope="col">Run 1</th><th scope="col">Run 2</th><th scope="col">Run 3</th></tr></thead>
        <tbody>
          {failover.map(({ scenario, bfd, runs }) => (
            <tr key={scenario + bfd}><th scope="row">{scenario}</th><td>{bfd}</td>{runs.map((s, i) => <td key={i} className="whitespace-nowrap tabular-nums">{s.toFixed(2)} s</td>)}</tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
