import {useState} from "react";
import UrlForm from "./components/UrlForm";
import Loader from "./components/Loader";
import Summary from "./components/Summary";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

export default function App() {
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function summarize(url) {
    setLoading(true);
    setError("");
    setResult(null);

    try {
      const response = await fetch(`${API_URL}/api/summarize`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error);
      setResult(data);
    } catch (err) {
      setError(
        err instanceof TypeError ? "Cannot reach the server. Please try again." : err.message
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen bg-page text-ink">
      <header className="bg-brand px-4 pt-16 pb-28 text-white">
        <div className="mx-auto max-w-3xl">
          <p className="font-semibold">AI Web Scraper</p>
          <h1 className="mt-6 text-4xl font-extrabold sm:text-6xl">
            Long page in.
            <br />
            Short answer out.
          </h1>
          <p className="mt-4 text-lg text-emerald-100">Paste a link and get the main points in a few sentences.</p>
        </div>
      </header>

      <div className="mx-auto -mt-14 max-w-3xl px-4 pb-16">
        <UrlForm onSubmit={summarize} loading={loading} />

        {loading && <Loader />}
        {error && (
          <p role="alert" className="mt-8 rounded-2xl border-2 border-red-700 bg-red-50 p-5 text-red-800">
            {error}
          </p>
        )}
        {result && <Summary key={result.url} result={result} />}
      </div>
    </main>
  );
}
