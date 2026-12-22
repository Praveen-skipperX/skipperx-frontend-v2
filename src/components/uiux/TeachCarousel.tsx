import { useLayoutEffect, useRef } from "react";
import { cubicBezier } from "motion/react";
import { UIUX_TEACH } from "../../data/uiuxProgram";
import thinking from "./faces/thinking.svg?raw";
import research from "./faces/research.svg?raw";
import systems from "./faces/systems.svg?raw";
import craft from "./faces/craft.svg?raw";
import delivery from "./faces/delivery.svg?raw";
import styles from "./TeachCarousel.module.css";

const faces = { thinking, research, systems, craft, delivery };

// Each row is a front-card variant from the supplied prototype.
// Each column holds the top left corner and width of a particular card.
const layouts = [
  [[218,79,240],[485,60,199],[423,56,131],[149,50,131],[27,61,199]],
  [[13,72,199],[238,65,240],[476,66,199],[431,50,131],[146,52,131]],
  [[137,59,131],[29,60,199],[226,73,240],[488,58,199],[428,52,131]],
  [[419,59,131],[147,51,131],[19,66,199],[241,62,240],[483,61,199]],
  [[469,72,199],[430,51,131],[141,56,131],[32,58,199],[235,67,240]],
];
const tilt = [4.2, -2.6, 1.4, -3.8, -1.7];
const period = [4.7, 5.9, 6.7, 5.3, 7.1];
const automatic = cubicBezier(.45, 0, .15, 1);
const manual = cubicBezier(.16, 1, .3, 1);
const count = layouts.length;
const wrap = (index: number) => ((index % count) + count) % count;
const clamp = (v: number) => Math.max(-1, Math.min(1, v));
const dragStep = 210;

function spring() {
  return { value: 0, velocity: 0, target: 0 };
}

function advance(axis: ReturnType<typeof spring>, dt: number) {
  axis.velocity += (axis.target - axis.value) * .16 * dt;
  axis.velocity *= .72 ** dt;
  axis.value += axis.velocity * dt;
  return axis.value;
}

function setup(stage: HTMLDivElement) {
  const fit = stage.parentElement!;
  const cards = Array.from(stage.querySelectorAll<HTMLElement>("article"), (el) => ({
    el,
    skin: el.querySelector<HTMLElement>(`.${styles.skin}`)!,
    dim: el.querySelector<HTMLElement>(`.${styles.dim}`)!,
    sheen: el.querySelector<HTMLElement>(`.${styles.sheen}`)!,
    x: spring(), y: spring(), depth: spring(), moving: false,
  }));
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
  let pos = 0;
  let scale = 1;
  let visible = false;
  let lastActive = performance.now();
  let previous = 0;
  let frameId = 0;
  let turn: { from: number; to: number; start: number; duration: number; ease: typeof manual } | null = null;
  let drag: { id: number; startX: number; startPos: number; moved: number; samples: PointerEvent[] } | null = null;

  function render() {
    const base = Math.floor(pos);
    const t = pos - base;
    const mix = (a: number, b: number) => a + (b - a) * t;
    cards.forEach(({ el, dim }, i) => {
      const a = layouts[wrap(base)][i];
      const b = layouts[wrap(base + 1)][i];
      const s = mix(a[2], b[2]) / 240;
      const x = mix(a[0], b[0]) + (s - 1) * 120;
      const y = mix(a[1], b[1]) + (s - 1) * 165;
      el.style.transform = `translate(${x}px, ${y}px) rotate(${tilt[i]}deg) scale(${s})`;
      el.style.zIndex = String(Math.round(s * 100));
      dim.style.opacity = String((1 - s) * .8);
      el.setAttribute("aria-hidden", String(i !== wrap(Math.round(pos))));
    });
  }

  function press(event?: PointerEvent) {
    const hit = (event?.target as Element | undefined)?.closest("article");
    for (const card of cards) {
      if (event && hit === card.el) {
        const box = card.skin.getBoundingClientRect();
        card.x.target = clamp(2 * (event.clientX - box.left) / box.width - 1);
        card.y.target = clamp(2 * (event.clientY - box.top) / box.height - 1);
        card.depth.target = 1;
        card.moving = true;
      } else {
        card.x.target = card.y.target = card.depth.target = 0;
      }
    }
  }

  function updatePress(dt: number) {
    for (const card of cards) {
      if (!card.moving) continue;
      const x = advance(card.x, dt);
      const y = advance(card.y, dt);
      const d = advance(card.depth, dt);
      if (reduce.matches || (!card.depth.target && d < .002 && Math.abs(card.depth.velocity) < .002)) {
        card.moving = false;
        card.x = spring();
        card.y = spring();
        card.depth = spring();
        card.skin.style.transform = "";
        card.sheen.style.backgroundImage = "";
        continue;
      }
      card.skin.style.transform = `translateZ(${-5*d}px) rotateX(${-6.5*y}deg) rotateY(${6.5*x}deg)`;
      const px = (x + 1) * 50;
      const py = (y + 1) * 50;
      card.sheen.style.backgroundImage =
        `radial-gradient(44% 36% at ${px}% ${py}%, rgb(0 0 0 / ${.25*d}), transparent),` +
        `radial-gradient(54% 44% at ${100-px}% ${100-py}%, rgb(255 255 255 / ${.08*d}), transparent)`;
    }
  }

  function animateTo(to: number, auto = false) {
    lastActive = performance.now();
    if (reduce.matches) {
      turn = null;
      pos = to;
      render();
      return;
    }
    turn = { from: pos, to, start: lastActive, duration: auto ? 1200 : 300, ease: auto ? automatic : manual };
  }

  function frame(now: number) {
    updatePress(previous ? Math.max(0, Math.min(2.5, (now - previous) / 16.67)) : 1);
    previous = now;
    if (turn) {
      const t = Math.max(0, Math.min(1, (now - turn.start) / turn.duration));
      pos = turn.from + (turn.to - turn.from) * turn.ease(t);
      if (t === 1) {
        pos = turn.to;
        turn = null;
        lastActive = now;
      }
      render();
    } else if (drag || stage.matches(":focus-visible")) {
      lastActive = now;
    } else if (now - lastActive >= 1700) {
      animateTo(Math.round(pos) + 1, true);
    }
    frameId = requestAnimationFrame(frame);
  }

  function syncPlayback() {
    cancelAnimationFrame(frameId);
    lastActive = performance.now();
    if (reduce.matches) {
      updatePress(0);
      animateTo(Math.round(pos));
    } else if (visible && !document.hidden) {
      frameId = requestAnimationFrame(frame);
    }
  }

  function release(event: PointerEvent) {
    if (!drag || event.pointerId !== drag.id) return;
    const { startPos, moved, samples } = drag;
    drag = null;
    const base = Math.round(startPos);
    if (event.type === "pointerup" && moved <= 3) {
      const card = document.elementFromPoint(event.clientX, event.clientY)?.closest("article");
      pos = startPos;
      const distance = card && stage.contains(card) ? Number(card.dataset.card) - pos : 0;
      animateTo(base + Math.round(wrap(distance + count / 2) - count / 2));
      return;
    }
    const first = samples[0];
    const last = samples[samples.length - 1];
    const elapsed = last.timeStamp - first.timeStamp;
    const speed = elapsed ? (last.clientX - first.clientX) / scale / elapsed : 0;
    const destination = Math.round(pos - speed * 180 / dragStep);
    animateTo(base + clamp(destination - base));
  }

  const controller = new AbortController();
  const options = { signal: controller.signal };
  stage.addEventListener("pointerdown", (event) => {
    if (!event.isPrimary || event.button !== 0) return;
    turn = null;
    drag = { id: event.pointerId, startX: event.clientX, startPos: pos, moved: 0, samples: [event] };
    press();
    stage.setPointerCapture(event.pointerId);
  }, options);
  stage.addEventListener("pointermove", (event) => {
    if (!drag && event.pointerType === "mouse" && !reduce.matches) press(event);
    if (!drag || event.pointerId !== drag.id) return;
    const dx = event.clientX - drag.startX;
    drag.moved = Math.max(drag.moved, Math.abs(dx));
    pos = drag.startPos - dx / scale / dragStep;
    drag.samples.push(event);
    if (drag.samples.length > 6) drag.samples.shift();
    render();
  }, options);
  stage.addEventListener("pointerup", release, options);
  stage.addEventListener("pointercancel", release, options);
  stage.addEventListener("lostpointercapture", release, options);
  stage.addEventListener("pointerleave", () => {
    press();
    lastActive = performance.now();
  }, options);
  stage.addEventListener("keydown", (event) => {
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
    event.preventDefault();
    animateTo(Math.round(pos) + (event.key === "ArrowRight" ? 1 : -1));
  }, options);
  window.addEventListener("blur", () => {
    press();
    if (!drag) return;
    drag = null;
    animateTo(Math.round(pos));
  }, options);
  document.addEventListener("visibilitychange", syncPlayback, options);
  reduce.addEventListener("change", syncPlayback, options);

  function fitStage() {
    scale = Math.min(1, (fit.clientWidth || 700) / 700);
    stage.style.transform = `scale(${scale})`;
  }

  const resize = new ResizeObserver(fitStage);
  const observer = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    syncPlayback();
  }, { threshold: .1 });
  resize.observe(fit);
  observer.observe(fit);
  fitStage();
  render();
  return () => {
    controller.abort();
    cancelAnimationFrame(frameId);
    resize.disconnect();
    observer.disconnect();
  };
}

export function TeachCarousel() {
  const stage = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => setup(stage.current!), []);
  return (
    <div className={styles.fit}>
      <div ref={stage} className={styles.stage} tabIndex={0} role="group" aria-roledescription="carousel"
        aria-label="What this program teaches. Use the left and right arrow keys, or drag, to turn the cards.">
        {UIUX_TEACH.map((item, i) => (
          <article key={item.art} data-card={i} className={styles.card}>
            <div className={styles.float} style={{ animationDuration: `${period[i]}s` }}>
              <div className={styles.skin}>
                {/* Static local exports need the page fonts for their SVG text. */}
                <div
                  role="img"
                  aria-label={`${item.title}. ${item.line}`}
                  dangerouslySetInnerHTML={{ __html: faces[item.art] }}
                />
                <div className={styles.dim} />
                <div className={styles.sheen} />
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
