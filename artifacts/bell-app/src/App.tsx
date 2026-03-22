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

  @keyframes clayStripe {
    0%   { transform: translate(-50%,-50%) scale(0.08); opacity: 0.75; }
    80%  { opacity: 0.18; }
    100% { transform: translate(-50%,-50%) scale(1.05); opacity: 0; }
  }

  @keyframes badgePop {
    0%   { transform: scale(0); opacity: 0; }
    65%  { transform: scale(1.2); }
    100% { transform: scale(1); opacity: 1; }
  }

  @keyframes badgePulse {
    0%, 100% { transform: scale(1); box-shadow: 0 0 0 0 rgba(161,131,95,0.4); }
    50%       { transform: scale(1.05); box-shadow: 0 0 0 4px rgba(161,131,95,0); }
  }

  @keyframes clayBadgePulse {
    0%, 100% { transform: scale(1); }
    50%       { transform: scale(1.08); }
  }

  @keyframes calmBreath {
    0%, 100% { opacity: 0.06; transform: translate(-50%,-50%) scale(0.5); }
    50%       { opacity: 0.14; transform: translate(-50%,-50%) scale(0.9); }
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
    gap: 64px;
    background: linear-gradient(145deg, #dce8f5 0%, #f0e8dc 50%, #e4dff0 100%);
    animation: fadeIn 0.5s ease;
    flex-wrap: wrap;
    padding: 40px;
  }

  /* ── GLASS NEUMORPHISM ── */
  .bell-wrap {
    position: relative;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
  }

  .bell-btn {
    position: relative;
    width: 100px;
    height: 100px;
    border-radius: 50%;
    border: none;
    outline: none;
    overflow: hidden;
    cursor: pointer;
    background: rgba(255, 255, 255, 0.38);
    backdrop-filter: blur(20px);
    -webkit-backdrop-filter: blur(20px);
    box-shadow:
      10px 10px 24px rgba(0, 0, 0, 0.13),
      -6px -6px 16px rgba(255, 255, 255, 0.88),
      inset 0 1.5px 0 rgba(255, 255, 255, 0.85),
      inset 0 -1px 0 rgba(0, 0, 0, 0.06);
    border: 1px solid rgba(255, 255, 255, 0.65);
    transition: box-shadow 0.3s, transform 0.15s;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  .bell-btn:hover {
    box-shadow:
      14px 14px 28px rgba(0, 0, 0, 0.15),
      -8px -8px 20px rgba(255, 255, 255, 0.92),
      inset 0 1.5px 0 rgba(255, 255, 255, 0.9),
      inset 0 -1px 0 rgba(0, 0, 0, 0.06);
  }

  .bell-btn:active {
    transform: scale(0.96);
    box-shadow:
      4px 4px 10px rgba(0, 0, 0, 0.1),
      -2px -2px 8px rgba(255, 255, 255, 0.8),
      inset 2px 2px 6px rgba(0, 0, 0, 0.08),
      inset -2px -2px 6px rgba(255, 255, 255, 0.7);
  }

  .stripe {
    position: absolute;
    top: 50%;
    left: 50%;
    width: 96px;
    height: 96px;
    border-radius: 50%;
    background: transparent;
    border: 2.5px solid rgba(161, 131, 95, 0.45);
    transform: translate(-50%, -50%) scale(0.08);
    animation: stripe 3.2s cubic-bezier(0.15, 0.5, 0.4, 1) infinite;
    pointer-events: none;
  }

  .stripe:nth-child(2) {
    border-color: rgba(161, 131, 95, 0.3);
    border-width: 2px;
    animation-delay: 1.07s;
  }

  .stripe:nth-child(3) {
    border-color: rgba(161, 131, 95, 0.18);
    border-width: 1.5px;
    animation-delay: 2.13s;
  }

  .calm-ring {
    position: absolute;
    top: 50%;
    left: 50%;
    width: 70px;
    height: 70px;
    border-radius: 50%;
    border: 1.5px solid rgba(180, 180, 200, 0.35);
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
    top: 4px;
    right: 4px;
    min-width: 22px;
    height: 22px;
    border-radius: 11px;
    background: linear-gradient(135deg, #7a6040, #b08a5a, #cca870);
    border: 2.5px solid rgba(255,255,255,0.85);
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 0 5px;
    z-index: 10;
    box-shadow: 2px 2px 8px rgba(0,0,0,0.18);
    animation: badgePop 0.38s cubic-bezier(0.34,1.56,0.64,1) forwards,
               badgePulse 2.2s ease-in-out 0.4s infinite;
  }

  .badge-num {
    color: #fff;
    font-size: 11px;
    font-weight: 700;
    line-height: 1;
    letter-spacing: -0.02em;
  }

  /* ── CLAYMORPHISM ── */
  .clay-wrap {
    position: relative;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
  }

  .clay-btn {
    position: relative;
    width: 100px;
    height: 100px;
    border-radius: 50%;
    border: none;
    outline: none;
    overflow: hidden;
    cursor: pointer;

    /* Clay base: warm peach/cream */
    background: linear-gradient(160deg, #f9efe4 0%, #f0d9c0 100%);

    /* Clay 3D effect: thick bottom shadow + inner top highlight */
    box-shadow:
      0 8px 0px #c9a07a,
      0 12px 20px rgba(160, 100, 50, 0.28),
      inset 0 3px 6px rgba(255, 255, 255, 0.85),
      inset 0 -2px 4px rgba(180, 120, 60, 0.18);

    border: 2.5px solid rgba(255, 255, 255, 0.6);
    transition: box-shadow 0.18s, transform 0.15s;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  .clay-btn:hover {
    box-shadow:
      0 10px 0px #c9a07a,
      0 16px 24px rgba(160, 100, 50, 0.32),
      inset 0 3px 6px rgba(255, 255, 255, 0.88),
      inset 0 -2px 4px rgba(180, 120, 60, 0.18);
    transform: translateY(-2px);
  }

  .clay-btn:active {
    transform: translateY(5px);
    box-shadow:
      0 3px 0px #c9a07a,
      0 6px 10px rgba(160, 100, 50, 0.22),
      inset 0 2px 4px rgba(255, 255, 255, 0.75),
      inset 0 -1px 3px rgba(180, 120, 60, 0.15);
  }

  .clay-stripe {
    position: absolute;
    top: 50%;
    left: 50%;
    width: 96px;
    height: 96px;
    border-radius: 50%;
    background: transparent;
    border: 3px solid rgba(185, 120, 60, 0.38);
    transform: translate(-50%, -50%) scale(0.08);
    animation: clayStripe 3.2s cubic-bezier(0.15, 0.5, 0.4, 1) infinite;
    pointer-events: none;
  }

  .clay-stripe:nth-child(2) {
    border-color: rgba(185, 120, 60, 0.24);
    border-width: 2px;
    animation-delay: 1.07s;
  }

  .clay-stripe:nth-child(3) {
    border-color: rgba(185, 120, 60, 0.14);
    border-width: 1.5px;
    animation-delay: 2.13s;
  }

  .clay-calm {
    position: absolute;
    top: 50%;
    left: 50%;
    width: 65px;
    height: 65px;
    border-radius: 50%;
    border: 2px solid rgba(180, 140, 90, 0.2);
    background: transparent;
    animation: calmBreath 4s ease-in-out infinite;
    pointer-events: none;
  }

  .clay-badge {
    position: absolute;
    top: 2px;
    right: 2px;
    min-width: 24px;
    height: 24px;
    border-radius: 12px;
    /* Clay badge: puffy orange-brown */
    background: linear-gradient(160deg, #e8956a 0%, #c96a38 100%);
    box-shadow:
      0 4px 0px #8b3d14,
      0 6px 12px rgba(139,61,20,0.35),
      inset 0 2px 4px rgba(255,200,160,0.6);
    border: 2.5px solid rgba(255,255,255,0.7);
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 0 5px;
    z-index: 10;
    animation: badgePop 0.38s cubic-bezier(0.34,1.56,0.64,1) forwards,
               clayBadgePulse 2.2s ease-in-out 0.4s infinite;
  }

  .clay-badge-num {
    color: #fff;
    font-size: 11px;
    font-weight: 700;
    line-height: 1;
    letter-spacing: -0.02em;
    text-shadow: 0 1px 2px rgba(0,0,0,0.25);
  }
`;

function BellSvg({ active, clay = false }: { active: boolean; clay?: boolean }) {
  const color = clay
    ? active ? "#8b5530" : "#d4b898"
    : active ? "#8b6f47" : "#c5bfba";
  const glow = active
    ? clay
      ? "drop-shadow(0 2px 5px rgba(139,85,48,0.35))"
      : "drop-shadow(0 2px 6px rgba(139,111,71,0.3))"
    : "none";
  return (
    <svg
      width="40"
      height="40"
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
        opacity="0.65"
        style={{ transition: "fill 0.5s" }}
      />
    </svg>
  );
}

function Bell({ clay = false }: { clay?: boolean }) {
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

  if (clay) {
    return (
      <div className="clay-wrap" onClick={handleClick}>
        <button className="clay-btn" aria-label="Уведомления">
          {count > 0 ? (
            <>
              <div className="clay-stripe" />
              <div className="clay-stripe" />
              <div className="clay-stripe" />
            </>
          ) : (
            <div className="clay-calm" />
          )}
          <div
            className={`bell-icon${shaking ? " shaking" : ""}`}
            onAnimationEnd={() => setShaking(false)}
          >
            <BellSvg active={count > 0} clay />
          </div>
        </button>
        {count > 0 && (
          <div className="clay-badge" key={badgeKey}>
            <span className="clay-badge-num">{count > 99 ? "99+" : count}</span>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="bell-wrap" onClick={handleClick}>
      <button className="bell-btn" aria-label="Уведомления">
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
        <Bell clay />
      </div>
    </>
  );
}
