import { useState, useEffect } from "react";

const css = `
  @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700&display=swap');

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  body {
    font-family: 'Inter', system-ui, sans-serif;
    background: #ffffff;
    min-height: 100vh;
  }

  @keyframes bellVibrate {
    0%   { transform: rotate(0deg) translateX(0); }
    8%   { transform: rotate(14deg) translateX(1px); }
    18%  { transform: rotate(-12deg) translateX(-1px); }
    28%  { transform: rotate(10deg) translateX(1px); }
    38%  { transform: rotate(-8deg) translateX(-1px); }
    48%  { transform: rotate(6deg) translateX(0); }
    58%  { transform: rotate(-4deg) translateX(0); }
    68%  { transform: rotate(3deg); }
    78%  { transform: rotate(-2deg); }
    88%  { transform: rotate(1deg); }
    100% { transform: rotate(0deg) translateX(0); }
  }

  @keyframes badgePop {
    0%   { transform: scale(0); opacity: 0; }
    65%  { transform: scale(1.3); }
    100% { transform: scale(1); opacity: 1; }
  }

  @keyframes badgePulse {
    0%, 100% { transform: scale(1); }
    50%       { transform: scale(1.08); }
  }

  @keyframes wave {
    0%   { transform: scale(1); opacity: 0.55; }
    100% { transform: scale(3.2); opacity: 0; }
  }

  @keyframes waveSlow {
    0%   { transform: scale(1); opacity: 0.35; }
    100% { transform: scale(2.8); opacity: 0; }
  }

  @keyframes calmPulse {
    0%, 100% { transform: scale(1); opacity: 0.12; }
    50%       { transform: scale(1.18); opacity: 0.22; }
  }

  @keyframes fadeIn {
    from { opacity: 0; }
    to   { opacity: 1; }
  }

  .page {
    min-height: 100vh;
    display: flex;
    align-items: center;
    justify-content: center;
    background: #ffffff;
    animation: fadeIn 0.5s ease;
  }

  .bell-wrap {
    position: relative;
    width: 100px;
    height: 100px;
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
  }

  /* Wave rings — active */
  .wave {
    position: absolute;
    inset: 0;
    border-radius: 50%;
    background: transparent;
    border: 2px solid #a1835f;
    animation: wave 2.2s ease-out infinite;
    pointer-events: none;
  }

  .wave:nth-child(2) {
    animation-delay: 0.7s;
    border-color: #c4a07a;
    border-width: 1.5px;
  }

  .wave:nth-child(3) {
    animation-delay: 1.4s;
    border-color: #d4b483;
    border-width: 1px;
    animation-name: waveSlow;
    animation-duration: 2.6s;
  }

  /* Calm ring */
  .calm-ring {
    position: absolute;
    inset: -10px;
    border-radius: 50%;
    border: 1.5px solid #c8c8c8;
    animation: calmPulse 3.5s ease-in-out infinite;
    pointer-events: none;
  }

  .bell-btn {
    position: relative;
    width: 84px;
    height: 84px;
    border-radius: 50%;
    background: #ffffff;
    border: none;
    box-shadow:
      0 4px 24px rgba(0,0,0,0.08),
      0 1px 4px rgba(0,0,0,0.05);
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    outline: none;
    transition: box-shadow 0.25s;
    z-index: 2;
  }

  .bell-btn:hover {
    box-shadow:
      0 8px 32px rgba(0,0,0,0.12),
      0 2px 6px rgba(0,0,0,0.07);
  }

  .bell-btn:active {
    transform: scale(0.96);
  }

  .bell-icon {
    display: flex;
    align-items: center;
    justify-content: center;
    transform-origin: top center;
  }

  .bell-icon.ringing {
    animation: bellVibrate 0.85s ease-in-out;
  }

  .badge {
    position: absolute;
    top: 0px;
    right: 0px;
    min-width: 22px;
    height: 22px;
    border-radius: 11px;
    background: linear-gradient(135deg, #7a6040, #a1835f, #c8a87a);
    border: 2.5px solid #ffffff;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 0 5px;
    z-index: 3;
    animation: badgePop 0.35s cubic-bezier(0.34,1.56,0.64,1) forwards,
               badgePulse 2s ease-in-out 0.4s infinite;
  }

  .badge-num {
    color: #fff;
    font-size: 11px;
    font-weight: 700;
    line-height: 1;
    letter-spacing: -0.02em;
  }
`;

function BellSvg({ active }: { active: boolean }) {
  const color = active ? "#8b6f47" : "#c8c8c8";
  const shadow = active ? "drop-shadow(0 2px 6px rgba(139,111,71,0.35))" : "none";
  return (
    <svg
      width="38"
      height="38"
      viewBox="0 0 24 24"
      fill="none"
      style={{ filter: shadow, transition: "filter 0.5s" }}
    >
      <path
        d="M12 2.5C10.07 2.5 8.5 4.07 8.5 6V6.78C6.04 7.67 4.5 9.96 4.5 12.5V17.5L2.5 19.5V20.5H21.5V19.5L19.5 17.5V12.5C19.5 9.96 17.96 7.67 15.5 6.78V6C15.5 4.07 13.93 2.5 12 2.5Z"
        fill={color}
        style={{ transition: "fill 0.5s" }}
      />
      <path
        d="M9.5 20.5C9.5 21.88 10.62 23 12 23C13.38 23 14.5 21.88 14.5 20.5H9.5Z"
        fill={color}
        opacity="0.7"
        style={{ transition: "fill 0.5s" }}
      />
    </svg>
  );
}

export default function App() {
  const [count, setCount] = useState(5);
  const [ringing, setRinging] = useState(false);
  const [badgeKey, setBadgeKey] = useState(0);

  const ring = () => {
    setRinging(false);
    requestAnimationFrame(() => requestAnimationFrame(() => setRinging(true)));
  };

  useEffect(() => {
    if (count > 0) {
      ring();
      const t = setInterval(ring, 3200);
      return () => clearInterval(t);
    }
  }, [count > 0]);

  const handleClick = () => {
    if (count > 0) {
      setCount(0);
      setRinging(false);
    } else {
      setCount(5);
      setBadgeKey((k) => k + 1);
      ring();
    }
  };

  return (
    <>
      <style>{css}</style>
      <div className="page">
        <div className="bell-wrap" onClick={handleClick}>
          {count > 0 ? (
            <>
              <div className="wave" />
              <div className="wave" />
              <div className="wave" />
            </>
          ) : (
            <div className="calm-ring" />
          )}

          <button className="bell-btn" aria-label="Уведомления">
            <div
              className={`bell-icon${ringing ? " ringing" : ""}`}
              onAnimationEnd={() => setRinging(false)}
            >
              <BellSvg active={count > 0} />
            </div>

            {count > 0 && (
              <div className="badge" key={badgeKey}>
                <span className="badge-num">{count > 99 ? "99+" : count}</span>
              </div>
            )}
          </button>
        </div>
      </div>
    </>
  );
}
