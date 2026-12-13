const opts = (month: "short" | "long") => ({ month, year: "numeric", timeZone: "UTC" }) as const;

/** "Aug 2025" */
export const monthYear = (date: string) =>
  new Date(`${date.slice(0, 10)}T00:00:00Z`).toLocaleDateString("en-GB", opts("short"));

/** "3 August 2025" */
export const longDate = (date: string) =>
  new Date(`${date.slice(0, 10)}T00:00:00Z`).toLocaleDateString("en-GB", { ...opts("long"), day: "numeric" });
