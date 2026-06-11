/**
 * CounterControls.jsx
 *
 * Renders the three action buttons:
 *  - Increment  → calls onIncrement
 *  - Decrement  → calls onDecrement (disabled when count === 0)
 *  - Reset      → calls onReset
 *
 * Each button receives a semantic aria-label for accessibility.
 */

function CounterControls({ count, onIncrement, onDecrement, onReset }) {
  const isAtZero = count === 0;

  return (
    <div className="controls-grid">
      {/* ── Increment ── */}
      <button
        id="btn-increment"
        className="btn btn-increase"
        onClick={onIncrement}
        aria-label="Increase counter by 1"
      >
        <span className="btn-icon" aria-hidden="true">＋</span>
        <span className="btn-label">Increase</span>
      </button>

      {/* ── Decrement ── */}
      <button
        id="btn-decrement"
        className="btn btn-decrease"
        onClick={onDecrement}
        disabled={isAtZero}
        aria-label="Decrease counter by 1"
        aria-disabled={isAtZero}
      >
        <span className="btn-icon" aria-hidden="true">－</span>
        <span className="btn-label">Decrease</span>
      </button>

      {/* ── Reset (full width) ── */}
      <button
        id="btn-reset"
        className="btn btn-reset"
        onClick={onReset}
        aria-label="Reset counter to 0"
      >
        <span className="btn-icon" aria-hidden="true">↺</span>
        <span className="btn-label">Reset</span>
      </button>
    </div>
  );
}

export default CounterControls;
