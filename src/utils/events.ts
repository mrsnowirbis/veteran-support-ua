// Receives visitor-visible entries from the existing loadContent pipeline.
export const latestEvents = <T extends { data: { date: Date } }>(events: readonly T[]) =>
  [...events].sort((a, b) => +b.data.date - +a.data.date).slice(0, 3)
