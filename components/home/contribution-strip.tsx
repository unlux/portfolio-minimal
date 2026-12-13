import type { Contributions } from "@/lib/github";

const CELL = 5;
const GAP = 2;
const OPACITY = [0.07, 0.16, 0.34, 0.58, 1] as const;

/** GitHub's year of contributions as a static strip, one cell per day. */
export function ContributionStrip({ data, label }: { data: Contributions; label: string }) {
  // GitHub's own levels are scaled to the busiest day, which flattens a steady
  // year into one shade. Quartiles of this year's counts show the rhythm.
  const counts = data.weeks.flat().map((d) => d.count).sort((a, b) => a - b);
  const q = (p: number) => counts[Math.floor(p * (counts.length - 1))];
  const cuts = [q(0.25), q(0.5), q(0.75)];
  const level = (n: number) => (n === 0 ? 0 : n <= cuts[0] ? 1 : n <= cuts[1] ? 2 : n <= cuts[2] ? 3 : 4);
  const step = CELL + GAP;
  const width = data.weeks.length * step - GAP;
  const height = 7 * step - GAP;
  return (
    <svg
      className="strip"
      viewBox={`0 0 ${width} ${height}`}
      width={width}
      height={height}
      fill="currentColor"
      role="img"
      aria-label={label}
    >
      {data.weeks.flatMap((week, x) =>
        week.map((day) => {
          const y = new Date(`${day.date}T00:00:00Z`).getUTCDay();
          return (
            <rect
              key={day.date}
              x={x * step}
              y={y * step}
              width={CELL}
              height={CELL}
              opacity={OPACITY[level(day.count)]}
            />
          );
        })
      )}
    </svg>
  );
}
