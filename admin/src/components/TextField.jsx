// A labelled input with an optional error message underneath.
export default function TextField({ label, name, type = "text", error, ...inputProps }) {
  return (
    <label className="block">
      <span className="text-sm font-medium text-zinc-700">{label}</span>
      <input
        name={name}
        type={type}
        aria-invalid={error ? true : undefined}
        className={`mt-1 block w-full rounded-md border bg-white px-3 py-2 outline-none focus:border-accent focus:ring-2 focus:ring-accent/20 ${
          error ? "border-red-500" : "border-zinc-300"
        }`}
        {...inputProps}
      />
      {error && <span className="mt-1 block text-sm text-red-600">{error}</span>}
    </label>
  );
}
