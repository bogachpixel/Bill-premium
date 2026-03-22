import { useState, useEffect } from "react";

const css = `
  @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700&display=swap');

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  body {
    font-family: 'Inter', system-ui, sans-serif;
    min-height: 100vh;
  }

  @keyframes bellShake {
    0%   { transform: rotate(0deg) translateX(0); }
    7%   { transform: rotate(15deg) translateX(2px); }
    17%  { transform: rotate(-13deg) translateX(-2px); }
    27%  { transform: rotate(11deg) translateX(1px); }
    37%  { transform: rotate(-9deg) translateX(-1px); }
    47%  { transform: rotate(6deg); }
    57%  { transform: rotate(-4deg); }
    67%  { transform: rotate(2deg); }
    77%  { transform: rotate(-1deg); }
    100% { transform: rotate(0deg) translateX(0); }
  }

  @keyframes stripe {
    0%   { transform: translate(-50%,-50%) scale(0.08); opacity: 0.7; }
    80%  { opacity: 0.15; }
    100% { transform: translate(-50%,-50%) scale(1.05); opacity: 0; }
  }

  @keyframes badgePop {
    0%   { transform: scale(0); opacity: 0; }
    65%  { transform: scale(1.2); }
    100% { transform: scale(1); opacity: 1; }
  }

  @keyframes badgePulse {
    0%, 100% { transform: scale(1); box-shadow: 2px 3px 10px rgba(140,100,55,0.28), 0 0 0 0 rgba(161,131,95,0.35); }
    50%       { transform: scale(1.05); box-shadow: 2px 3px 12px rgba(140,100,55,0.32), 0 0 0 4px rgba(161,131,95,0); }
  }

  @keyframes calmBreath {
    0%, 100% { opacity: 0.07; transform: translate(-50%,-50%) scale(0.5); }
    50%       { opacity: 0.16; transform: translate(-50%,-50%) scale(0.9); }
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
    background: linear-gradient(145deg, #f5ede0 0%, #ede4d4 45%, #f2e8d8 100%);
    animation: fadeIn 0.5s ease;
  }

  .bell-wrap {
    position: relative;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
  }

  .bell-btn {
    position: relative;
    width: 110px;
    height: 110px;
    border-radius: 50%;
    border: none;
    outline: none;
    overflow: hidden;
    cursor: pointer;

    background: linear-gradient(145deg, #faf3ea 0%, #f0e3cf 100%);
    backdrop-filter: blur(20px);
    -webkit-backdrop-filter: blur(20px);

    box-shadow:
      11px 11px 26px rgba(160, 120, 70, 0.18),
      -7px -7px 18px rgba(255, 250, 240, 0.95),
      inset 0 1.5px 0 rgba(255, 252, 244, 0.9),
      inset 0 -1px 0 rgba(140, 100, 55, 0.07);

    border: 1px solid rgba(220, 195, 160, 0.55);
    transition: box-shadow 0.45s ease, background 0.45s ease, transform 0.15s;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  .bell-btn:hover {
    box-shadow:
      14px 14px 30px rgba(160, 120, 70, 0.22),
      -8px -8px 22px rgba(255, 252, 244, 1),
      inset 0 1.5px 0 rgba(255, 252, 244, 0.95),
      inset 0 -1px 0 rgba(140, 100, 55, 0.08);
  }

  .bell-btn--calm {
    background: linear-gradient(145deg, #ede1cf 0%, #f7efe3 100%);
    box-shadow:
      6px 6px 16px rgba(160, 120, 70, 0.14),
      -4px -4px 12px rgba(255, 252, 244, 0.88),
      inset 4px 4px 10px rgba(140, 100, 55, 0.13),
      inset -3px -3px 8px rgba(255, 252, 244, 0.78);
  }

  .bell-btn:active {
    transform: scale(0.97);
    box-shadow:
      3px 3px 8px rgba(160, 120, 70, 0.1),
      -2px -2px 6px rgba(255, 252, 244, 0.7),
      inset 5px 5px 14px rgba(140, 100, 55, 0.18),
      inset -4px -4px 10px rgba(255, 252, 244, 0.82);
    background: linear-gradient(145deg, #ece0ce 0%, #f8f0e4 100%);
  }

  .stripe {
    position: absolute;
    top: 50%;
    left: 50%;
    width: 106px;
    height: 106px;
    border-radius: 50%;
    background: transparent;
    border: 2.5px solid rgba(168, 135, 90, 0.4);
    transform: translate(-50%, -50%) scale(0.08);
    animation: stripe 3.2s cubic-bezier(0.15, 0.5, 0.4, 1) infinite;
    pointer-events: none;
  }

  .stripe:nth-child(2) {
    border-color: rgba(168, 135, 90, 0.25);
    border-width: 2px;
    animation-delay: 1.07s;
  }

  .stripe:nth-child(3) {
    border-color: rgba(168, 135, 90, 0.14);
    border-width: 1.5px;
    animation-delay: 2.13s;
  }

  .calm-ring {
    position: absolute;
    top: 50%;
    left: 50%;
    width: 74px;
    height: 74px;
    border-radius: 50%;
    border: 1.5px solid rgba(168, 135, 90, 0.28);
    background: transparent;
    animation: calmBreath 4s ease-in-out infinite;
    pointer-events: none;
  }

  .bell-icon {
    position: relative;
    z-index: 2;
    display: flex;
    align-items: center;
    justify-content: center;
    transform-origin: top center;
  }

  .bell-icon.shaking {
    animation: bellShake 0.9s ease-in-out;
  }

  .badge {
    position: absolute;
    top: 5px;
    right: 5px;
    min-width: 23px;
    height: 23px;
    border-radius: 12px;
    background: linear-gradient(135deg, #7a6040, #b08a5a, #cca870);
    border: 2.5px solid rgba(250, 243, 234, 0.9);
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 0 5px;
    z-index: 10;
    animation: badgePop 0.38s cubic-bezier(0.34,1.56,0.64,1) forwards,
               badgePulse 2.4s ease-in-out 0.4s infinite;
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
  const color = active ? "#8b6845" : "#c9bba8";
  const glow  = active ? "drop-shadow(0 2px 6px rgba(120,85,40,0.28))" : "none";

  return (
    <svg
      width="44"
      height="44"
      viewBox="0 0 24 24"
      fill="none"
      style={{ filter: glow, transition: "filter 0.5s" }}
    >
      <path
        d="M12 2.5C10.07 2.5 8.5 4.07 8.5 6V6.78C6.04 7.67 4.5 9.96 4.5 12.5V17.5L2.5 19.5V20.5H21.5V19.5L19.5 17.5V12.5C19.5 9.96 17.96 7.67 15.5 6.78V6C15.5 4.07 13.93 2.5 12 2.5Z"
        fill={color}
        style={{ transition: "fill 0.5s" }}
      />
      <path
        d="M9.5 20.5C9.5 21.88 10.62 23 12 23C13.38 23 14.5 21.88 14.5 20.5H9.5Z"
        fill={color}
        opacity="0.6"
        style={{ transition: "fill 0.5s" }}
      />
    </svg>
  );
}

function Bell() {
  const [count, setCount] = useState(5);
  const [shaking, setShaking] = useState(false);
  const [badgeKey, setBadgeKey] = useState(0);

  const shake = () => {
    setShaking(false);
    requestAnimationFrame(() => requestAnimationFrame(() => setShaking(true)));
  };

  useEffect(() => {
    if (count > 0) {
      shake();
      const t = setInterval(shake, 3600);
      return () => clearInterval(t);
    }
  }, [count > 0]);

  const handleClick = () => {
    if (count > 0) {
      setCount(0);
      setShaking(false);
    } else {
      setCount(5);
      setBadgeKey((k) => k + 1);
      shake();
    }
  };

  return (
    <div className="bell-wrap" onClick={handleClick}>
      <button className={`bell-btn${count === 0 ? " bell-btn--calm" : ""}`} aria-label="Уведомления">
        {count > 0 ? (
          <>
            <div className="stripe" />
            <div className="stripe" />
            <div className="stripe" />
          </>
        ) : (
          <div className="calm-ring" />
        )}
        <div
          className={`bell-icon${shaking ? " shaking" : ""}`}
          onAnimationEnd={() => setShaking(false)}
        >
          <BellSvg active={count > 0} />
        </div>
      </button>

      {count > 0 && (
        <div className="badge" key={badgeKey}>
          <span className="badge-num">{count > 99 ? "99+" : count}</span>
        </div>
      )}
    </div>
  );
}

export default function App() {
  return (
    <>
      <style>{css}</style>
      <div className="page">
        <Bell />
      </div>
    </>
  );
}
