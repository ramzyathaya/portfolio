import { ArrowRight } from "lucide-react";
import { dataset, layers, models } from "@/data/ids";

const number = (n: number) => n.toLocaleString("en-US");
/** Two decimals, or three where rounding would wrongly show 100%. */
const percent = (n: number) => `${(n * 100).toFixed(n > 0.99995 ? 3 : 2)}%`;

export function DatasetChart() {
  return (
    <figure>
      <table className="w-full">
        <caption className="small pb-3 text-left">Flows per class after preprocessing</caption>
        <thead className="sr-only"><tr><th>Class</th><th>Flows</th></tr></thead>
        <tbody>
          {dataset.map(({ name, rows }) => (
            <tr key={name}>
              <th scope="row" className="w-24 py-1.5 pr-3 text-left font-normal">{name}</th>
              <td className="py-1.5">
                <span className="flex items-center gap-3">
                  <span className="h-4 rounded-r-[4px] bg-[var(--chart)]" style={{ width: `calc((100% - 4.5rem) * ${rows / 60000})` }} />
                  <span className="small tabular-nums">{number(rows)}</span>
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </figure>
  );
}

export function Architecture() {
  return (
    <ol className="grid gap-2 sm:grid-cols-5 sm:gap-0">
      {layers.map(({ name, detail }, i) => (
        <li key={name} className="flex items-center gap-2 max-sm:flex-col max-sm:items-stretch">
          {i > 0 && <ArrowRight size={18} aria-hidden="true" className="shrink-0 self-center text-muted max-sm:rotate-90 sm:ml-2" />}
          <div className="card h-full grow p-3.5 leading-snug"><p className="font-semibold">{name}</p><p className="small mt-1">{detail}</p></div>
        </li>
      ))}
    </ol>
  );
}

/** Dot plot inside a real table. Dots rather than bars, because the axis starts at 99.5%. */
export function ResultsChart() {
  const at = (f1: number) => `${((f1 - 0.995) / 0.005) * 100}%`;
  return (
    <figure>
      <div className="mb-4 flex flex-wrap gap-x-6 gap-y-1 text-[15px]">
        <span className="flex items-center gap-2"><i className="size-2.5 rounded-full bg-[var(--chart)]" />Trained with some labels</span>
        <span className="flex items-center gap-2"><i className="size-2.5 rounded-full bg-muted" />Trained with all labels</span>
      </div>
      <div className="scroll" tabIndex={0} role="group" aria-label="Model results, scrolls sideways on small screens">
      <table className="data">
        <thead><tr><th scope="col">Model</th><th scope="col">Labels</th><th scope="col" className="hidden w-[38%] sm:table-cell"><span className="flex justify-between"><span>99.5%</span><span className="sr-only">Macro-F1 scale</span><span>100%</span></span></th><th scope="col">Macro-F1</th><th scope="col">Accuracy</th></tr></thead>
        <tbody>
          {models.map(({ name, labels, f1, acc }) => (
            <tr key={name + labels} className={labels === 30 ? "font-semibold" : ""}>
              <th scope="row" className={labels === 30 ? "!font-semibold" : "!font-normal"}>{name}</th>
              <td className="tabular-nums">{labels}%</td>
              <td className="hidden !align-middle sm:table-cell">
                <span aria-hidden="true" className="relative block h-px bg-line"><i className={`absolute size-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full ${labels < 100 ? "bg-[var(--chart)]" : "bg-muted"}`} style={{ left: at(f1) }} /></span>
              </td>
              <td className="tabular-nums">{percent(f1)}</td>
              <td className="tabular-nums">{percent(acc)}</td>
            </tr>
          ))}
        </tbody>
      </table>
      </div>
    </figure>
  );
}
