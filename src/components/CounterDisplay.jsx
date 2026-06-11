/**
 * CounterDisplay.jsx
 *
 * Renders the circular ring display that shows the current counter value.
 * The ring animates according to progress towards the defined limit.
 * A bump animation plays whenever the count changes direction.
 */

import { useEffect, useRef, useState } from 'react';

function CounterDisplay({ count, limit = 10 }) {
  const [animClass, setAnimClass] = useState('');
  const prevCount = useRef(count);

  // Trigger bump animation on count change
  useEffect(() => {
    if (count === prevCount.current) return;

    const direction = count > prevCount.current ? 'bump' : 'bump-down';
    setAnimClass(direction);

    const timer = setTimeout(() => setAnimClass(''), 400);
    prevCount.current = count;
    return () => clearTimeout(timer);
  }, [count]);

  // Compute conic-gradient progress (clamp to 0–360deg)
  const progressDeg = Math.min((count / limit) * 360, 360);

  // Determine number colour state
  const numberClass = [
    'counter-number',
    animClass,
    count === 0 ? 'at-zero' : '',
    count >= limit ? 'at-limit' : '',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div className="counter-display-wrapper">
      <div className="counter-display" aria-label={`Counter value: ${count}`}>
        {/* Outer conic-gradient ring */}
        <div
          className="counter-ring"
          style={{ '--ring-progress': `${progressDeg}deg` }}
        />
        {/* Inner dark circle */}
        <div className="counter-ring-inner">
          <span className={numberClass} role="status" aria-live="polite">
            {count}
          </span>
        </div>
      </div>
    </div>
  );
}

export default CounterDisplay;
