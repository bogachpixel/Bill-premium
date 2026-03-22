import { useState, useEffect } from "react";

const styles = `
  @keyframes bellRing {
    0%   { transform: rotate(0deg); }
    5%   { transform: rotate(18deg); }
    15%  { transform: rotate(-16deg); }
    25%  { transform: rotate(14deg); }
    35%  { transform: rotate(-12deg); }
    45%  { transform: rotate(10deg); }
    55%  { transform: rotate(-7deg); }
    65%  { transform: rotate(5deg); }
    75%  { transform: rotate(-3deg); }
    85%  { transform: rotate(2deg); }
    95%  { transform: rotate(-1deg); }
    100% { transform: rotate(0deg); }
  }

  @keyframes badgePop {
    0%   { transform: scale(0.5); opacity: 0; }
    70%  { transform: scale(1.25); }
    100% { transform: scale(1); opacity: 1; }
  }

  @keyframes badgePulse {
    0%, 100% { box-shadow: 0 0 0 0 rgba(161, 131, 95, 0.55); }
    50%       { box-shadow: 0 0 0 7px rgba(161, 131, 95, 0); }
  }

  @keyframes shimmer {
    0%   { background-position: -200% center; }
    100% { background-position: 200% center; }
  }

  .bell-ringing {
    animation: bellRing 0.9s ease-in-out;
    transform-origin: top center;
  }

  .badge-pop {
    animation: badgePop 0.35s cubic-bezier(0.34, 1.56, 0.64, 1) forwards;
  }

  .badge-pulse {
    animation: badgePulse 1.8s ease-in-out infinite;
  }

  .bell-btn {
    transition: background 0.2s, transform 0.15s;
  }

  .bell-btn:hover {
    transform: scale(1.08);
  }

  .bell-btn:active {
    transform: scale(0.95);
  }

  .add-btn {
    background: linear-gradient(135deg, #a1835f 0%, #c4a07a 50%, #a1835f 100%);
    background-size: 200% auto;
    transition: background-position 0.4s, transform 0.15s, box-shadow 0.2s;
  }

  .add-btn:hover {
    background-position: right center;
    box-shadow: 0 4px 20px rgba(161, 131, 95, 0.45);
    transform: translateY(-1px);
  }

  .add-btn:active {
    transform: translateY(0px);
  }

  .clear-btn {
    transition: background 0.2s, transform 0.15s, box-shadow 0.2s;
  }

  .clear-btn:hover {
    box-shadow: 0 4px 14px rgba(0,0,0,0.15);
    transform: translateY(-1px);
  }
`;

function BellIcon({ size = 38, color = "#2c2416" }: { size?: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <path
        d="M12 2C10.07 2 8.5 3.57 8.5 5.5V6.28C6.04 7.17 4.5 9.46 4.5 12V17L2.5 19V20H21.5V19L19.5 17V12C19.5 9.46 17.96 7.17 15.5 6.28V5.5C15.5 3.57 13.93 2 12 2Z"
        fill={color}
        opacity="0.92"
      />
      <path
        d="M9.5 20C9.5 21.38 10.62 22.5 12 22.5C13.38 22.5 14.5 21.38 14.5 20H9.5Z"
        fill={color}
        opacity="0.75"
      />
      <path
        d="M8.5 5.5C8.5 5.5 9 6.5 12 6.5C15 6.5 15.5 5.5 15.5 5.5"
        stroke={color}
        strokeWidth="0.5"
        opacity="0.3"
      />
    </svg>
  );
}

export default function BellNotification() {
  const [count, setCount] = useState(3);
  const [ringing, setRinging] = useState(false);
  const [badgeKey, setBadgeKey] = useState(0);

  const triggerRing = () => {
    setRinging(false);
    requestAnimationFrame(() => {
      requestAnimationFrame(() => setRinging(true));
    });
  };

  useEffect(() => {
    if (count > 0) {
      const interval = setInterval(() => {
        triggerRing();
      }, 3500);
      return () => clearInterval(interval);
    }
  }, [count]);

  const addNotification = () => {
    setCount((c) => Math.min(c + 1, 99));
    setBadgeKey((k) => k + 1);
    triggerRing();
  };

  const clearNotifications = () => {
    setCount(0);
    setRinging(false);
  };

  const handleBellClick = () => {
    if (count > 0) triggerRing();
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "linear-gradient(145deg, #1a1610 0%, #241e15 50%, #1a1610 100%)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontFamily: "'Inter', 'SF Pro Display', system-ui, sans-serif",
      }}
    >
      <style>{styles}</style>

      <div style={{ textAlign: "center" }}>
        <p style={{
          color: "#6b5a3e",
          fontSize: "11px",
          letterSpacing: "0.25em",
          textTransform: "uppercase",
          marginBottom: "48px",
          fontWeight: 500,
        }}>
          Notification Bell
        </p>

        <div
          style={{
            display: "flex",
            justifyContent: "center",
            marginBottom: "56px",
          }}
        >
          <button
            className="bell-btn"
            onClick={handleBellClick}
            style={{
              position: "relative",
              width: "80px",
              height: "80px",
              borderRadius: "24px",
              background: "linear-gradient(145deg, #2a2318, #1e1a12)",
              border: "1px solid rgba(161, 131, 95, 0.2)",
              boxShadow:
                "0 8px 32px rgba(0,0,0,0.5), inset 0 1px 0 rgba(161,131,95,0.15)",
              cursor: count > 0 ? "pointer" : "default",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <div
              className={ringing ? "bell-ringing" : ""}
              onAnimationEnd={() => setRinging(false)}
              style={{ display: "flex", alignItems: "center", justifyContent: "center" }}
            >
              <BellIcon size={36} color="#d4b483" />
            </div>

            {count > 0 && (
              <div
                key={badgeKey}
                className="badge-pop badge-pulse"
                style={{
                  position: "absolute",
                  top: "-8px",
                  right: "-8px",
                  minWidth: "22px",
                  height: "22px",
                  borderRadius: "11px",
                  background: "linear-gradient(135deg, #8b6f47 0%, #a1835f 40%, #c4a07a 100%)",
                  border: "2px solid #1a1610",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  padding: "0 5px",
                  boxSizing: "border-box",
                }}
              >
                <span style={{
                  color: "#f5ece0",
                  fontSize: count > 9 ? "10px" : "11px",
                  fontWeight: 700,
                  lineHeight: 1,
                  letterSpacing: "-0.02em",
                }}>
                  {count > 99 ? "99+" : count}
                </span>
              </div>
            )}
          </button>
        </div>

        <div style={{ display: "flex", gap: "12px", justifyContent: "center" }}>
          <button
            className="add-btn"
            onClick={addNotification}
            style={{
              padding: "12px 24px",
              borderRadius: "12px",
              border: "none",
              color: "#f5ece0",
              fontSize: "13px",
              fontWeight: 600,
              letterSpacing: "0.02em",
              cursor: "pointer",
            }}
          >
            + Уведомление
          </button>

          <button
            className="clear-btn"
            onClick={clearNotifications}
            style={{
              padding: "12px 24px",
              borderRadius: "12px",
              border: "1px solid rgba(161, 131, 95, 0.25)",
              background: "rgba(161, 131, 95, 0.08)",
              color: "#8b7355",
              fontSize: "13px",
              fontWeight: 600,
              letterSpacing: "0.02em",
              cursor: "pointer",
            }}
          >
            Очистить
          </button>
        </div>

        <p style={{
          color: "#3d3020",
          fontSize: "11px",
          marginTop: "28px",
          letterSpacing: "0.05em",
        }}>
          {count > 0
            ? `${count} ${count === 1 ? "уведомление" : count < 5 ? "уведомления" : "уведомлений"} · нажми на колокольчик`
            : "Нет уведомлений"}
        </p>
      </div>
    </div>
  );
}
