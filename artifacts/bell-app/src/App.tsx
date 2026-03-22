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

  @keyframes glassStripe {
    0%   { transform: translate(-50%,-50%) scale(0.08); opacity: 0.8; }
    80%  { opacity: 0.2; }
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

  @keyframes glassBadgePulse {
    0%, 100% { transform: scale(1); box-shadow: 0 4px 0px #7a3fcf, 0 6px 14px rgba(120,60,200,0.35); }
    50%       { transform: scale(1.06); box-shadow: 0 4px 0px #7a3fcf, 0 8px 18px rgba(120,60,200,0.45); }
  }

  @keyframes calmBreath {
    0%, 100% { opacity: 0.06; transform: translate(-50%,-50%) scale(0.5); }
    50%       { opacity: 0.14; transform: translate(-50%,-50%) scale(0.9); }
  }

  @keyframes goldBadgePulse {
    0%, 100% { transform: scale(1); box-shadow: 0 2px 10px rgba(180,130,0,0.5), 0 0 0 0 rgba(212,175,55,0.4); }
    50%       { transform: scale(1.06); box-shadow: 0 2px 16px rgba(180,130,0,0.7), 0 0 0 5px rgba(212,175,55,0); }
  }

  @keyframes goldStripe {
    0%   { transform: translate(-50%,-50%) scale(0.08); opacity: 0.75; }
    80%  { opacity: 0.18; }
    100% { transform: translate(-50%,-50%) scale(1.05); opacity: 0; }
  }

  @keyframes goldShimmer {
    0%   { background-position: -200% center; }
    100% { background-position: 200% center; }
  }

  @keyframes neonBadgePulse {
    0%, 100% { transform: scale(1); box-shadow: 0 0 6px #00ffe0, 0 0 14px rgba(0,255,224,0.5); }
    50%       { transform: scale(1.07); box-shadow: 0 0 10px #00ffe0, 0 0 24px rgba(0,255,224,0.7); }
  }

  @keyframes neonStripe {
    0%   { transform: translate(-50%,-50%) scale(0.08); opacity: 0.9; }
    80%  { opacity: 0.2; }
    100% { transform: translate(-50%,-50%) scale(1.05); opacity: 0; }
  }

  @keyframes neonCalm {
    0%, 100% { opacity: 0.08; transform: translate(-50%,-50%) scale(0.5); box-shadow: 0 0 6px #00ffe0; }
    50%       { opacity: 0.2; transform: translate(-50%,-50%) scale(0.88); box-shadow: 0 0 12px #00ffe0; }
  }

  @keyframes blob1 {
    0%, 100% { transform: translate(0,0) scale(1); }
    33%       { transform: translate(20px, -15px) scale(1.08); }
    66%       { transform: translate(-10px, 10px) scale(0.96); }
  }

  @keyframes blob2 {
    0%, 100% { transform: translate(0,0) scale(1); }
    33%       { transform: translate(-18px, 12px) scale(1.05); }
    66%       { transform: translate(14px, -8px) scale(0.98); }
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
    position: relative;
    overflow: hidden;
  }

  /* Coloured blobs behind glassmorphism panel */
  .blob {
    position: absolute;
    border-radius: 50%;
    filter: blur(60px);
    pointer-events: none;
    z-index: 0;
  }

  .blob-1 {
    width: 260px;
    height: 260px;
    background: rgba(160, 100, 230, 0.22);
    top: 20%;
    right: 28%;
    animation: blob1 9s ease-in-out infinite;
  }

  .blob-2 {
    width: 200px;
    height: 200px;
    background: rgba(80, 160, 240, 0.2);
    bottom: 25%;
    right: 22%;
    animation: blob2 11s ease-in-out infinite;
  }

  .blob-3 {
    width: 180px;
    height: 180px;
    background: rgba(240, 120, 160, 0.16);
    top: 30%;
    right: 18%;
    animation: blob1 13s ease-in-out infinite reverse;
  }

  /* ── GLASS NEUMORPHISM (unchanged) ── */
  .bell-wrap {
    position: relative;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    z-index: 1;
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

  /* ── GLASSMORPHISM ── */
  .glass-wrap {
    position: relative;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    z-index: 1;
  }

  .glass-btn {
    position: relative;
    width: 100px;
    height: 100px;
    border-radius: 50%;
    border: none;
    outline: none;
    overflow: hidden;
    cursor: pointer;

    background: rgba(255, 255, 255, 0.14);
    backdrop-filter: blur(24px);
    -webkit-backdrop-filter: blur(24px);

    border: 1px solid rgba(255, 255, 255, 0.45);
    box-shadow:
      0 8px 32px rgba(80, 40, 160, 0.18),
      0 2px 8px rgba(0, 0, 0, 0.1),
      inset 0 1px 0 rgba(255, 255, 255, 0.5),
      inset 0 -1px 0 rgba(120, 80, 200, 0.08);

    transition: box-shadow 0.3s, transform 0.15s, background 0.3s;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  .glass-btn:hover {
    background: rgba(255, 255, 255, 0.2);
    box-shadow:
      0 12px 40px rgba(80, 40, 160, 0.24),
      0 4px 12px rgba(0, 0, 0, 0.12),
      inset 0 1px 0 rgba(255, 255, 255, 0.6),
      inset 0 -1px 0 rgba(120, 80, 200, 0.1);
  }

  .glass-btn:active {
    transform: scale(0.96);
    background: rgba(255, 255, 255, 0.1);
  }

  .glass-stripe {
    position: absolute;
    top: 50%;
    left: 50%;
    width: 96px;
    height: 96px;
    border-radius: 50%;
    background: transparent;
    border: 2px solid rgba(180, 140, 255, 0.55);
    transform: translate(-50%, -50%) scale(0.08);
    animation: glassStripe 3.2s cubic-bezier(0.15, 0.5, 0.4, 1) infinite;
    pointer-events: none;
  }

  .glass-stripe:nth-child(2) {
    border-color: rgba(140, 180, 255, 0.4);
    border-width: 1.5px;
    animation-delay: 1.07s;
  }

  .glass-stripe:nth-child(3) {
    border-color: rgba(200, 140, 255, 0.25);
    border-width: 1px;
    animation-delay: 2.13s;
  }

  .glass-calm {
    position: absolute;
    top: 50%;
    left: 50%;
    width: 70px;
    height: 70px;
    border-radius: 50%;
    border: 1px solid rgba(180, 160, 230, 0.3);
    background: transparent;
    animation: calmBreath 4s ease-in-out infinite;
    pointer-events: none;
  }

  .glass-badge {
    position: absolute;
    top: 4px;
    right: 4px;
    min-width: 22px;
    height: 22px;
    border-radius: 11px;
    background: rgba(140, 80, 220, 0.7);
    backdrop-filter: blur(8px);
    -webkit-backdrop-filter: blur(8px);
    border: 1.5px solid rgba(200, 170, 255, 0.55);
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 0 5px;
    z-index: 10;
    box-shadow: 0 2px 12px rgba(120, 60, 200, 0.4);
    animation: badgePop 0.38s cubic-bezier(0.34,1.56,0.64,1) forwards,
               glassBadgePulse 2.2s ease-in-out 0.4s infinite;
  }

  .glass-badge-num {
    color: #fff;
    font-size: 11px;
    font-weight: 700;
    line-height: 1;
    letter-spacing: -0.02em;
  }

  /* ── LUX GOLD ── */
  .gold-wrap {
    position: relative;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    z-index: 1;
  }

  .gold-btn {
    position: relative;
    width: 100px;
    height: 100px;
    border-radius: 50%;
    border: none;
    outline: none;
    overflow: hidden;
    cursor: pointer;

    background: linear-gradient(145deg, #f2d98a 0%, #c9a227 50%, #e8c255 100%);
    backdrop-filter: blur(8px);
    -webkit-backdrop-filter: blur(8px);

    box-shadow:
      10px 10px 24px rgba(120, 80, 0, 0.3),
      -6px -6px 16px rgba(255, 240, 160, 0.75),
      inset 0 2px 0 rgba(255, 248, 200, 0.8),
      inset 0 -2px 0 rgba(100, 60, 0, 0.18);

    border: 1.5px solid rgba(255, 230, 100, 0.6);
    transition: box-shadow 0.3s, transform 0.15s;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  /* Shimmer overlay inside the gold button */
  .gold-btn::after {
    content: '';
    position: absolute;
    inset: 0;
    border-radius: 50%;
    background: linear-gradient(
      105deg,
      transparent 30%,
      rgba(255,248,200,0.45) 50%,
      transparent 70%
    );
    background-size: 200% auto;
    animation: goldShimmer 3.5s linear infinite;
    pointer-events: none;
  }

  .gold-btn:hover {
    box-shadow:
      14px 14px 28px rgba(120, 80, 0, 0.35),
      -8px -8px 20px rgba(255, 245, 180, 0.85),
      inset 0 2px 0 rgba(255, 248, 200, 0.9),
      inset 0 -2px 0 rgba(100, 60, 0, 0.2);
  }

  .gold-btn:active {
    transform: scale(0.96);
    box-shadow:
      4px 4px 10px rgba(120, 80, 0, 0.22),
      -2px -2px 8px rgba(255, 245, 180, 0.7),
      inset 3px 3px 8px rgba(100, 60, 0, 0.2),
      inset -2px -2px 6px rgba(255, 240, 150, 0.5);
  }

  .gold-stripe {
    position: absolute;
    top: 50%;
    left: 50%;
    width: 96px;
    height: 96px;
    border-radius: 50%;
    background: transparent;
    border: 2px solid rgba(255, 220, 80, 0.7);
    transform: translate(-50%, -50%) scale(0.08);
    animation: goldStripe 3.2s cubic-bezier(0.15, 0.5, 0.4, 1) infinite;
    pointer-events: none;
  }

  .gold-stripe:nth-child(2) {
    border-color: rgba(220, 170, 40, 0.5);
    border-width: 1.5px;
    animation-delay: 1.07s;
  }

  .gold-stripe:nth-child(3) {
    border-color: rgba(200, 150, 20, 0.3);
    border-width: 1px;
    animation-delay: 2.13s;
  }

  .gold-calm {
    position: absolute;
    top: 50%;
    left: 50%;
    width: 68px;
    height: 68px;
    border-radius: 50%;
    border: 1.5px solid rgba(255, 230, 100, 0.4);
    background: transparent;
    animation: calmBreath 4s ease-in-out infinite;
    pointer-events: none;
  }

  .gold-badge {
    position: absolute;
    top: 4px;
    right: 4px;
    min-width: 22px;
    height: 22px;
    border-radius: 11px;
    background: linear-gradient(135deg, #3d2800, #7a5200, #c49000);
    border: 2px solid rgba(255, 220, 80, 0.7);
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 0 5px;
    z-index: 10;
    box-shadow: 0 2px 10px rgba(150, 100, 0, 0.5);
    animation: badgePop 0.38s cubic-bezier(0.34,1.56,0.64,1) forwards,
               goldBadgePulse 2.2s ease-in-out 0.4s infinite;
  }

  .gold-badge-num {
    color: #ffe98a;
    font-size: 11px;
    font-weight: 700;
    line-height: 1;
    letter-spacing: -0.02em;
    text-shadow: 0 1px 3px rgba(0,0,0,0.4);
  }

  /* ── DARK NEON ── */
  .neon-wrap {
    position: relative;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    z-index: 1;
  }

  .neon-btn {
    position: relative;
    width: 100px;
    height: 100px;
    border-radius: 50%;
    border: none;
    outline: none;
    overflow: hidden;
    cursor: pointer;

    background: radial-gradient(circle at 35% 35%, #1a1f2e, #0a0d14);
    border: 1.5px solid rgba(0, 255, 224, 0.35);
    box-shadow:
      0 0 0 1px rgba(0,255,224,0.08),
      0 0 20px rgba(0,255,224,0.15),
      0 8px 32px rgba(0,0,0,0.5),
      inset 0 1px 0 rgba(0,255,224,0.12);

    transition: box-shadow 0.3s, transform 0.15s;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  .neon-btn:hover {
    box-shadow:
      0 0 0 1px rgba(0,255,224,0.15),
      0 0 28px rgba(0,255,224,0.28),
      0 10px 36px rgba(0,0,0,0.55),
      inset 0 1px 0 rgba(0,255,224,0.18);
    border-color: rgba(0,255,224,0.55);
  }

  .neon-btn:active {
    transform: scale(0.96);
    box-shadow:
      0 0 14px rgba(0,255,224,0.35),
      0 4px 16px rgba(0,0,0,0.4),
      inset 0 2px 8px rgba(0,0,0,0.5);
  }

  .neon-stripe {
    position: absolute;
    top: 50%;
    left: 50%;
    width: 96px;
    height: 96px;
    border-radius: 50%;
    background: transparent;
    border: 1.5px solid rgba(0, 255, 224, 0.7);
    box-shadow: 0 0 6px rgba(0,255,224,0.4);
    transform: translate(-50%, -50%) scale(0.08);
    animation: neonStripe 3.2s cubic-bezier(0.15, 0.5, 0.4, 1) infinite;
    pointer-events: none;
  }

  .neon-stripe:nth-child(2) {
    border-color: rgba(0,200,255,0.5);
    box-shadow: 0 0 5px rgba(0,200,255,0.3);
    border-width: 1px;
    animation-delay: 1.07s;
  }

  .neon-stripe:nth-child(3) {
    border-color: rgba(160,80,255,0.4);
    box-shadow: 0 0 4px rgba(160,80,255,0.25);
    border-width: 1px;
    animation-delay: 2.13s;
  }

  .neon-calm {
    position: absolute;
    top: 50%;
    left: 50%;
    width: 65px;
    height: 65px;
    border-radius: 50%;
    border: 1px solid rgba(0,255,224,0.2);
    background: transparent;
    animation: neonCalm 4s ease-in-out infinite;
    pointer-events: none;
  }

  .neon-badge {
    position: absolute;
    top: 4px;
    right: 4px;
    min-width: 22px;
    height: 22px;
    border-radius: 11px;
    background: #0a0d14;
    border: 1.5px solid #00ffe0;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 0 5px;
    z-index: 10;
    animation: badgePop 0.38s cubic-bezier(0.34,1.56,0.64,1) forwards,
               neonBadgePulse 2.2s ease-in-out 0.4s infinite;
  }

  .neon-badge-num {
    color: #00ffe0;
    font-size: 11px;
    font-weight: 700;
    line-height: 1;
    letter-spacing: -0.02em;
    text-shadow: 0 0 6px #00ffe0;
  }
`;

function BellSvg({ active, variant = "neu" }: { active: boolean; variant?: "neu" | "glass" | "neon" | "gold" }) {
  const color = variant === "glass"
    ? active ? "rgba(200,170,255,0.95)" : "rgba(200,190,230,0.45)"
    : variant === "neon"
    ? active ? "#00ffe0" : "rgba(0,255,224,0.2)"
    : variant === "gold"
    ? active ? "#3d2200" : "rgba(80,50,0,0.35)"
    : active ? "#8b6f47" : "#c5bfba";

  const glow = active
    ? variant === "glass"
      ? "drop-shadow(0 2px 8px rgba(160,100,255,0.5))"
      : variant === "neon"
      ? "drop-shadow(0 0 8px #00ffe0) drop-shadow(0 0 16px rgba(0,255,224,0.6))"
      : variant === "gold"
      ? "drop-shadow(0 2px 10px rgba(80,40,0,0.6))"
      : "drop-shadow(0 2px 6px rgba(139,111,71,0.3))"
    : variant === "neon"
    ? "drop-shadow(0 0 3px rgba(0,255,224,0.15))"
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

function Bell({ variant = "neu" }: { variant?: "neu" | "glass" | "neon" | "gold" }) {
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

  const wrapClass   = variant === "glass" ? "glass-wrap"      : variant === "neon" ? "neon-wrap"      : variant === "gold" ? "gold-wrap"      : "bell-wrap";
  const btnClass    = variant === "glass" ? "glass-btn"       : variant === "neon" ? "neon-btn"       : variant === "gold" ? "gold-btn"       : "bell-btn";
  const stripeClass = variant === "glass" ? "glass-stripe"    : variant === "neon" ? "neon-stripe"    : variant === "gold" ? "gold-stripe"    : "stripe";
  const calmClass   = variant === "glass" ? "glass-calm"      : variant === "neon" ? "neon-calm"      : variant === "gold" ? "gold-calm"      : "calm-ring";
  const badgeClass  = variant === "glass" ? "glass-badge"     : variant === "neon" ? "neon-badge"     : variant === "gold" ? "gold-badge"     : "badge";
  const numClass    = variant === "glass" ? "glass-badge-num" : variant === "neon" ? "neon-badge-num" : variant === "gold" ? "gold-badge-num" : "badge-num";

  return (
    <div className={wrapClass} onClick={handleClick}>
      <button className={btnClass} aria-label="Уведомления">
        {count > 0 ? (
          <>
            <div className={stripeClass} />
            <div className={stripeClass} />
            <div className={stripeClass} />
          </>
        ) : (
          <div className={calmClass} />
        )}
        <div
          className={`bell-icon${shaking ? " shaking" : ""}`}
          onAnimationEnd={() => setShaking(false)}
        >
          <BellSvg active={count > 0} variant={variant} />
        </div>
      </button>

      {count > 0 && (
        <div className={badgeClass} key={badgeKey}>
          <span className={numClass}>{count > 99 ? "99+" : count}</span>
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
        <div className="blob blob-1" />
        <div className="blob blob-2" />
        <div className="blob blob-3" />
        <Bell variant="neu" />
        <Bell variant="glass" />
        <Bell variant="neon" />
        <Bell variant="gold" />
      </div>
    </>
  );
}
