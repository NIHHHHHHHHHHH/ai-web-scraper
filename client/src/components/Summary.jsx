import {useState} from "react";

export default function Summary({result}) {
  const [copied, setCopied] = useState(false);

  // highlight the first sentence, as it usually carries the main point
  const [first, ...rest] = result.summary.split(/(?<=[.!?])\s+/);
  const site = new URL(result.url).hostname.replace("www.", "");

  async function copy() {
    await navigator.clipboard.writeText(result.summary);
    setCopied(true);
  }

  return (
    <article className="mt-8 rounded-2xl border-2 border-ink bg-white p-6 sm:p-10">
      <p className="text-sm font-semibold text-brand">{site}</p>
      <h2 className="mt-1 text-2xl font-extrabold">{result.title}</h2>

      <p className="mt-6 text-lg leading-8"><mark className="bg-mark text-ink">{first}</mark> {rest.join(" ")} </p>

      <div className="mt-8 flex flex-wrap gap-4 border-t border-slate-200 pt-5">
        <button onClick={copy} className="rounded-lg bg-brand px-4 py-2 font-semibold text-white">{copied ? "Copied" : "Copy summary"}</button>
        <a href={result.url} target="_blank" rel="noreferrer" className="py-2 font-semibold underline"> Open original page</a>
      </div>
    </article>
  );
}
