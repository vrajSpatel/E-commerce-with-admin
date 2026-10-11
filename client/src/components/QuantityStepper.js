"use client";

// − 2 + control. The buttons disable at the limits, so the quantity can
// never go below 1 or above max (the stock).
export default function QuantityStepper({ value, max, onChange, label = "Quantity" }) {
  const buttonClass =
    "flex h-9 w-9 items-center justify-center text-lg text-zinc-700 hover:bg-zinc-100 disabled:cursor-not-allowed disabled:text-zinc-300 disabled:hover:bg-transparent";

  return (
    <div className="inline-flex items-center rounded-md border border-zinc-300 bg-white" role="group" aria-label={label}>
      <button
        type="button"
        onClick={() => onChange(value - 1)}
        disabled={value <= 1}
        aria-label="Decrease quantity"
        className={buttonClass}
      >
        −
      </button>
      <span className="w-10 text-center text-sm font-medium" aria-live="polite">
        {value}
      </span>
      <button
        type="button"
        onClick={() => onChange(value + 1)}
        disabled={value >= max}
        aria-label="Increase quantity"
        className={buttonClass}
      >
        +
      </button>
    </div>
  );
}
