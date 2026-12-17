import { Fragment, type ReactNode } from "react";

// Keeps number ranges like "3-4" on one line, so a quote never breaks
// after the hyphen. The text itself is unchanged.
export function keepRanges(text: string): ReactNode {
  return text.split(/(\d+-\d+)/).map((part, i) =>
    i % 2 ? (
      <span key={i} className="whitespace-nowrap">
        {part}
      </span>
    ) : (
      <Fragment key={i}>{part}</Fragment>
    ),
  );
}
