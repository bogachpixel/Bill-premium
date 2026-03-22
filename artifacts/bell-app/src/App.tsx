import { useState, useEffect } from "react";

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap');

  * { box-sizing: border-box; margin: 0; padding: 0; }

  body {
    font-family: 'Inter', system-ui, sans-serif;
    background: linear-gradient(145deg, #1a1610 0%, #241e15 50%, #1a1610 100%);
    min-height: 100vh;
  }

  @keyframes bellRing {
    0%   { transform: rotate(0deg); }
    5%   { transform: rotate(20deg); }
    15%  { transform: rotate(-18deg); }
    25%  { transform: rotate(15deg); }
    35%  { transform: rotate(-12deg); }
    45%  { transform: rotate(9deg); }
    55%  { transform: rotate(-6deg); }
    65%  { transform: rotate(4deg); }
    75%  { transform: rotate(-2deg); }
    85%  { transform: rotate(1deg); }
    100% { transform: rotate(0deg); }
  }

  @keyframes badgePop {
    0%   { transform: scale(0); opacity: 0; }
    65%  { transform: scale(1.3); }
    100% { transform: scale(1); opacity: 1; }
  }

  @keyframes badgePulse {
    0%, 100% { box-shadow: 0 0 0 0 rgba(161, 131, 95, 0.6); }
    50%       { box-shadow: 0 0 0 8px rgba(161, 131, 95, 0); }
  }

  @keyframes float {
    0%, 100% { transform: translateY(0px); }
    50%       { transform: translateY(-6px); }
  }

  @keyframes shimmerBtn {
    0%   { background-position: -200% center; }
    100% { background-position: 200% center; }
  }

  @keyframes fadeIn {
    from { opacity: 0; transform: translateY(10px); }
    to   { opacity: 1; transform: translateY(0); }
  }

  .page {
    min-height: 100vh;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 24px;
    animation: fadeIn 0.6s ease;
  }

  .card {
    background: linear-gradient(160deg, #26201a, #1e1912);
    border: 1px solid rgba(161, 131, 95, 0.15);
    border-radius: 28px;
    padding: 52px 48px;
    text-align: center;
    box-shadow:
      0 20px 60px rgba(0,0,0,0.6),
      0 0 0 1px rgba(255,255,255,0.04) inset,
      0 1px 0 rgba(161,131,95,0.12) inset;
    max-width: 360px;
    width: 100%;
  }

  .label {
    color: #5a4a30;
    font-size: 10px;
    letter-spacing: 0.3em;
    text-transform: uppercase;
    font-weight: 600;
    margin-bottom: 44px;
  }

  .bell-wrap {
    display: flex;
    justify-content: center;
    margin-bottom: 52px;
  }

  .bell-btn {
    position: relative;
    width: 90px;
    height: 90px;
    border-radius: 26px;
    background: linear-gradient(160deg, #2e2519, #1e1912);
    border: 1px solid rgba(161, 131, 95, 0.18);
    box-shadow:
      0 10px 40px rgba(0,0,0,0.5),
      0 1px 0 rgba(161,131,95,0.14) inset;
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
    transition: transform 0.15s, box-shadow 0.2s;
    animation: float 4s ease-in-out infinite;
  }

  .bell-btn:hover {
    transform: scale(1.07) translateY(-2px);
    box-shadow:
      0 16px 48px rgba(0,0,0,0.55),
      0 1px 0 rgba(161,131,95,0.2) inset;
    animation: none;
  }

  .bell-btn:active { transform: scale(0.96); animation: none; }

  .bell-icon {
    display: flex;
    align-items: center;
    justify-content: center;
  }

  .bell-icon.ringing {
    animation: bellRing 0.9s ease-in-out;
    transform-origin: top center;
  }

  .badge {
    position: absolute;
    top: -9px;
    right: -9px;
    min-width: 24px;
    height: 24px;
    border-radius: 12px;
    background: linear-gradient(135deg, #7a6040 0%, #a1835f 45%, #c8a87a 100%);
    border: 2.5px solid #1a1610;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 0 6px;
    animation: badgePop 0.35s cubic-bezier(0.34,1.56,0.64,1) forwards,
               badgePulse 2s ease-in-out 0.35s infinite;
  }

  .badge-num {
    color: #f5ece0;
    font-size: 11px;
    font-weight: 700;
    line-height: 1;
    letter-spacing: -0.03em;
  }

  .divider {
    width: 40px;
    height: 1px;
    background: linear-gradient(90deg, transparent, rgba(161,131,95,0.2), transparent);
    margin: 0 auto 40px;
  }

  .btn-row {
    display: flex;
    gap: 10px;
    justify-content: center;
    margin-bottom: 24px;
  }

  .btn-add {
    padding: 13px 22px;
    border-radius: 14px;
    border: none;
    background: linear-gradient(135deg, #8b6f47, #c4a07a, #8b6f47);
    background-size: 200% auto;
    color: #f5ece0;
    font-size: 13px;
    font-weight: 600;
    letter-spacing: 0.02em;
    cursor: pointer;
    transition: background-position 0.4s, transform 0.15s, box-shadow 0.2s;
    font-family: inherit;
  }

  .btn-add:hover {
    background-position: right center;
    box-shadow: 0 4px 20px rgba(161,131,95,0.4);
    transform: translateY(-1px);
  }

  .btn-add:active { transform: translateY(0); }

  .btn-clear {
    padding: 13px 22px;
    border-radius: 14px;
    border: 1px solid rgba(161,131,95,0.2);
    background: rgba(161,131,95,0.07);
    color: #7a6040;
    font-size: 13px;
    font-weight: 600;
    letter-spacing: 0.02em;
    cursor: pointer;
    transition: background 0.2s, transform 0.15s, box-shadow 0.2s;
    font-family: inherit;
  }

  .btn-clear:hover {
    background: rgba(161,131,95,0.13);
    box-shadow: 0 4px 14px rgba(0,0,0,0.2);
    transform: translateY(-1px);
    color: #a1835f;
  }

  .btn-clear:active { transform: translateY(0); }

  .status {
    color: #3d3020;
    font-size: 11px;
    letter-spacing: 0.05em;
    min-height: 16px;
  }
`;

function BellSvg({ color = "#d4b483" }: { color?: string }) {
  return (
    <svg width="40" height="40" viewBox="0 0 24 24" fill="none">
      <path
        d="M12 2.5C10.07 2.5 8.5 4.07 8.5 6V6.78C6.04 7.67 4.5 9.96 4.5 12.5V17.5L2.5 19.5V20.5H21.5V19.5L19.5 17.5V12.5C19.5 9.96 17.96 7.67 15.5 6.78V6C15.5 4.07 13.93 2.5 12 2.5Z"
        fill={color}
      />
      <path
        d="M9.5 20.5C9.5 21.88 10.62 23 12 23C13.38 23 14.5 21.88 14.5 20.5H9.5Z"
        fill={color}
        opacity="0.7"
      />
      <ellipse cx="12" cy="5.8" rx="2" ry="0.7" fill={color} opacity="0.25" />
    </svg>
  );
}

export default function App() {
  const [count, setCount] = useState(3);
  const [ringing, setRinging] = useState(false);
  const [badgeKey, setBadgeKey] = useState(0);

  const ring = () => {
    setRinging(false);
    requestAnimationFrame(() => requestAnimationFrame(() => setRinging(true)));
  };

  useEffect(() => {
    if (count > 0) {
      const t = setInterval(ring, 3500);
      return () => clearInterval(t);
    }
  }, [count]);

  const add = () => {
    setCount((c) => Math.min(c + 1, 99));
    setBadgeKey((k) => k + 1);
    ring();
  };

  const clear = () => {
    setCount(0);
    setRinging(false);
  };

  const label =
    count === 0
      ? "Нет уведомлений"
      : count === 1
      ? "1 уведомление"
      : count < 5
      ? `${count} уведомления`
      : `${count} уведомлений`;

  return (
    <>
      <style>{styles}</style>
      <div className="page">
        <div className="card">
          <p className="label">Notification Bell</p>

          <div className="bell-wrap">
            <button
              className="bell-btn"
              onClick={ring}
              aria-label="Колокольчик уведомлений"
            >
              <div
                className={`bell-icon${ringing ? " ringing" : ""}`}
                onAnimationEnd={() => setRinging(false)}
              >
                <BellSvg />
              </div>

              {count > 0 && (
                <div className="badge" key={badgeKey}>
                  <span className="badge-num">
                    {count > 99 ? "99+" : count}
                  </span>
                </div>
              )}
            </button>
          </div>

          <div className="divider" />

          <div className="btn-row">
            <button className="btn-add" onClick={add}>
              + Уведомление
            </button>
            <button className="btn-clear" onClick={clear}>
              Очистить
            </button>
          </div>

          <p className="status">{label}</p>
        </div>
      </div>
    </>
  );
}
