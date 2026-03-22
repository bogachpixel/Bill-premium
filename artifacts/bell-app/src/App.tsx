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
    0%   { transform: rotate(0deg); }
    10%  { transform: rotate(12deg); }
    22%  { transform: rotate(-10deg); }
    34%  { transform: rotate(8deg); }
    46%  { transform: rotate(-6deg); }
    58%  { transform: rotate(4deg); }
    70%  { transform: rotate(-2deg); }
    82%  { transform: rotate(1deg); }
    100% { transform: rotate(0deg); }
  }

  @keyframes badgePop {
    0%   { transform: scale(0); opacity: 0; }
    65%  { transform: scale(1.3); }
    100% { transform: scale(1); opacity: 1; }
  }

  @keyframes badgePulse {
    0%, 100% { transform: scale(1); }
    50%       { transform: scale(1.06); }
  }

  @keyframes ripple {
    0%   { transform: translate(-50%, -50%) scale(0.05); opacity: 0.5; }
    100% { transform: translate(-50%, -50%) scale(2);    opacity: 0; }
  }

  @keyframes calmBreath {
    0%, 100% { opacity: 0.08; transform: scale(1); }
    50%       { opacity: 0.18; transform: scale(1.04); }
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
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
  }

  .bell-btn {
    position: relative;
    width: 90px;
    height: 90px;
    border-radius: 50%;
    background: #ffffff;
    border: none;
    box-shadow:
      0 4px 24px rgba(0,0,0,0.07),
      0 1px 4px rgba(0,0,0,0.05),
      0 0 0 1.5px rgba(0,0,0,0.06);
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    outline: none;
    overflow: hidden;
    transition: box-shadow 0.3s;
    z-index: 1;
  }

  .bell-btn:hover {
    box-shadow:
      0 8px 32px rgba(0,0,0,0.1),
      0 2px 6px rgba(0,0,0,0.06),
      0 0 0 1.5px rgba(0,0,0,0.07);
  }

  .bell-btn:active { transform: scale(0.96); }

  /* Ripple waves — inside the circle */
  .ripple {
    position: absolute;
    top: 50%;
    left: 50%;
    width: 90px;
    height: 90px;
    border-radius: 50%;
    background: radial-gradient(circle, rgba(161,131,95,0.28) 0%, rgba(196,160,122,0.12) 60%, transparent 100%);
    transform: translate(-50%, -50%) scale(0.05);
    animation: ripple 3.6s cubic-bezier(0.2, 0.6, 0.4, 1) infinite;
    pointer-events: none;
    z-index: 0;
  }

  .ripple:nth-child(2) {
    animation-delay: 1.2s;
    background: radial-gradient(circle, rgba(161,131,95,0.2) 0%, rgba(196,160,122,0.08) 60%, transparent 100%);
  }

  .ripple:nth-child(3) {
    animation-delay: 2.4s;
    background: radial-gradient(circle, rgba(161,131,95,0.15) 0%, rgba(196,160,122,0.06) 60%, transparent 100%);
  }

  /* Calm background — inside the circle */
  .calm-fill {
    position: absolute;
    top: 50%;
    left: 50%;
    width: 90px;
    height: 90px;
    border-radius: 50%;
    transform: translate(-50%, -50%);
    background: radial-gradient(circle, rgba(200,200,200,0.15) 0%, transparent 70%);
    animation: calmBreath 4s ease-in-out infinite;
    pointer-events: none;
    z-index: 0;
  }

  .bell-icon {
    display: flex;
    align-items: center;
    justify-content: center;
    transform-origin: top center;
    position: relative;
    z-index: 2;
  }

  .bell-icon.ringing {
    animation: bellVibrate 1s ease-in-out;
  }

  .badge {
    position: absolute;
    top: 8px;
    right: 8px;
    min-width: 20px;
    height: 20px;
    border-radius: 10px;
    background: linear-gradient(135deg, #7a6040, #a1835f, #c8a87a);
    border: 2px solid #ffffff;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 0 4px;
    z-index: 4;
    animation: badgePop 0.35s cubic-bezier(0.34,1.56,0.64,1) forwards,
               badgePulse 2.4s ease-in-out 0.4s infinite;
  }

  .badge-num {
    color: #fff;
    font-size: 10px;
    font-weight: 700;
    line-height: 1;
    letter-spacing: -0.02em;
  }
`;

function BellSvg({ active }: { active: boolean }) {
  const color = active ? "#8b6f47" : "#d0ccc7";
  return (
    <svg
      width="36"
      height="36"
      viewBox="0 0 24 24"
      fill="none"
      style={{ transition: "fill 0.6s ease", filter: active ? "drop-shadow(0 1px 4px rgba(139,111,71,0.25))" : "none" }}
    >
      <path
        d="M12 2.5C10.07 2.5 8.5 4.07 8.5 6V6.78C6.04 7.67 4.5 9.96 4.5 12.5V17.5L2.5 19.5V20.5H21.5V19.5L19.5 17.5V12.5C19.5 9.96 17.96 7.67 15.5 6.78V6C15.5 4.07 13.93 2.5 12 2.5Z"
        fill={color}
        style={{ transition: "fill 0.6s ease" }}
      />
      <path
        d="M9.5 20.5C9.5 21.88 10.62 23 12 23C13.38 23 14.5 21.88 14.5 20.5H9.5Z"
        fill={color}
        opacity="0.7"
        style={{ transition: "fill 0.6s ease" }}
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
      const t = setInterval(ring, 3800);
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
          <button className="bell-btn" aria-label="Уведомления">
            {count > 0 ? (
              <>
                <div className="ripple" />
                <div className="ripple" />
                <div className="ripple" />
              </>
            ) : (
              <div className="calm-fill" />
            )}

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
