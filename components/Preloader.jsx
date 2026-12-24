"use client";

import { useEffect, useRef, useState } from "react";

export default function Preloader() {
  const [visible, setVisible] = useState(false);
  const [progress, setProgress] = useState(0);

  const hasStarted = useRef(false);

  useEffect(() => {
    // Only show on the homepage
    if (window.location.pathname !== "/" || window.location.hash) {
      return;
    }

    // Respect reduced motion preferences
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    if (hasStarted.current) return;

    hasStarted.current = true;
    setVisible(true);
  }, []);

  useEffect(() => {
    if (!visible) return;

    let animationFrame;

    const startTime = performance.now();

    const loadingDelay = 350;
    const loadingDuration = 1800;
    const totalDuration = 3000;

    const root = document.documentElement;

    root.setAttribute("data-ak-intro", "true");

    // Animated percentage counter
    const updateProgress = (currentTime) => {
      const elapsed = currentTime - startTime - loadingDelay;
      const time = Math.max(0, Math.min(elapsed / loadingDuration, 1));
      const easedProgress = time * time * (3 - 2 * time);

      setProgress(Math.round(easedProgress * 100));

      if (time < 1) {
        animationFrame = requestAnimationFrame(updateProgress);
      }
    };

    animationFrame = requestAnimationFrame(updateProgress);

    const finishIntro = () => {
      cancelAnimationFrame(animationFrame);
      root.removeAttribute("data-ak-intro");
      setVisible(false);
    };

    const timer = setTimeout(finishIntro, totalDuration);

    // Allow users to skip the intro
    const skipEvents = ["keydown", "wheel", "pointerdown", "touchstart"];
    skipEvents.forEach((e) => window.addEventListener(e, finishIntro));

    return () => {
      clearTimeout(timer);
      cancelAnimationFrame(animationFrame);
      root.removeAttribute("data-ak-intro");
      skipEvents.forEach((e) => window.removeEventListener(e, finishIntro));
    };
  }, [visible]);

  if (!visible) return null;

  return (
    <>
      <style>{`
        /* Full screen intro */
        .ak-intro-screen {
          position: fixed;
          inset: 0;
          z-index: 99999;
          display: flex;
          align-items: center;
          justify-content: center;
          width: 100%;
          height: 100%;
          min-height: 100dvh;
          background-color: #f2efe9;
          color: #111111;
          overflow: hidden;
          user-select: none;
          animation: akCurtainReveal 0.6s 2.4s cubic-bezier(0.76, 0, 0.24, 1) both;
        }

        .ak-intro-container {
          width: 96vw;
          text-align: center;
        }

        /* AK logo */
        .ak-intro-logo {
          display: flex;
          align-items: center;
          justify-content: center;
          font-family: var(--font-display), sans-serif;
          font-weight: 800;
          font-size: min(6.7vw, 88px, 17vh);
          letter-spacing: -0.035em;
          line-height: 1;
          white-space: nowrap;
          animation: akFadeIn 0.48s cubic-bezier(0.22, 1, 0.36, 1) both;
        }

        .ak-first-name,
        .ak-last-name {
          display: flex;
          align-items: center;
          flex: none;
        }

        .ak-first-name {
          color: #111111;
        }

        .ak-last-name {
          color: #e63926;
          animation: akNameSpacing 0.69s 0.36s cubic-bezier(0.65, 0, 0.25, 1) both;
        }

        /* Hidden letters expansion */
        .ak-expand {
          display: block;
          overflow: hidden;
          white-space: nowrap;
          line-height: 1.2;
          animation: akLetterExpand 0.69s 0.36s cubic-bezier(0.65, 0, 0.25, 1) both;
        }

        .ak-last-name .ak-expand {
          animation-delay: 0.43s;
        }

        .ak-red-dot {
          display: inline-block;
          flex-shrink: 0;
          width: 0.15em;
          height: 0.15em;
          margin-left: 0.09em;
          background-color: #e63926;
          border-radius: 50%;
          transform: translateY(0.22em);
        }

        /* Loading percentage */
        .ak-loading-info {
          width: min(68vw, 340px);
          margin: 32px auto 0;
          display: flex;
          align-items: center;
          justify-content: space-between;
          font-family: var(--font-mono), monospace;
          font-size: 13px;
          font-weight: 600;
          letter-spacing: 0.09em;
          color: #111111;
        }

        .ak-loading-percentage {
          font-variant-numeric: tabular-nums;
        }

        /* Progress bar */
        .ak-progress-track {
          width: min(68vw, 340px);
          height: 3px;
          margin: 10px auto 0;
          background-color: #d9d5cd;
          overflow: hidden;
          border-radius: 10px;
        }

        .ak-progress-fill {
          width: 100%;
          height: 100%;
          background-color: #e63926;
          transform-origin: left;
          border-radius: 10px;
          will-change: transform;
        }

        /* Design-tool selection frame */
        .ak-frame {
          display: inline-block;
          position: relative;
          padding: 14px 22px;
        }

        .ak-box {
          position: absolute;
          inset: 0;
          border: 1.5px solid #e63926;
          animation: akDraw 0.6s 1.15s ease-in-out both;
        }

        .ak-handle {
          position: absolute;
          width: 9px;
          height: 9px;
          background: #f2efe9;
          border: 1.5px solid #e63926;
          animation: akPop 0.3s 1.7s both;
        }

        .ak-cursor {
          position: absolute;
          right: -14px;
          bottom: -40px;
          animation: akDrag 0.8s 1.1s cubic-bezier(0.22, 1, 0.36, 1) both;
        }

        .ak-cursor b {
          display: block;
          margin-left: 12px;
          padding: 3px 8px;
          border-radius: 4px;
          background: #e63926;
          color: #ffffff;
          font: 600 11px var(--font-mono), monospace;
        }

        /* Car on the road */
        .ak-road {
          position: absolute;
          left: 0;
          right: 0;
          bottom: calc(48px + env(safe-area-inset-bottom, 0px));
          border-bottom: 2px dashed #b9b4aa;
        }

        .ak-car {
          position: absolute;
          bottom: 0;
          width: 200px;
        }

        .ak-wheel {
          transform-box: fill-box;
          transform-origin: center;
          animation: akSpin 0.4s linear infinite;
        }

        .ak-car {
          overflow: visible;
        }

        .ak-smoke {
          opacity: 0;
          transform-box: fill-box;
          transform-origin: center;
          animation: akSmoke 0.6s ease-out infinite;
        }

        @keyframes akSmoke {
          from { opacity: 0.7; transform: translate(0, 0) scale(0.5); }
          to { opacity: 0; transform: translate(-48px, -18px) scale(2.6); }
        }

        @keyframes akSpin {
          to { transform: rotate(360deg); }
        }

        /* Hero name reveal */
        html[data-ak-intro="true"] #home [data-intro="first"] {
          animation: akFadeIn 0.5s 2.45s ease-out both;
        }

        html[data-ak-intro="true"] #home [data-intro="last"] {
          animation: akHeroReveal 0.5s 2.5s cubic-bezier(0.22, 1, 0.36, 1) both;
        }

        /* Keyframes */
        @keyframes akFadeIn {
          from { opacity: 0; transform: translateY(18px); }
          to { opacity: 1; transform: translateY(0); }
        }

        @keyframes akLetterExpand {
          from { max-width: 0; }
          to { max-width: 6.4em; }
        }

        @keyframes akNameSpacing {
          from { margin-left: 0; }
          to { margin-left: 0.32em; }
        }

        @keyframes akCurtainReveal {
          from { transform: translateY(0); }
          to { transform: translateY(-101%); }
        }

        @keyframes akHeroReveal {
          from { clip-path: inset(0 100% 0 0); }
          to { clip-path: inset(0 0 0 0); }
        }

        @keyframes akDraw {
          from { clip-path: inset(-2px 100% 100% -2px); }
          to { clip-path: inset(-2px); }
        }

        @keyframes akPop {
          from { transform: scale(0); }
          to { transform: scale(1); }
        }

        @keyframes akDrag {
          from { opacity: 0; transform: translate(-160px, -50px); }
          to { opacity: 1; transform: translate(0, 0); }
        }

        @media (max-width: 640px) {
          .ak-loading-info {
            margin-top: 24px;
            font-size: 11px;
          }

          .ak-progress-track {
            height: 2px;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .ak-intro-screen {
            display: none;
          }
        }
      `}</style>

      <div className="ak-intro-screen" aria-hidden="true">
        <div className="ak-intro-container">
          {/* AK to AATHIS KUMAR animation */}
          <div className="ak-frame">
          <span className="ak-box" />
          {[["0%", "0%"], ["100%", "0%"], ["0%", "100%"], ["100%", "100%"]].map(([x, y]) => (
            <span
              key={x + y}
              className="ak-handle"
              style={{ left: `calc(${x} - 4.5px)`, top: `calc(${y} - 4.5px)` }}
            />
          ))}
          <span className="ak-cursor">
            <svg width="16" height="16" viewBox="0 0 16 16">
              <path d="M1 1l5 14 2-6 6-2z" fill="#111111" />
            </svg>
            <b>Aathis</b>
          </span>
          <div className="ak-intro-logo">
            <span className="ak-first-name">
              A<span className="ak-expand">ATHIS</span>
            </span>

            <span className="ak-last-name">
              K<span className="ak-expand">UMAR</span>
            </span>

            <span className="ak-red-dot" />
            <span className="ak-expand">G</span>
          </div>
          </div>

          <div className="ak-loading-info">
            <span>AATHIS.DEV</span>
            <span className="ak-loading-percentage">{progress}%</span>
          </div>

          <div className="ak-progress-track">
            <div
              className="ak-progress-fill"
              style={{ transform: `scaleX(${progress / 100})` }}
            />
          </div>
        </div>

        <div className="ak-road">
          <svg
            className="ak-car"
            viewBox="0 0 220 60"
            style={{ left: `calc((100% - 200px) * ${progress / 100})` }}
          >
            <defs>
              <linearGradient id="akPaint" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#ff6b52" />
                <stop offset="0.45" stopColor="#e63926" />
                <stop offset="1" stopColor="#8f1c10" />
              </linearGradient>
            </defs>

            {/* Shadow */}
            <ellipse cx="110" cy="58" rx="104" ry="2" fill="#000000" opacity="0.18" />

            {/* Rear wing */}
            <path d="M6 10l24-3 2 6-25 4z" fill="#17171a" />
            <path d="M5 6h4v22H5z" fill="#e63926" />
            <path d="M16 16l12 22M24 15l12 22" stroke="#17171a" strokeWidth="2.5" />

            {/* Floor */}
            <path d="M24 46h160l8 5H30z" fill="#17171a" />

            {/* Body and nose */}
            <path d="M22 43l6-13q22-2 42-10l14-8 10 1 4 11 14 3q6-8 12-1l30 9q28 5 58 14v3l-60-2-10-7h-22l-8 7H58q-8-18-36-7z" fill="url(#akPaint)" />

            {/* Side pod intake, highlight and stripe */}
            <path d="M98 30q14-2 24 3l-6 9h-20z" fill="#17171a" />
            <path d="M36 30q28-4 48-15M126 27q30 7 66 16" fill="none" stroke="#ffffff" strokeWidth="1.2" opacity="0.6" />
            <path d="M62 36l36-8v3l-36 8z" fill="#f2efe9" />

            {/* Driver helmet and safety bar */}
            <circle cx="108" cy="21" r="7" fill="#f2efe9" />
            <path d="M108 18h7v4h-6z" fill="#17171a" />
            <path d="M98 24q8-14 30 2M113 15l6 11" fill="none" stroke="#17171a" strokeWidth="2.5" />

            {/* Mirror and suspension */}
            <path d="M127 24l8-3 2 4-8 2z" fill="#17171a" />
            <path d="M52 40l26-4M52 44l28 2M172 44l-28-8M172 46l-30 2" stroke="#45454b" strokeWidth="1.5" />

            {/* Front wing */}
            <path d="M184 48h30v4h-30zM190 43h22v3h-22z" fill="#17171a" />
            <path d="M212 39h4v13h-4z" fill="#e63926" />

            {/* Tyre smoke, only while the car is moving */}
            {progress > 0 && progress < 100 &&
              [0, 1, 2, 3, 4].map((i) => (
                <circle
                  key={i}
                  className="ak-smoke"
                  cx="34"
                  cy="52"
                  r="6"
                  fill="#8f8b83"
                  style={{ animationDelay: `${i * 0.12}s` }}
                />
              ))}

            {/* Wheels */}
            {[46, 172].map((cx) => (
              <g key={cx}>
                <circle cx={cx} cy="42" r="16" fill="#121214" />
                <circle cx={cx} cy="42" r="13" fill="none" stroke="#f2b632" strokeWidth="1" />
                <g className="ak-wheel">
                  <circle cx={cx} cy="42" r="9" fill="#8d9096" />
                  <path
                    d={`M${cx - 8} 42h16M${cx} 34v16M${cx - 5.5} 36.5l11 11M${cx - 5.5} 47.5l11-11`}
                    stroke="#2b2b30"
                    strokeWidth="1.5"
                  />
                  <circle cx={cx} cy="42" r="2.5" fill="#e63926" />
                </g>
              </g>
            ))}
          </svg>
        </div>
      </div>
    </>
  );
}