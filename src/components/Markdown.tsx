import Link from "next/link";
import { Fragment, type ReactNode } from "react";
import { BLANK_RE, BlankGap } from "@/components/Blank";

/**
 * A small, safe Markdown renderer for lessons and word notes. Raw HTML is never rendered.
 * Handles: ## headings, paragraphs, bullet and numbered lists (with nested bullets), > passages, tables, --- dividers,
 * **bold**, *italic*, `code`, [links](/path), fill-in blanks (drawn as gaps), answer choices (A–F, shown as options with no
 * give-away links) and answers (hidden behind "Show answer" so readers try first).
 */

const OPTION_RE = /^\s*(?:[-*+]\s+)?\(?([A-F])[).]\s+(.+)$/;
const ITEM_RE = /^(\s*)([-*+]|\d+[.)])\s+(.*)$/;
const ANSWER_RE = /^(?:\*\*)?\s*(?:correct\s+)?answers?(?:\s+and\s+(?:why|explanation))?\s*(?:\*\*)?\s*[:\-–]/i;
const ANSWER_HEADING_RE = /^#{2,4}\s+(?:the\s+)?(?:correct\s+)?answers?(?:\s+(?:and|&)\s+(?:explanation|why|reasoning))?\s*$/i;
const STOP_RE = /^\*\*\s*(question|directions|passage|stimulus|task|example|prompt|sample)/i;
const QUIZ_PATH_RE = /(^|[\s(])\/(gre|gmat|ielts|toefl|sat|pte)-weekly-challenge(#quiz)?(?=[\s).,;:!?]|$)/gi;

const unescape = (s: string) =>
  s
    .replace(/\$\\(?:rightarrow|to)\$/g, "→")
    .replace(/\$\\leftarrow\$/g, "←")
    .replace(/((?:\\_){2,}|_{2,}|\[\s*blank\s*\])\s+([,.;:!?])/gi, "$1$2")
    .replace(/\$\\times\$/g, "×")
    .replace(/\\([_*#[\]()>`|~-])/g, "$1");
const stripLinks = (s: string) => s.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, "$1");

function richText(text: string, keyBase: string): ReactNode[] {
  const out: ReactNode[] = [];
  const re = /(\[([^\]]+)\]\(([^)\s]+)\))|(\*\*([^*]+)\*\*)|(\*([^*\s][^*]*)\*)|(`([^`]+)`)/g;
  let last = 0;
  let m: RegExpExecArray | null;
  let i = 0;
  while ((m = re.exec(text))) {
    if (m.index > last) out.push(quizLinks(text.slice(last, m.index), `${keyBase}-t${i}`));
    const k = `${keyBase}-${i++}`;
    if (m[1]) {
      const href = m[3];
      const internal = href.startsWith("/");
      const safe = internal || /^https?:\/\//.test(href);
      out.push(
        !safe ? (
          m[2]
        ) : internal ? (
          <Link key={k} href={href} className="text-blue-700 font-medium underline decoration-blue-200 underline-offset-2 hover:decoration-blue-600">
            {m[2]}
          </Link>
        ) : (
          <a key={k} href={href} rel="noopener noreferrer" target="_blank" className="text-blue-700 font-medium underline decoration-blue-200 underline-offset-2 hover:decoration-blue-600">
            {m[2]}
          </a>
        )
      );
    } else if (m[4]) out.push(<strong key={k} className="font-semibold text-slate-900">{richText(m[5], k)}</strong>);
    else if (m[6]) out.push(<em key={k}>{m[7]}</em>);
    else if (m[8]) out.push(<code key={k} className="px-1 rounded bg-slate-100 text-[0.9em]">{m[9]}</code>);
    last = m.index + m[0].length;
  }
  if (last < text.length) out.push(quizLinks(text.slice(last), `${keyBase}-t${i}`));
  return out;
}

/** A bare "/gre-weekly-challenge#quiz" in the text becomes a proper link. */
function quizLinks(text: string, keyBase: string): ReactNode {
  const parts: ReactNode[] = [];
  let last = 0;
  let m: RegExpExecArray | null;
  const re = new RegExp(QUIZ_PATH_RE.source, "gi");
  let i = 0;
  while ((m = re.exec(text))) {
    const start = m.index + m[1].length;
    if (start > last) parts.push(text.slice(last, start));
    const exam = m[2].toUpperCase();
    parts.push(
      <Link key={`${keyBase}-q${i++}`} href={`/${m[2].toLowerCase()}-weekly-challenge#quiz`} className="text-blue-700 font-medium underline decoration-blue-200 underline-offset-2">
        this Sunday&apos;s {exam} quiz
      </Link>
    );
    last = m.index + m[0].length;
  }
  if (!parts.length) return text;
  if (last < text.length) parts.push(text.slice(last));
  return <Fragment key={keyBase}>{parts}</Fragment>;
}

function inline(text: string, keyBase: string): ReactNode[] {
  const out: ReactNode[] = [];
  const re = new RegExp(BLANK_RE.source, "gi");
  let last = 0;
  let m: RegExpExecArray | null;
  let i = 0;
  while ((m = re.exec(text))) {
    if (m.index > last) out.push(...richText(unescape(text.slice(last, m.index)), `${keyBase}-s${i}`));
    out.push(<BlankGap key={`${keyBase}-b${i++}`} label={m[1]} />);
    last = m.index + m[0].length;
  }
  if (last < text.length) out.push(...richText(unescape(text.slice(last)), `${keyBase}-s${i}`));
  return out;
}

/** One line of text with **bold**, *italic*, links and blanks, for short fields like memory tricks. */
export function MdInline({ text }: { text: string }) {
  return <>{inline(text || "", "i")}</>;
}

type Block = { kind: "h" | "p" | "list" | "options" | "quote" | "hr" | "table"; node: ReactNode; raw: string };
type Item = { text: string; children: Item[]; ordered: boolean; num: number };

function renderItems(items: Item[], k: string): ReactNode {
  const ordered = items[0]?.ordered;
  const li = items.map((it, j) => (
    <li key={`${k}-${j}`} className="pl-1">
      {inline(it.text, `${k}-${j}`)}
      {it.children.length > 0 && <div className="mt-1.5">{renderItems(it.children, `${k}-${j}c`)}</div>}
    </li>
  ));
  return ordered ? (
    <ol start={items[0].num || 1} className="list-decimal pl-6 space-y-2 my-5 marker:text-slate-400 marker:font-semibold">{li}</ol>
  ) : (
    <ul className="list-disc pl-6 space-y-2 my-5 marker:text-slate-300">{li}</ul>
  );
}

function parseBlocks(source: string): Block[] {
  const lines = source.replace(/\r\n/g, "\n").replace(/\t/g, "    ").split("\n");
  const blocks: Block[] = [];
  let i = 0;
  let n = 0;
  const isBreak = (l: string) => /^(#{1,4}\s|>|\s*(---|\*\*\*)\s*$|\|)/.test(l) || OPTION_RE.test(l) || ITEM_RE.test(l);
  while (i < lines.length) {
    const line = lines[i];
    const k = `b${n++}`;
    if (!line.trim()) { i++; continue; }

    if (/^\s*(---+|\*\*\*+|___+)\s*$/.test(line)) {
      blocks.push({ kind: "hr", node: <hr key={k} className="my-10 border-slate-200" />, raw: line });
      i++; continue;
    }

    const h = /^(#{1,4})\s+(.*)$/.exec(line);
    if (h) {
      const level = Math.min(4, Math.max(2, h[1].length));
      const text = inline(h[2].replace(/\s+#+\s*$/, ""), k);
      blocks.push({
        kind: "h",
        raw: line,
        node: level === 2
          ? <h2 key={k} className="text-2xl sm:text-[1.65rem] font-bold tracking-tight text-slate-900 mt-12 mb-4">{text}</h2>
          : level === 3
            ? <h3 key={k} className="text-xl font-bold text-slate-900 mt-10 mb-3">{text}</h3>
            : <h4 key={k} className="text-lg font-semibold text-slate-900 mt-8 mb-2">{text}</h4>,
      });
      i++; continue;
    }

    // Answer choices: two or more lines A), B), C)… (bulleted or not, blank lines between allowed)
    if (OPTION_RE.test(line)) {
      const opts: { letter: string; text: string }[] = [];
      let j = i;
      while (j < lines.length) {
        if (!lines[j].trim()) { if (j + 1 < lines.length && OPTION_RE.test(lines[j + 1])) { j++; continue; } break; }
        const m = OPTION_RE.exec(lines[j]);
        if (!m) break;
        const expected = String.fromCharCode(65 + opts.length);
        if (m[1] !== expected) break;
        opts.push({ letter: m[1], text: m[2] });
        j++;
      }
      if (opts.length >= 2) {
        blocks.push({
          kind: "options",
          raw: lines.slice(i, j).join("\n"),
          node: (
            <ol key={k} className="my-5 grid gap-2" aria-label="Answer choices">
              {opts.map((o) => (
                <li key={o.letter} className="flex items-start gap-3 rounded-xl border border-slate-200 bg-slate-50/60 px-4 py-2.5">
                  <span className="mt-0.5 inline-flex h-6 w-6 flex-none items-center justify-center rounded-full bg-white border border-slate-300 text-xs font-bold text-slate-600">{o.letter}</span>
                  <span className="text-slate-800">{inline(stripLinks(o.text), `${k}-${o.letter}`)}</span>
                </li>
              ))}
            </ol>
          ),
        });
        i = j; continue;
      }
    }

    // Lists, with nested items (indented, or bullets directly under a numbered item)
    const first = ITEM_RE.exec(line);
    if (first) {
      const root: Item[] = [];
      const stack: { indent: number; items: Item[] }[] = [{ indent: first[1].length, items: root }];
      let prevOrdered = /\d/.test(first[2]);
      while (i < lines.length) {
        const l = lines[i];
        if (!l.trim()) {
          const next = lines[i + 1] || "";
          const nm = ITEM_RE.exec(next);
          if (nm && !OPTION_RE.test(next) && (/\d/.test(nm[2]) === /\d/.test(first[2]) || nm[1].length > stack[0].indent)) { i++; continue; }
          break;
        }
        const m = ITEM_RE.exec(l);
        if (!m || (OPTION_RE.test(l) && root.length > 0)) {
          // a continuation line of the last item
          if (/^\s{2,}\S/.test(l) && !isBreak(l.trimStart())) {
            const top = stack[stack.length - 1].items;
            if (top.length) top[top.length - 1].text += " " + l.trim();
            i++; continue;
          }
          break;
        }
        const ordered = /\d/.test(m[2]);
        let indent = m[1].length;
        // a bullet written right under a numbered item, without indenting, still belongs to it
        if (!ordered && prevOrdered && indent <= stack[0].indent && root.length && root[0].ordered) indent = stack[0].indent + 2;
        while (stack.length > 1 && indent < stack[stack.length - 1].indent) stack.pop();
        let level = stack[stack.length - 1];
        if (indent > level.indent && level.items.length) {
          const parent = level.items[level.items.length - 1];
          stack.push({ indent, items: parent.children });
          level = stack[stack.length - 1];
        } else if (level.items.length && level.items[0].ordered !== ordered && stack.length === 1) {
          break; // a different kind of list starts here
        }
        level.items.push({ text: m[3], children: [], ordered, num: ordered ? parseInt(m[2], 10) : 0 });
        if (stack.length === 1) prevOrdered = ordered;
        i++;
      }
      if (!root.length) { // nothing parsed: show the line as plain text so the parser always moves on
        blocks.push({ kind: "p", raw: line, node: <p key={k} className="my-5">{inline(line.trim(), k)}</p> });
        i++;
        continue;
      }
      blocks.push({ kind: "list", node: <Fragment key={k}>{renderItems(root, k)}</Fragment>, raw: line });
      continue;
    }

    if (/^>\s?/.test(line)) {
      const quote: string[] = [];
      while (i < lines.length && /^>\s?/.test(lines[i])) {
        quote.push(lines[i].replace(/^>\s?/, ""));
        i++;
      }
      blocks.push({
        kind: "quote",
        raw: quote.join("\n"),
        node: (
          <blockquote key={k} className="my-6 rounded-2xl border border-slate-200 bg-slate-50 px-5 py-4 text-slate-800 leading-relaxed">
            {quote.filter((q) => q.trim()).map((q, j) => (
              <p key={j} className="my-1.5">{inline(q.replace(/\s{2,}$/, ""), `${k}-${j}`)}</p>
            ))}
          </blockquote>
        ),
      });
      continue;
    }

    if (/^\|/.test(line)) {
      const rows: string[][] = [];
      while (i < lines.length && /^\|/.test(lines[i])) {
        if (!/^\|?\s*:?-{2,}/.test(lines[i])) rows.push(lines[i].replace(/^\||\|\s*$/g, "").split("|").map((c) => c.trim()));
        i++;
      }
      const [head, ...body] = rows;
      blocks.push({
        kind: "table",
        raw: line,
        node: (
          <div key={k} className="my-6 overflow-x-auto rounded-xl border border-slate-200">
            <table className="w-full text-left text-[0.95rem]">
              {head && (
                <thead className="bg-slate-50 text-slate-600">
                  <tr>{head.map((c, j) => <th key={j} className="px-4 py-2.5 font-semibold">{inline(c, `${k}-h${j}`)}</th>)}</tr>
                </thead>
              )}
              <tbody>
                {body.map((r, ri) => (
                  <tr key={ri} className="border-t border-slate-100">
                    {r.map((c, j) => <td key={j} className="px-4 py-2.5 align-top">{inline(c, `${k}-${ri}-${j}`)}</td>)}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ),
      });
      continue;
    }

    const para: string[] = [];
    while (i < lines.length && lines[i].trim() && !isBreak(lines[i])) {
      para.push(lines[i].trim());
      i++;
    }
    if (!para.length) { i++; continue; }
    const raw = para.join(" ");
    blocks.push({ kind: "p", raw, node: <p key={k} className="my-5">{inline(raw, k)}</p> });
  }
  return blocks;
}

/** Answers and their explanations sit behind "Show answer", so readers try each question first. */
function groupAnswers(blocks: Block[]): ReactNode[] {
  const out: ReactNode[] = [];
  for (let i = 0; i < blocks.length; i++) {
    const b = blocks[i];
    const headingStart = b.kind === "h" && ANSWER_HEADING_RE.test(b.raw);
    if ((b.kind === "p" && ANSWER_RE.test(b.raw)) || headingStart) {
      const inside: ReactNode[] = headingStart ? [] : [b.node];
      let j = i + 1;
      while (j < blocks.length && blocks[j].kind !== "h" && blocks[j].kind !== "hr" && !(blocks[j].kind === "p" && STOP_RE.test(blocks[j].raw))) {
        inside.push(blocks[j].node);
        j++;
      }
      out.push(
        <details key={`ans-${i}`} className="group my-6 rounded-2xl border border-emerald-200 bg-emerald-50/50 px-5 py-3 open:pb-4">
          <summary className="cursor-pointer select-none list-none font-semibold text-emerald-800 flex items-center gap-2 [&::-webkit-details-marker]:hidden">
            <span className="inline-block transition-transform group-open:rotate-90">›</span> Show answer and explanation
          </summary>
          <div className="mt-2 [&>*:first-child]:mt-2">{inside}</div>
        </details>
      );
      i = j - 1;
      continue;
    }
    out.push(b.node);
  }
  return out;
}

export default function Markdown({ source }: { source: string }) {
  const nodes = groupAnswers(parseBlocks(source || ""));
  return (
    <div className="text-slate-700 text-[1.0625rem] sm:text-lg leading-[1.75] [&>*:first-child]:mt-0">
      {nodes.map((b, j) => <Fragment key={j}>{b}</Fragment>)}
    </div>
  );
}
