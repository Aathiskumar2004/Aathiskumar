import { gsap, ScrollTrigger } from "@/lib/gsap";

/* ------------------------------------------------------------------ *
 *  enhanceSection(root)
 *
 *  One helper that adds the shared animations to a section. It looks
 *  for these class names inside `root`:
 *
 *    .gsap-section-header   eyebrow slides in, title wipes in, text rises
 *    .gsap-reveal           fades up when scrolled into view
 *    .gsap-chip-group       children pop in one by one (tags, badges)
 *    .gsap-list-group       children slide in one by one (lists, rows)
 *    .gsap-tilt             3D tilt + cursor glare   (data-tilt="5" = max degrees)
 *    .gsap-magnetic         button leans toward the cursor (data-magnet="0.3")
 *    .gsap-timeline         vertical line draws on scroll
 *    .gsap-timeline-dot     dot pops in when it reaches the screen
 *
 *  Returns a cleanup function. Call it when the component unmounts.
 *  Callers should skip it when the visitor prefers reduced motion.
 * ------------------------------------------------------------------ */

const GLARE_BG =
  "radial-gradient(340px circle at var(--gx, 50%) var(--gy, 50%), rgba(125,211,252,calc(var(--ga, 0) * 0.12)), transparent 65%)";

function attachTilt(el) {
  const max = parseFloat(el.dataset.tilt) || 5;
  const prevTransition = el.style.transition;
  const prevBackgroundImage = el.style.backgroundImage;

  // Stop CSS transitions fighting GSAP over `transform`
  el.style.transition =
    "border-color 300ms ease, box-shadow 300ms ease, background-color 300ms ease";
  el.style.backgroundImage = GLARE_BG;
  el.style.setProperty("--ga", "0");

  let xTo = null;
  let yTo = null;

  // Created on first hover so we never clash with entrance animations
  const init = () => {
    if (xTo) return;
    gsap.set(el, { transformPerspective: 900 });
    xTo = gsap.quickTo(el, "rotateY", { duration: 0.4, ease: "power2.out" });
    yTo = gsap.quickTo(el, "rotateX", { duration: 0.4, ease: "power2.out" });
  };

  const onEnter = () => {
    init();
    gsap.to(el, { "--ga": 1, duration: 0.3, overwrite: "auto" });
  };

  const onMove = (e) => {
    init();
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    xTo(px * max * 2);
    yTo(-py * max * 2);
    el.style.setProperty("--gx", `${e.clientX - r.left}px`);
    el.style.setProperty("--gy", `${e.clientY - r.top}px`);
  };

  const onLeave = () => {
    if (xTo) {
      xTo(0);
      yTo(0);
    }
    gsap.to(el, { "--ga": 0, duration: 0.4, overwrite: "auto" });
  };

  el.addEventListener("mouseenter", onEnter);
  el.addEventListener("mousemove", onMove);
  el.addEventListener("mouseleave", onLeave);

  return () => {
    el.removeEventListener("mouseenter", onEnter);
    el.removeEventListener("mousemove", onMove);
    el.removeEventListener("mouseleave", onLeave);
    gsap.killTweensOf(el);
    el.style.transition = prevTransition;
    el.style.backgroundImage = prevBackgroundImage;
    el.style.removeProperty("--ga");
    el.style.removeProperty("--gx");
    el.style.removeProperty("--gy");
  };
}

function attachMagnetic(el) {
  const strength = parseFloat(el.dataset.magnet) || 0.3;
  const prevTransition = el.style.transition;

  el.style.transition =
    "background-color 200ms ease, border-color 200ms ease, color 200ms ease, box-shadow 200ms ease, opacity 200ms ease";

  let xTo = null;
  let yTo = null;

  const init = () => {
    if (xTo) return;
    xTo = gsap.quickTo(el, "x", { duration: 0.4, ease: "power3.out" });
    yTo = gsap.quickTo(el, "y", { duration: 0.4, ease: "power3.out" });
  };

  const onMove = (e) => {
    init();
    const r = el.getBoundingClientRect();
    xTo((e.clientX - (r.left + r.width / 2)) * strength);
    yTo((e.clientY - (r.top + r.height / 2)) * strength);
  };

  const onLeave = () => {
    if (xTo) {
      xTo(0);
      yTo(0);
    }
  };

  el.addEventListener("mousemove", onMove);
  el.addEventListener("mouseleave", onLeave);

  return () => {
    el.removeEventListener("mousemove", onMove);
    el.removeEventListener("mouseleave", onLeave);
    gsap.killTweensOf(el);
    el.style.transition = prevTransition;
  };
}

export function enhanceSection(root) {
  if (!root || typeof window === "undefined") return () => {};

  const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  const cleanups = [];

  const ctx = gsap.context(() => {
    /* Section header: eyebrow, title wipe, supporting text */
    const header = root.querySelector(".gsap-section-header");
    if (header) {
      const eyebrow = header.firstElementChild;
      const dot = eyebrow ? eyebrow.querySelector("span") : null;
      const title = header.querySelector("h2");
      const rest = header.querySelectorAll("p, a");

      const tl = gsap.timeline({
        defaults: { ease: "power3.out" },
        scrollTrigger: { trigger: header, start: "top 88%", once: true },
      });

      if (eyebrow) tl.from(eyebrow, { x: -18, opacity: 0, duration: 0.5 });
      if (dot) tl.from(dot, { scale: 0, duration: 0.45, ease: "back.out(3)" }, "<0.05");
      if (title) {
        tl.fromTo(
          title,
          { clipPath: "inset(0% 0% 100% 0%)", y: 22 },
          {
            clipPath: "inset(-10% -2% -20% -2%)",
            y: 0,
            duration: 0.8,
            clearProps: "clipPath",
          },
          "-=0.3"
        );
      }
      if (rest.length) {
        tl.from(rest, { y: 14, opacity: 0, stagger: 0.08, duration: 0.55 }, "-=0.45");
      }
    }

    /* Simple fade-up blocks */
    root.querySelectorAll(".gsap-reveal").forEach((el) => {
      gsap.from(el, {
        y: 24,
        opacity: 0,
        duration: 0.7,
        ease: "power2.out",
        clearProps: "transform,opacity",
        scrollTrigger: { trigger: el, start: "top 92%", once: true },
      });
    });

    /* Tags and badges pop in one by one */
    root.querySelectorAll(".gsap-chip-group").forEach((group) => {
      if (!group.children.length) return;
      gsap.from(group.children, {
        opacity: 0,
        scale: 0.7,
        y: 8,
        stagger: 0.035,
        duration: 0.45,
        ease: "back.out(1.7)",
        clearProps: "transform,opacity",
        scrollTrigger: { trigger: group, start: "top 92%", once: true },
      });
    });

    /* Lists slide in one by one */
    root.querySelectorAll(".gsap-list-group").forEach((group) => {
      if (!group.children.length) return;
      gsap.from(group.children, {
        opacity: 0,
        x: -14,
        stagger: 0.08,
        duration: 0.55,
        ease: "power2.out",
        clearProps: "transform,opacity",
        scrollTrigger: { trigger: group, start: "top 92%", once: true },
      });
    });

    /* Timeline: the line draws as you scroll, dots pop when reached */
    root.querySelectorAll(".gsap-timeline").forEach((timeline) => {
      const line = timeline.querySelector(".gsap-timeline-line");
      if (line) {
        gsap.fromTo(
          line,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: "none",
            scrollTrigger: {
              trigger: timeline,
              start: "top 70%",
              end: "bottom 70%",
              scrub: 0.6,
            },
          }
        );
      }
      timeline.querySelectorAll(".gsap-timeline-dot").forEach((dot) => {
        gsap.from(dot, {
          scale: 0,
          duration: 0.5,
          ease: "back.out(2.4)",
          scrollTrigger: { trigger: dot, start: "top 80%", once: true },
        });
      });
    });
  }, root);

  /* Pointer effects only make sense with a mouse or trackpad */
  if (finePointer) {
    root.querySelectorAll(".gsap-tilt").forEach((el) => cleanups.push(attachTilt(el)));
    root.querySelectorAll(".gsap-magnetic").forEach((el) => cleanups.push(attachMagnetic(el)));
  }

  return () => {
    cleanups.forEach((fn) => fn());
    ctx.revert();
  };
}
