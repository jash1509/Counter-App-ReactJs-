/**
 * WarningMessage.jsx
 *
 * Conditionally rendered banner that appears when the counter exceeds
 * the predefined limit (10). Uses a slide-in animation for visibility.
 */

function WarningMessage({ count, limit = 10 }) {
  if (count <= limit) return null;

  return (
    <div className="warning-banner" role="alert" aria-live="assertive">
      <span className="warning-icon" aria-hidden="true">⚠️</span>
      <p className="warning-text">
        <strong>Limit exceeded!</strong> The counter is above the recommended
        maximum of&nbsp;{limit}. Current value: <strong>{count}</strong>.
      </p>
    </div>
  );
}

export default WarningMessage;
