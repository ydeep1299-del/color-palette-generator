export default function Loader({ label = "Loading" }) {
  return (
    <div className="flex items-center justify-center gap-2 py-10 text-sm opacity-70" role="status" aria-live="polite">
      <span className="h-2 w-2 animate-bounce rounded-full bg-violet [animation-delay:-0.3s]" />
      <span className="h-2 w-2 animate-bounce rounded-full bg-teal [animation-delay:-0.15s]" />
      <span className="h-2 w-2 animate-bounce rounded-full bg-amber" />
      <span className="ml-2">{label}…</span>
    </div>
  );
}
