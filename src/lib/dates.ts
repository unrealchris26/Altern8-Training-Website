const DATE = new Intl.DateTimeFormat("en-AU", {
  day: "numeric",
  month: "long",
  year: "numeric",
  timeZone: "UTC",
});

/** "2025-03-18" → "18 March 2025" */
export const formatDate = (iso: string) => DATE.format(new Date(`${iso}T00:00:00Z`));
