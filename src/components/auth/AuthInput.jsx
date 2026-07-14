export default function AuthInput({ label, id, error, className = "", ...props }) {
  return (
    <div className={className}>
      <label htmlFor={id} className="mb-1.5 block text-sm font-medium opacity-80">
        {label}
      </label>
      <input
        id={id}
        className={`w-full rounded-xl border bg-transparent px-4 py-2.5 text-sm outline-none transition-colors focus:border-violet ${
          error ? "border-coral" : "border-current/15"
        }`}
        {...props}
      />
      {error && <p className="mt-1 text-xs text-coral">{error}</p>}
    </div>
  );
}
