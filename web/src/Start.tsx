import { Count } from "./Answer.tsx";
import { EXAMPLES, exampleLabel } from "./cohort.ts";
import type { CountResult, Definition, YearCount } from "./types.ts";

export interface StartProps {
  total: CountResult | null;   // the count of the current (empty) definition; null while it is counted
  busy: boolean;
  minCell: number;
  onExample: (d: Definition) => void;
}

export function Sparkline({years, minCell, label}: {years: YearCount[]; minCell: number; label: string}) {
  if (years.length === 0) return null;
  const max = Math.max(1, ...years.map((y) => y.patients ?? 0));
  // same rule as barPct (issue 100: the one that encodes this rule)
  const height = (n: number | null) => Math.min(100, Math.max(2, ((n ?? minCell) / max) * 100));
  return (
    <figure className="spark">
      <div className="spark-bars" aria-hidden="true">
        {years.map((y) => (
          <span key={y.year} className={["vbar", y.patients == null && "hatched", !y.complete && "partial"].filter(Boolean).join(" ")}
            style={{height: `${height(y.patients)}%`}} />
        ))}
      </div>
      <figcaption>{label}, {Math.min(...years.map((y) => y.year))}–{Math.max(...years.map((y) => y.year))}</figcaption>
    </figure>
  );
}

/** The answer column for an empty definition: how it works, example cohorts (no counts), the total, a sparkline. */
export function Start({total, busy, minCell, onExample}: StartProps) {
  return (
    <section className="start" aria-labelledby="start-h">
      <p className="intro">How many of our sequenced patients fit your study? Pick who in the builder, add criteria,
        then copy a feasibility statement. Counts under {minCell} show as {`<${minCell}`}. Counts here are exact; the
        public page rounds them to the nearest 10.</p>
      <h3 id="start-h">Start from an example</h3>
      <ul className="examples">
        {EXAMPLES.map((d) => (
          <li key={d.name} className="card example">
            <h4>{d.name}</h4>
            <p className="sub">{exampleLabel(d)}</p>
            <button type="button" className="btn-secondary" aria-label={`Use example: ${d.name}`}
              onClick={() => onExample(d)}>Use →</button>
          </li>
        ))}
      </ul>
      {total
        ? <p className="total">Discover covers <Count n={total.patients} minCell={total.min_cell} /> patients sequenced by Caris and FMI.</p>
        : busy && <p className="total">Counting…</p>}
      {total && <Sparkline years={total.by_year} minCell={total.min_cell} label="Patients by year of first sample" />}
    </section>
  );
}
