import { detectors } from "@/data/netsentry";

export function DetectorTable() {
  return (
    <div className="scroll" tabIndex={0} role="group" aria-label="Model results, scrolls sideways on small screens">
      <table className="data min-w-[600px] text-base">
        <caption className="small pb-3 text-left">28,413 test flows from CIC IoT-DIAD 2024</caption>
        <thead><tr><th scope="col">Model</th><th scope="col">Uses labels</th><th scope="col">Precision</th><th scope="col">Recall</th><th scope="col">F1</th><th scope="col">False alarms</th></tr></thead>
        <tbody>
          {detectors.map((d) => (
            <tr key={d.name}><th scope="row">{d.name}</th><td>{d.labels}</td>{[d.precision, d.recall, d.f1].map((v, i) => <td key={i} className="tabular-nums">{v.toFixed(1)}%</td>)}<td className="tabular-nums">{d.falseAlarms.toFixed(2)}%</td></tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
