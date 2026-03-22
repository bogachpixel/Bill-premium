import { useState, useEffect, useRef } from "react";

const css = `
  @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap');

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

  @keyframes panelIn {
    from { opacity: 0; transform: translateY(-12px) scale(0.97); }
    to   { opacity: 1; transform: translateY(0) scale(1); }
  }

  @keyframes itemIn {
    from { opacity: 0; transform: translateX(-8px); }
    to   { opacity: 1; transform: translateX(0); }
  }

  .page {
    min-height: 100vh;
    display: flex;
    align-items: center;
    justify-content: center;
    background: linear-gradient(145deg, #f5ede0 0%, #ede4d4 45%, #f2e8d8 100%);
    animation: fadeIn 0.5s ease;
  }

  /* ── Bell ── */
  .ui-root {
    position: relative;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 0;
  }

  .bell-wrap {
    position: relative;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    z-index: 10;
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
    top: 50%; left: 50%;
    width: 106px; height: 106px;
    border-radius: 50%;
    background: transparent;
    border: 2.5px solid rgba(168, 135, 90, 0.4);
    transform: translate(-50%, -50%) scale(0.08);
    animation: stripe 3.2s cubic-bezier(0.15, 0.5, 0.4, 1) infinite;
    pointer-events: none;
  }
  .stripe:nth-child(2) { border-color: rgba(168,135,90,0.25); border-width: 2px; animation-delay: 1.07s; }
  .stripe:nth-child(3) { border-color: rgba(168,135,90,0.14); border-width: 1.5px; animation-delay: 2.13s; }

  .calm-ring {
    position: absolute;
    top: 50%; left: 50%;
    width: 74px; height: 74px;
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
  .bell-icon.shaking { animation: bellShake 0.9s ease-in-out; }

  .badge {
    position: absolute;
    top: 5px; right: 5px;
    min-width: 23px; height: 23px;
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

  /* ── Panel ── */
  .panel {
    position: absolute;
    top: calc(100% + 20px);
    left: 50%;
    transform: translateX(-50%);
    width: 340px;
    background: linear-gradient(160deg, #faf4ec 0%, #f3e8d6 100%);
    border-radius: 22px;
    border: 1px solid rgba(220, 195, 155, 0.5);
    box-shadow:
      16px 16px 40px rgba(140, 100, 50, 0.16),
      -8px -8px 24px rgba(255, 252, 244, 0.9),
      inset 0 1px 0 rgba(255, 252, 244, 0.85);
    overflow: hidden;
    z-index: 100;
    animation: panelIn 0.28s cubic-bezier(0.22, 1, 0.36, 1) forwards;
  }

  .panel-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 18px 20px 14px;
    border-bottom: 1px solid rgba(168, 135, 90, 0.12);
  }

  .panel-title {
    font-size: 15px;
    font-weight: 700;
    color: #5a4228;
    letter-spacing: -0.01em;
  }

  .panel-mark-all {
    font-size: 11.5px;
    font-weight: 500;
    color: #a8845a;
    cursor: pointer;
    background: none;
    border: none;
    outline: none;
    padding: 4px 8px;
    border-radius: 8px;
    transition: background 0.18s, color 0.18s;
  }
  .panel-mark-all:hover {
    background: rgba(168, 135, 90, 0.1);
    color: #7a5a30;
  }

  .panel-list {
    overflow-y: auto;
    max-height: 360px;
  }
  .panel-list::-webkit-scrollbar { width: 4px; }
  .panel-list::-webkit-scrollbar-track { background: transparent; }
  .panel-list::-webkit-scrollbar-thumb { background: rgba(168,135,90,0.2); border-radius: 4px; }

  .notif-item {
    display: flex;
    align-items: flex-start;
    gap: 13px;
    padding: 14px 20px;
    cursor: pointer;
    transition: background 0.18s;
    position: relative;
    animation: itemIn 0.32s ease both;
  }
  .notif-item:not(:last-child)::after {
    content: '';
    position: absolute;
    bottom: 0; left: 20px; right: 20px;
    height: 1px;
    background: rgba(168, 135, 90, 0.1);
  }
  .notif-item:hover { background: rgba(168, 135, 90, 0.06); }
  .notif-item.unread { background: rgba(168, 135, 90, 0.05); }
  .notif-item.unread:hover { background: rgba(168, 135, 90, 0.1); }

  .notif-item:nth-child(1) { animation-delay: 0.04s; }
  .notif-item:nth-child(2) { animation-delay: 0.08s; }
  .notif-item:nth-child(3) { animation-delay: 0.12s; }
  .notif-item:nth-child(4) { animation-delay: 0.16s; }
  .notif-item:nth-child(5) { animation-delay: 0.20s; }

  .notif-avatar {
    flex-shrink: 0;
    width: 42px; height: 42px;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 19px;
    box-shadow:
      4px 4px 10px rgba(140,100,50,0.14),
      -2px -2px 7px rgba(255,252,244,0.85);
  }

  .notif-body { flex: 1; min-width: 0; }

  .notif-name {
    font-size: 13px;
    font-weight: 600;
    color: #4a3318;
    line-height: 1.3;
    margin-bottom: 2px;
  }

  .notif-text {
    font-size: 12.5px;
    font-weight: 400;
    color: #8a6e50;
    line-height: 1.45;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .notif-time {
    font-size: 11px;
    color: #b8a080;
    margin-top: 4px;
  }

  .notif-dot {
    flex-shrink: 0;
    width: 7px; height: 7px;
    border-radius: 50%;
    background: linear-gradient(135deg, #c49a60, #a07840);
    margin-top: 6px;
    box-shadow: 0 0 4px rgba(180,140,70,0.35);
  }

  .panel-footer {
    padding: 12px 20px 16px;
    text-align: center;
    border-top: 1px solid rgba(168, 135, 90, 0.1);
  }
  .panel-footer-btn {
    font-size: 12.5px;
    font-weight: 500;
    color: #a8845a;
    cursor: pointer;
    background: none;
    border: none;
    outline: none;
    transition: color 0.18s;
  }
  .panel-footer-btn:hover { color: #6a4820; }
`;

const NOTIFICATIONS = [
  {
    id: 1,
    emoji: "🤍",
    bg: "linear-gradient(145deg, #fff0e8, #f5ddc8)",
    name: "Алина Морозова",
    text: "оценила вашу работу «Редизайн приложения»",
    time: "2 мин назад",
    unread: true,
  },
  {
    id: 2,
    emoji: "💬",
    bg: "linear-gradient(145deg, #eef4ff, #ddeaf8)",
    name: "Михаил Захаров",
    text: "«Отличная работа, очень чисто и стильно!»",
    time: "18 мин назад",
    unread: true,
  },
  {
    id: 3,
    emoji: "✦",
    bg: "linear-gradient(145deg, #f0f8ee, #daeeda)",
    name: "Новый заказ",
    text: "Логотип для бренда Maison · 45 000 ₽",
    time: "1 ч назад",
    unread: true,
  },
  {
    id: 4,
    emoji: "👤",
    bg: "linear-gradient(145deg, #f5f0ff, #e8e0f8)",
    name: "Даниил Соколов",
    text: "подписался на ваш профиль",
    time: "3 ч назад",
    unread: false,
  },
  {
    id: 5,
    emoji: "📎",
    bg: "linear-gradient(145deg, #fff8e8, #f5ead0)",
    name: "Команда Studio",
    text: "поделилась файлом «Брендбук v2.pdf»",
    time: "вчера",
    unread: false,
  },
];

function BellSvg({ active }: { active: boolean }) {
  const color = active ? "#8b6845" : "#c9bba8";
  const glow  = active ? "drop-shadow(0 2px 6px rgba(120,85,40,0.28))" : "none";
  return (
    <svg width="44" height="44" viewBox="0 0 24 24" fill="none"
      style={{ filter: glow, transition: "filter 0.5s" }}>
      <path
        d="M12 2.5C10.07 2.5 8.5 4.07 8.5 6V6.78C6.04 7.67 4.5 9.96 4.5 12.5V17.5L2.5 19.5V20.5H21.5V19.5L19.5 17.5V12.5C19.5 9.96 17.96 7.67 15.5 6.78V6C15.5 4.07 13.93 2.5 12 2.5Z"
        fill={color} style={{ transition: "fill 0.5s" }}
      />
      <path
        d="M9.5 20.5C9.5 21.88 10.62 23 12 23C13.38 23 14.5 21.88 14.5 20.5H9.5Z"
        fill={color} opacity="0.6" style={{ transition: "fill 0.5s" }}
      />
    </svg>
  );
}

function Bell() {
  const [notifs, setNotifs] = useState(NOTIFICATIONS);
  const [open, setOpen] = useState(false);
  const [shaking, setShaking] = useState(false);
  const [badgeKey, setBadgeKey] = useState(0);
  const rootRef = useRef<HTMLDivElement>(null);

  const unreadCount = notifs.filter((n) => n.unread).length;

  const shake = () => {
    setShaking(false);
    requestAnimationFrame(() => requestAnimationFrame(() => setShaking(true)));
  };

  useEffect(() => {
    if (unreadCount > 0) {
      shake();
      const t = setInterval(shake, 3600);
      return () => clearInterval(t);
    }
  }, [unreadCount > 0]);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    if (open) document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, [open]);

  const handleBellClick = () => {
    setOpen((v) => !v);
  };

  const markAll = (e: React.MouseEvent) => {
    e.stopPropagation();
    setNotifs((prev) => prev.map((n) => ({ ...n, unread: false })));
    setBadgeKey((k) => k + 1);
  };

  const dismissItem = (id: number, e: React.MouseEvent) => {
    e.stopPropagation();
    setNotifs((prev) => prev.filter((n) => n.id !== id));
  };

  return (
    <div className="ui-root" ref={rootRef}>
      <div className="bell-wrap" onClick={handleBellClick}>
        <button
          className={`bell-btn${unreadCount === 0 ? " bell-btn--calm" : ""}`}
          aria-label="Уведомления"
        >
          {unreadCount > 0 ? (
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
            <BellSvg active={unreadCount > 0} />
          </div>
        </button>

        {unreadCount > 0 && (
          <div className="badge" key={badgeKey}>
            <span className="badge-num">{unreadCount > 99 ? "99+" : unreadCount}</span>
          </div>
        )}
      </div>

      {open && (
        <div className="panel">
          <div className="panel-header">
            <span className="panel-title">Уведомления</span>
            {unreadCount > 0 && (
              <button className="panel-mark-all" onClick={markAll}>
                Прочитать все
              </button>
            )}
          </div>

          <div className="panel-list">
            {notifs.length === 0 ? (
              <div style={{ padding: "32px 20px", textAlign: "center", color: "#b8a080", fontSize: 13 }}>
                Всё просмотрено ✓
              </div>
            ) : (
              notifs.map((n) => (
                <div
                  key={n.id}
                  className={`notif-item${n.unread ? " unread" : ""}`}
                  onClick={(e) => dismissItem(n.id, e)}
                >
                  <div className="notif-avatar" style={{ background: n.bg }}>
                    {n.emoji}
                  </div>
                  <div className="notif-body">
                    <div className="notif-name">{n.name}</div>
                    <div className="notif-text">{n.text}</div>
                    <div className="notif-time">{n.time}</div>
                  </div>
                  {n.unread && <div className="notif-dot" />}
                </div>
              ))
            )}
          </div>

          {notifs.length > 0 && (
            <div className="panel-footer">
              <button
                className="panel-footer-btn"
                onClick={(e) => { e.stopPropagation(); setNotifs([]); }}
              >
                Очистить всё
              </button>
            </div>
          )}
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
