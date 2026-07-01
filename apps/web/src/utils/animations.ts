import { gsap } from "gsap";

/**
 * GSAP Animation Utilities for XAIP Holographic Reveal Sequence
 */

export interface RevealSequenceConfig {
  container: HTMLElement | string;
  duration?: number;
  stagger?: number;
  ease?: string;
}

/**
 * Creates a holographic reveal sequence that staggers elements in
 */
export function createHolographicReveal(config: RevealSequenceConfig) {
  const { container, duration = 1.2, stagger = 0.15, ease = "power3.out" } = config;
  const el = typeof container === "string" ? document.querySelector(container) : container;
  if (!el) return null;

  const children = el.children;
  if (!children.length) return null;

  gsap.set(children, { opacity: 0, y: 30, scale: 0.9 });

  return gsap.to(children, {
    opacity: 1,
    y: 0,
    scale: 1,
    duration,
    stagger,
    ease,
  });
}

/**
 * Creates a pulse glow effect on an element
 */
export function createPulseGlow(element: HTMLElement | string, color: string = "#00f0ff") {
  const el = typeof element === "string" ? document.querySelector(element) as HTMLElement : element;
  if (!el) return null;

  return gsap.to(el, {
    boxShadow: `0 0 30px ${color}80, 0 0 60px ${color}40`,
    duration: 1.5,
    repeat: -1,
    yoyo: true,
    ease: "sine.inOut",
  });
}

/**
 * Creates a typewriter text effect
 */
export function createTypewriterEffect(
  element: HTMLElement,
  text: string,
  speed: number = 50
): Promise<void> {
  return new Promise((resolve) => {
    element.textContent = "";
    let i = 0;
    const interval = setInterval(() => {
      element.textContent += text[i];
      i++;
      if (i >= text.length) {
        clearInterval(interval);
        resolve();
      }
    }, speed);
  });
}

/**
 * Creates a floating animation for an element
 */
export function createFloatAnimation(
  element: HTMLElement | string,
  amplitude: number = 10,
  duration: number = 3
) {
  const el = typeof element === "string" ? document.querySelector(element) as HTMLElement : element;
  if (!el) return null;

  return gsap.to(el, {
    y: `+=${amplitude}`,
    duration,
    repeat: -1,
    yoyo: true,
    ease: "sine.inOut",
  });
}

/**
 * Creates a scan line reveal effect
 */
export function createScanReveal(
  element: HTMLElement | string,
  color: string = "#00f0ff"
) {
  const el = typeof element === "string" ? document.querySelector(element) as HTMLElement : element;
  if (!el) return null;

  const scanner = document.createElement("div");
  scanner.style.cssText = `
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 2px;
    background: ${color};
    box-shadow: 0 0 10px ${color}, 0 0 20px ${color};
    pointer-events: none;
    z-index: 10;
  `;
  el.style.position = "relative";
  el.style.overflow = "hidden";
  el.appendChild(scanner);

  return gsap.fromTo(
    scanner,
    { top: "0%" },
    {
      top: "100%",
      duration: 2,
      ease: "power2.inOut",
      onComplete: () => scanner.remove(),
    }
  );
}

/**
 * Creates a glitch text effect
 */
export function createGlitchText(
  element: HTMLElement,
  originalText: string,
  duration: number = 0.5
): Promise<void> {
  const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*";
  let iterations = 0;

  return new Promise((resolve) => {
    const interval = setInterval(() => {
      element.textContent = originalText
        .split("")
        .map((char, index) => {
          if (index < iterations) return originalText[index];
          if (char === " ") return " ";
          return chars[Math.floor(Math.random() * chars.length)];
        })
        .join("");

      iterations += 1 / 3;
      if (iterations >= originalText.length) {
        clearInterval(interval);
        element.textContent = originalText;
        resolve();
      }
    }, duration * 30);
  });
}

/**
 * Creates a circuit board line draw effect using SVG
 */
export function createCircuitDraw(
  svgPath: SVGPathElement,
  color: string = "#00f0ff"
): gsap.core.Timeline {
  const length = svgPath.getTotalLength();
  gsap.set(svgPath, {
    strokeDasharray: length,
    strokeDashoffset: length,
    stroke: color,
  });

  const tl = gsap.timeline();
  tl.to(svgPath, {
    strokeDashoffset: 0,
    duration: 2,
    ease: "power2.inOut",
  });

  return tl;
}

/**
 * Creates a holographic grid fade-in effect
 */
export function createGridFadeIn(
  container: HTMLElement | string,
  rows: number = 10,
  cols: number = 10
) {
  const el = typeof container === "string" ? document.querySelector(container) as HTMLElement : container;
  if (!el) return null;

  el.innerHTML = "";
  const cells: HTMLDivElement[] = [];

  for (let i = 0; i < rows * cols; i++) {
    const cell = document.createElement("div");
    cell.style.cssText = `
      width: 100%;
      height: 100%;
      border: 1px solid rgba(0, 240, 255, 0.1);
      opacity: 0;
    `;
    el.appendChild(cell);
    cells.push(cell);
  }

  el.style.cssText = `
    display: grid;
    grid-template-columns: repeat(${cols}, 1fr);
    grid-template-rows: repeat(${rows}, 1fr);
    gap: 1px;
    width: 100%;
    height: 100%;
  `;

  return gsap.to(cells, {
    opacity: 1,
    duration: 0.5,
    stagger: {
      each: 0.02,
      from: "center",
    },
    ease: "power1.out",
  });
}

/**
 * Master holographic reveal timeline
 * Combines multiple effects for the full AR experience entrance
 */
export function createMasterRevealTimeline(
  container: HTMLElement
): gsap.core.Timeline {
  const tl = gsap.timeline();

  // 1. Initial flash
  tl.fromTo(
    container,
    { opacity: 0, filter: "brightness(3)" },
    { opacity: 1, filter: "brightness(1)", duration: 0.8, ease: "power2.out" }
  );

  // 2. Scale in from center
  tl.fromTo(
    container,
    { scale: 0.5 },
    { scale: 1, duration: 1, ease: "back.out(1.2)" },
    "-=0.4"
  );

  // 3. Add subtle chromatic aberration (simulated with shadow)
  tl.to(container, {
    textShadow: "2px 0 #00f0ff, -2px 0 #ff00a0",
    duration: 0.1,
    yoyo: true,
    repeat: 3,
    ease: "none",
  }, "-=0.5");

  return tl;
}

/**
 * Cleanup helper to kill all GSAP animations on an element
 */
export function cleanupAnimations(element: HTMLElement | string) {
  const el = typeof element === "string" ? document.querySelector(element) as HTMLElement : element;
  if (!el) return;
  gsap.killTweensOf(el);
  gsap.killTweensOf(el.children);
}
