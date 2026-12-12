import { useState } from "react";

export default function UrlForm({ onSubmit, loading }) {
  const [url, setUrl] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    onSubmit(url.trim());
  }

  return (
    <div className="rounded-2xl border-2 border-ink bg-white p-4 shadow-lg">
      <form onSubmit={handleSubmit} className="flex flex-col gap-3 sm:flex-row">
        <input
          type="url"
          required
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          placeholder="https://example.com/article"
          aria-label="Webpage URL"
          className="min-w-0 flex-1 rounded-xl bg-page px-4 py-4 text-lg"
        />
        <button disabled={loading}  className="rounded-xl border-2 border-ink bg-mark px-8 py-4 text-lg font-extrabold hover:brightness-95 disabled:opacity-50" >
          Summarize
        </button>
      </form>
    </div>
  );
}
