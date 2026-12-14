import type { Chart } from "@/content/work";

// Charts are plain HTML tables with a drawn bar in the middle column.
// Every value is printed, so nothing depends on color or on hovering,
// and a screen reader gets an ordinary table.

const number = new Intl.NumberFormat("en-US");

function Bars({ chart }: { chart: Chart }) {
  const max = Math.max(...chart.rows.map((r) => r.value));
  return (
    <tbody>
      {chart.rows.map((row) => (
        <tr key={row.name}>
          <th
            scope="row"
            className="w-[42%] py-[0.4rem] pr-4 text-left align-middle font-normal sm:w-[13rem]"
          >
            {row.name}
          </th>
          <td className="py-[0.4rem] align-middle">
            <div className="flex items-center gap-3">
              <span
                aria-hidden="true"
                className="block h-3.5 min-w-[3px] rounded-r bg-accent"
                style={{ width: `${(row.value / max) * 82}%` }}
              />
              <span className="tabular-nums">{number.format(row.value)}</span>
            </div>
          </td>
        </tr>
      ))}
    </tbody>
  );
}

function Meters({ chart }: { chart: Chart }) {
  // On a phone each row stacks: the name, then the bar with its value.
  return (
    <tbody>
      {chart.rows.map((row) => {
        const total = row.total ?? 0;
        const share = total ? row.value / total : 0;
        return (
          <tr key={row.name} className="block py-2 sm:table-row sm:py-0">
            <th
              scope="row"
              className="block pb-1 text-left align-middle font-normal sm:table-cell sm:w-[13rem] sm:py-[0.45rem] sm:pr-4"
            >
              {row.name}
            </th>
            <td className="block align-middle sm:table-cell sm:py-[0.45rem]">
              <div className="flex items-center gap-3">
                <span
                  aria-hidden="true"
                  className="block h-2 flex-1 overflow-hidden rounded-full bg-mark"
                >
                  <span
                    className="block h-full rounded-full bg-accent"
                    style={{ width: `${share * 100}%` }}
                  />
                </span>
                <span className="w-[7.5rem] shrink-0 text-right tabular-nums">
                  <span className="font-semibold">{Math.round(share * 100)}%</span>
                  <span className="text-muted">
                    {" "}
                    {number.format(row.value)} of {number.format(total)}
                  </span>
                </span>
              </div>
            </td>
          </tr>
        );
      })}
    </tbody>
  );
}

export function ChartFigure({ chart }: { chart: Chart }) {
  return (
    <figure className="rounded-xl border border-line p-5 md:p-7">
      <table className="w-full border-collapse text-[0.95rem]">
        <caption className="mb-4 text-left">
          <span className="display block text-xl">{chart.title}</span>
          <span className="mt-1 block text-sm text-muted">
            Sample data, counted in {chart.unit}
          </span>
        </caption>
        <thead className="sr-only">
          <tr>
            <th scope="col">Name</th>
            <th scope="col">
              {chart.kind === "meters" ? "Share verified" : `Number of ${chart.unit}`}
            </th>
          </tr>
        </thead>
        {chart.kind === "meters" ? <Meters chart={chart} /> : <Bars chart={chart} />}
      </table>
      <figcaption className="mt-4 border-t border-line pt-4 text-sm text-muted">
        {chart.caption}
      </figcaption>
    </figure>
  );
}
