export default function Loader() {
  return (
    <div role="status" className="mt-8 rounded-2xl bg-white p-6">
      <p className="text-lg font-semibold">Loading... reading the page</p>
      <div className="mt-4 animate-pulse space-y-3">
        <div className="h-4 w-full rounded bg-slate-200" />
        <div className="h-4 w-5/6 rounded bg-slate-200" />
        <div className="h-4 w-2/3 rounded bg-slate-200" />
        <div className="h-4 w-1/3 rounded bg-mark" />
      </div>
      <p className="mt-4 text-sm text-slate-600">The first request can take up to a minute.</p>
    </div>
  );
}
