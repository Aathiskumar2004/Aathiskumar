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
    const loadingDuration = 800;
    const totalDuration = 1950;

    const root = document.documentElement;

    root.setAttribute("data-ak-intro", "true");

    // Animated percentage counter
    const updateProgress = (currentTime) => {
      const elapsed = currentTime - startTime - loadingDelay;

      const time = Math.max(
        0,
        Math.min(elapsed / loadingDuration, 1)
      );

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
    window.addEventListener("keydown", finishIntro);
    window.addEventListener("wheel", finishIntro);
    window.addEventListener("pointerdown", finishIntro);
    window.addEventListener("touchstart", finishIntro);

    return () => {
      clearTimeout(timer);
      cancelAnimationFrame(animationFrame);

      root.removeAttribute("data-ak-intro");

      window.removeEventListener("keydown", finishIntro);
      window.removeEventListener("wheel", finishIntro);
      window.removeEventListener("pointerdown", finishIntro);
      window.removeEventListener("touchstart", finishIntro);
    };
  }, [visible]);

  if (!visible) return null;

  return (
    <>
      <style>{`
        /* ==============================
           FULL SCREEN INTRO
        ============================== */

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

          animation: akCurtainReveal
            10.6s
            15.2s
            cubic-bezier(0.76, 0, 0.24, 1)
            both;
        }

        .ak-intro-container {
          width: 96vw;
          text-align: center;
        }

        /* ==============================
           AK LOGO
        ============================== */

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

          animation: akFadeIn
            0.48s
            cubic-bezier(0.22, 1, 0.36, 1)
            both;
        }

        .ak-first-name,
        .ak-last-name {
          display: flex;
          align-items: center;
          flex: none;
        }

        /* AATHIS */

        .ak-first-name {
          color: #111111;
        }

        /* KUMAR */

        .ak-last-name {
          color: #e63926;

          animation: akNameSpacing
            1.69s
            0.36s
            cubic-bezier(0.65, 0, 0.25, 1)
            both;
        }

        /* Hidden letters expansion */

        .ak-expand {
          display: block;

          overflow: hidden;
          white-space: nowrap;
          line-height: 1.2;

          animation: akLetterExpand
            1.69s
            0.36s
            cubic-bezier(0.65, 0, 0.25, 1)
            both;
        }

        .ak-last-name .ak-expand {
          animation-delay: 0.43s;
        }

        /* Red Dot */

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

        /* ==============================
           LOADING PERCENTAGE
        ============================== */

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

        /* ==============================
           PROGRESS BAR
        ============================== */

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

        /* ==============================
           HERO NAME REVEAL
        ============================== */

        html[data-ak-intro="true"]
        #home [data-intro="first"] {
          animation: akFadeIn
            7.42s
            6.32s
            ease-out
            both;
        }

        html[data-ak-intro="true"]
        #home [data-intro="last"] {
          animation: akHeroReveal
            7.48s
            6.42s
            cubic-bezier(0.22, 1, 0.36, 1)
            both;
        }

        /* ==============================
           KEYFRAME ANIMATIONS
        ============================== */

        @keyframes akFadeIn {
          from {
            opacity: 0;
            transform: translateY(18px);
          }

          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes akLetterExpand {
          from {
            max-width: 0;
          }

          to {
            max-width: 6.4em;
          }
        }

        @keyframes akNameSpacing {
          from {
            margin-left: 0;
          }

          to {
            margin-left: 0.32em;
          }
        }

        @keyframes akCurtainReveal {
          from {
            transform: translateY(0);
          }

          to {
            transform: translateY(-101%);
          }
        }

        @keyframes akHeroReveal {
          from {
            clip-path: inset(0 100% 0 0);
          }

          to {
            clip-path: inset(0 0 0 0);
          }
        }

        /* ==============================
           MOBILE RESPONSIVE
        ============================== */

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

      {/* Full Screen Intro */}
      <div className="ak-intro-screen" aria-hidden="true">
        <div className="ak-intro-container">

          {/* AK to AATHIS KUMAR Animation */}
          <div className="ak-intro-logo">

            {/* A → AATHIS */}
            <span className="ak-first-name">
              A
              <span className="ak-expand">ATHIS</span>
            </span>

            {/* K → KUMAR */}
            <span className="ak-first-name">
              K
              <span className="ak-expand">UMAR</span>
            </span>

            {/* Red Dot */}
            <span className="ak-red-dot" />
            <span className="ak-expand">G</span>

          </div>

          {/* Loading Percentage */}
          <div className="ak-loading-info">
            <span>AATHIS.DEV</span>

            <span className="ak-loading-percentage">
              {progress}%
            </span>
          </div>

          {/* Animated Progress Bar */}
          <div className="ak-progress-track">
            <div
              className="ak-progress-fill"
              style={{
                transform: `scaleX(${progress / 100})`,
              }}
            />
          </div>

        </div>
      </div>
    </>
  );
}