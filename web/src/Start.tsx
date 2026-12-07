import { Count, YearChart } from "./Answer.tsx";
import { EXAMPLES, exampleLabel } from "./cohort.ts";
import type { CountResult, Definition } from "./types.ts";

export interface StartProps {
  total: CountResult | null;   // the count of the current (empty) definition; null while it is counted
  busy: boolean;
  minCell: number;
  onExample: (d: Definition) => void;
}

/** The answer column for an empty definition: how it works, example cohorts (no counts), the total, a sparkline. */
export function Start({total, busy, minCell, onExample}: StartProps) {
  return (
    <section className="start" aria-labelledby="start-h">
      <p className="intro">How many of our sequenced patients fit your study? Choose tumor types and add gene or biomarker
        criteria on the left, or start from an example, then copy a feasibility statement. Counts under {minCell} show as {`<${minCell}`}. Counts here are exact; the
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
      {total && <YearChart years={total.by_year} minCell={total.min_cell} caption="Patients by year of first sample" />}
    </section>
  );
}
