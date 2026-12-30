import { Fragment, type ReactNode } from "react";

/**
 * Fill-in-the-blank gaps, written many ways in our content ("____", "______", "\_\_\_", "(i)____", "[blank]"),
 * are all drawn the same way: a neat underlined gap, labelled (i), (ii)… where a question has several.
 */
export const BLANK_RE = /(?:\(\s*(i{1,3}|iv|v|vi)\s*\)\s*)?(?:(?:\\_){2,}|_{2,}|\[\s*blank\s*\]|\(\s*blank\s*\))/gi;

export function BlankGap({ label }: { label?: string }) {
  return (
    <span
      className="inline-flex items-end justify-center align-baseline min-w-[4.5em] mx-1 border-b-2 border-slate-400 text-[0.7em] font-sans font-semibold text-slate-400 leading-none pb-0.5"
      aria-label={label ? `blank ${label}` : "blank"}
      role="img"
    >
      {label ? `(${label.toLowerCase()})` : "\u00a0"}
    </span>
  );
}

/** Plain text with its blanks drawn as gaps. */
export function withBlanks(text: string, keyBase = "bl"): ReactNode[] {
  const out: ReactNode[] = [];
  let last = 0;
  let m: RegExpExecArray | null;
  let i = 0;
  const re = new RegExp(BLANK_RE.source, "gi");
  while ((m = re.exec(text))) {
    if (m.index > last) out.push(text.slice(last, m.index));
    out.push(<BlankGap key={`${keyBase}-${i++}`} label={m[1]} />);
    last = m.index + m[0].length;
  }
  if (last < text.length) out.push(text.slice(last));
  return out;
}

export function WithBlanks({ text }: { text: string }) {
  return <>{withBlanks(text || "").map((n, i) => <Fragment key={i}>{n}</Fragment>)}</>;
}
