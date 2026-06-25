/**
 * Counter.jsx
 *
 * Core counter component. Owns all state via useState and
 * composes CounterDisplay, WarningMessage, and CounterControls.
 *
 * State:
 *  - count      (number) — the current counter value, initialised to 0
 *  - maxReached (number) — highest value ever reached in this session
 *
 * Handlers:
 *  - handleIncrement → increments count by 1
 *  - handleDecrement → decrements count by 1 (guarded by count > 0)
 *  - handleReset     → resets count to 0
 */

import { useState } from 'react';
import CounterDisplay from './CounterDisplay';
import CounterControls from './CounterControls';
import WarningMessage from './WarningMessage';

function Counter() {
  // ── State ────────────────────────────────────────────────────
  const [count, setCount] = useState(0);
  const [maxReached, setMaxReached] = useState(0);
  const [limit, setLimit] = useState(10);

  // ── Event Handlers ───────────────────────────────────────────
  const handleIncrement = () => {
    setCount((prev) => {
      const next = prev + 1;
      setMaxReached((m) => Math.max(m, next));
      return next;
    });
  };

  const handleDecrement = () => {
    if (count > 0) {
      setCount((prev) => prev - 1);
    }
  };

  const handleReset = () => {
    setCount(0);
  };

  const handleLimitChange = (e) => {
    const val = e.target.value;
    if (val === '') {
      setLimit('');
      return;
    }
    const num = parseInt(val, 10);
    if (!isNaN(num) && num > 0) {
      setLimit(num);
    }
  };

  const safeLimit = typeof limit === 'number' && limit > 0 ? limit : 10;

  // ── Render ───────────────────────────────────────────────────
  return (
    <article className="counter-card" aria-label="Counter application">
      {/* ── Header ── */}
      <header className="app-header">
        <div className="app-badge">
          <span className="dot" aria-hidden="true" />
          React Counter
        </div>
        <h1 className="app-title">Interactive Counter</h1>
        <p className="app-subtitle">
          Track your count — limit set at&nbsp;
          <strong style={{ color: 'var(--color-primary-light)' }}>{limit || '—'}</strong>
        </p>
      </header>

      {/* ── Circular value display ── */}
      <CounterDisplay count={count} limit={safeLimit} />

      {/* ── Stats chips ── */}
      <div className="stats-row" aria-label="Counter statistics">
        <div className="stat-chip limit-chip">
          <label htmlFor="limit-input" className="stat-label">Limit</label>
          <input
            id="limit-input"
            type="number"
            min="1"
            max="999"
            className="stat-input"
            value={limit}
            onChange={handleLimitChange}
            aria-label="Edit counter limit"
          />
        </div>
        <div className="stat-chip">
          <p className="stat-label">Session High</p>
          <p className="stat-value">{maxReached}</p>
        </div>
      </div>

      {/* ── Warning (conditional rendering) ── */}
      <WarningMessage count={count} limit={safeLimit} />

      {/* ── Control buttons ── */}
      <CounterControls
        count={count}
        onIncrement={handleIncrement}
        onDecrement={handleDecrement}
        onReset={handleReset}
      />
    </article>
  );
}

export default Counter;
