import { bindTilt } from "./interact";
import { EASE, gsap, MOBILE, MOTION, DESKTOP, FINE, pinVars, SCRUB, settle } from "./gsap";
import { afterIntro } from "./introState";
import { playHeading, scrollHeading, scrubWords } from "./text";
import { fromReveal } from "./reveal";

function heroEntrance(root) {
  const title = root.querySelector("[data-hero-title]");
  const visual = root.querySelector("[data-hero-visual]");
  const kicker = root.querySelector("[data-hero-kicker]");
  const copy = root.querySelector("[data-hero-copy]");
  const ctas = root.querySelectorAll("[data-hero-cta] .btn");
  const visualCopy = root.querySelector("[data-hero-visual-copy]");
  const caption = root.querySelector("[data-hero-caption]");
  const orbit = root.querySelector("[data-hero-orbit]");
  const hint = root.querySelector("[data-hero-scroll]");
  const split = playHeading(title, { hold: true });
  let timeline;

  if (visual) gsap.set(visual, { opacity: 0, y: 28 });
  if (orbit) gsap.set(orbit, { opacity: 0, scale: 0.94, transformOrigin: "50% 50%" });
  if (kicker) gsap.set(kicker, { opacity: 0, y: 10 });
  if (copy) gsap.set(copy, { opacity: 0, y: 18 });
  if (ctas.length) gsap.set(ctas, { opacity: 0, y: 16 });
  if (visualCopy) gsap.set(visualCopy.children, { opacity: 0, y: 18 });
  if (caption) gsap.set(caption, { opacity: 0, y: 12 });
  if (hint) gsap.set(hint, { opacity: 0, y: 8 });

  const cancel = afterIntro(() => {
    split?.play();
    timeline = gsap.timeline({ defaults: { ease: EASE.enter, overwrite: "auto" } });
    if (visual) timeline.to(visual, { opacity: 1, y: 0, duration: 1.05, ease: EASE.glide }, 0);
    if (orbit) timeline.to(orbit, { opacity: 1, scale: 1, duration: 1.15, ease: EASE.glide }, 0.08);
    if (kicker) timeline.to(kicker, { opacity: 1, y: 0, duration: 0.6, ease: EASE.soft }, 0.04);
    if (copy) timeline.to(copy, { opacity: 1, y: 0, duration: 0.75 }, 0.22);
    if (visualCopy) timeline.to(visualCopy.children, { opacity: 1, y: 0, stagger: 0.08, duration: 0.7 }, 0.28);
    if (ctas.length) timeline.to(ctas, { opacity: 1, y: 0, stagger: 0.07, duration: 0.6, ease: EASE.soft }, 0.4);
    if (caption) timeline.to(caption, { opacity: 1, y: 0, duration: 0.5, ease: EASE.soft }, 0.5);
    if (hint) timeline.to(hint, { opacity: 1, y: 0, duration: 0.45, ease: EASE.soft }, 0.58);
    timeline.eventCallback("onComplete", () => {
      settle(visual);
      settle(kicker);
      settle(copy, "transform,opacity");
      settle(ctas);
      if (visualCopy) settle(visualCopy.children);
      settle(caption);
      settle(hint);
    });
  });

  return () => {
    cancel();
    timeline?.kill();
    split?.revert();
  };
}

function heroDepth(root, orbitAmount, copyAmount, titleAmount) {
  const hero = root.querySelector("[data-hero]");
  const orbit = root.querySelector("[data-hero-orbit]");
  const visualCopy = root.querySelector("[data-hero-visual-copy]");
  const title = root.querySelector("[data-hero-title]");
  if (!hero) return;

  const timeline = gsap.timeline({
    defaults: { ease: EASE.none },
    scrollTrigger: { trigger: hero, start: "top top", end: "bottom top", scrub: SCRUB.parallax },
  });
  if (orbit && orbitAmount) timeline.to(orbit, { yPercent: orbitAmount, duration: 1 }, 0);
  if (visualCopy && copyAmount) timeline.to(visualCopy, { yPercent: copyAmount, duration: 1 }, 0);
  if (title && titleAmount) timeline.to(title, { yPercent: titleAmount, duration: 1 }, 0);
}

function heroPointer(root) {
  const visual = root.querySelector("[data-hero-visual]");
  const glow = root.querySelector("[data-hero-glow]");
  if (!visual || !glow) return undefined;

  gsap.set(glow, { xPercent: -50, yPercent: -50, opacity: 0 });
  const xTo = gsap.quickTo(glow, "x", { duration: 0.6, ease: EASE.soft });
  const yTo = gsap.quickTo(glow, "y", { duration: 0.6, ease: EASE.soft });
  let shown = false;
  let rect = visual.getBoundingClientRect();

  const onMove = (event) => {
    rect = visual.getBoundingClientRect();
    xTo(event.clientX - rect.left);
    yTo(event.clientY - rect.top);
    if (!shown) {
      shown = true;
      gsap.to(glow, { opacity: 1, duration: 0.35, ease: EASE.soft, overwrite: "auto" });
    }
  };
  const onLeave = () => {
    shown = false;
    gsap.to(glow, { opacity: 0, duration: 0.4, ease: EASE.soft, overwrite: "auto" });
  };
  visual.addEventListener("pointermove", onMove);
  visual.addEventListener("pointerleave", onLeave);
  return () => {
    visual.removeEventListener("pointermove", onMove);
    visual.removeEventListener("pointerleave", onLeave);
  };
}

function servicesMotion(root) {
  const section = root.querySelector("[data-services]");
  const head = root.querySelector("[data-services-head]");
  const bar = root.querySelector("[data-services-bar]");
  const rows = root.querySelectorAll("[data-service-row]");
  const heading = scrollHeading(root.querySelector("[data-services-title]"), head || section);

  rows.forEach((row, index) => {
    fromReveal(row, {
      variant: index % 2 ? "right" : "left",
      trigger: row,
      delay: 0,
    });
  });

  if (bar && section) {
    gsap.fromTo(bar, { scaleY: 0 }, {
      scaleY: 1,
      ease: EASE.none,
      transformOrigin: "top center",
      scrollTrigger: { trigger: section, start: "top 72%", end: "bottom 60%", scrub: SCRUB.parallax },
    });
  }

  return () => heading?.revert();
}

function studioPin(root) {
  const pin = root.querySelector("[data-studio-pin]");
  const stage = root.querySelector("[data-studio-stage]");
  const chapters = gsap.utils.toArray(root.querySelectorAll("[data-chapter]"));
  const frame = root.querySelector("[data-studio-frame]");
  const num = root.querySelector("[data-studio-num]");
  const ticks = gsap.utils.toArray(root.querySelectorAll("[data-studio-tick]"));
  if (!pin || !stage || chapters.length < 2) return undefined;

  gsap.set(stage, { display: "grid" });
  gsap.set(chapters, { gridArea: "1 / 1" });
  gsap.set(chapters.slice(1), { opacity: 0 });

  let last = -1;
  const mark = (progress) => {
    const index = Math.min(chapters.length - 1, Math.round(progress * (chapters.length - 1)));
    if (index === last) return;
    last = index;
    if (num) num.textContent = String(index + 1).padStart(2, "0");
    ticks.forEach((tick, tickIndex) => {
      gsap.to(tick, {
        scaleX: tickIndex <= index ? 1 : 0.35,
        backgroundColor: tickIndex <= index ? "#007c91" : "#97ae8e",
        transformOrigin: "left center",
        duration: 0.35,
        ease: EASE.soft,
        overwrite: "auto",
      });
    });
  };
  mark(0);

  const tl = gsap.timeline({
    defaults: { ease: EASE.none },
    scrollTrigger: pinVars(pin, {
      start: "top 5.25rem",
      end: "+=150%",
      onUpdate: (self) => mark(self.progress),
    }),
  });

  const span = chapters.length - 1;
  if (frame) {
    const drawing = frame.querySelector("svg");
    if (drawing) {
      tl.fromTo(drawing, { rotate: -6, scale: 1.04 }, { rotate: 4, scale: 1, transformOrigin: "50% 50%", duration: span }, 0);
    }
  }

  chapters.forEach((chapter, index) => {
    if (!index) return;
    tl.to(chapters[index - 1], { opacity: 0, duration: 1 }, index - 1);
    tl.fromTo(chapter, { opacity: 0 }, { opacity: 1, duration: 1 }, index - 1);
  });

  return () => {
    gsap.set([stage, chapters, pin, frame], { clearProps: "all" });
    ticks.forEach((tick) => gsap.set(tick, { clearProps: "transform,backgroundColor" }));
  };
}

function studioMotion(root) {
  const section = root.querySelector("[data-studio]");
  const heading = scrollHeading(root.querySelector("[data-studio-title]"), section, "left");
  fromReveal(root.querySelector("[data-studio-link]"), { variant: "up", trigger: section });
  return () => heading?.revert();
}

function workMotion(root, mm) {
  const section = root.querySelector("[data-work]");
  const track = root.querySelector("[data-work-track]");
  const progress = root.querySelector("[data-work-progress]");
  if (!section || !track) return;

  mm.add(MOTION, () => {
    const heading = scrollHeading(root.querySelector("[data-work-title]"), section);
    fromReveal(root.querySelector("[data-work-link]"), { variant: "left", trigger: section });
    return () => heading?.revert();
  });

  mm.add(DESKTOP, () => {
    track.classList.add("is-row");
    const distance = () => Math.max(0, track.scrollWidth - window.innerWidth + 72);
    if (distance() < 80) return () => track.classList.remove("is-row");

    const cards = gsap.utils.toArray(track.children);
    cards.forEach((card) => card.classList.add("is-ready"));
    const setProgress = progress ? gsap.quickSetter(progress, "scaleX") : null;
    if (progress) gsap.set(progress, { transformOrigin: "left center", scaleX: 0 });

    gsap.to(track, {
      x: () => -distance(),
      ease: EASE.none,
      scrollTrigger: pinVars(section, {
        start: "top 5rem",
        end: () => `+=${Math.max(distance(), window.innerHeight * 0.85)}`,
        onUpdate: (self) => setProgress?.(self.progress),
      }),
    });

    return () => {
      track.classList.remove("is-row");
      gsap.set(track, { clearProps: "transform" });
      if (progress) gsap.set(progress, { clearProps: "transform" });
    };
  });

  mm.add(MOBILE, () => {
    fromReveal(track.children, { variant: "up", trigger: section, stagger: 0.06 });
  });
}

function industriesMotion(root) {
  const section = root.querySelector("[data-industries]");
  const split = scrubWords(root.querySelector("[data-industries-copy]"), section);
  const marquee = root.querySelector("[data-industry-marquee]");
  let tween;
  let observer;
  if (marquee) {
    tween = gsap.to(marquee, { xPercent: -50, duration: 28, ease: EASE.none, repeat: -1, force3D: true, paused: true });
    observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) tween.play();
      else tween.pause();
    });
    observer.observe(section || marquee);
  }
  fromReveal(root.querySelectorAll("[data-industry]"), {
    variant: "up",
    trigger: root.querySelector("[data-industry-grid]") || section,
    stagger: 0.06,
  });
  return () => {
    split?.revert();
    observer?.disconnect();
    tween?.kill();
  };
}

function teamMotion(root) {
  const section = root.querySelector("[data-home-team]");
  const split = scrollHeading(root.querySelector("[data-home-team-title]"), section, "right");
  fromReveal(root.querySelectorAll("[data-home-member]"), {
    variant: "up",
    trigger: section,
    stagger: 0.08,
  });
  return () => split?.revert();
}

export function animateHome(root, mm) {
  mm.add(MOTION, () => {
    const cleanups = [heroEntrance(root), servicesMotion(root), studioMotion(root), industriesMotion(root), teamMotion(root)];
    const float = root.querySelector("[data-hero-float]");
    let floatIn;
    let floatLoop;
    const cancel = afterIntro(() => {
      if (!float) return;
      floatIn = gsap.fromTo(float, { scale: 0.6, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.6, ease: EASE.soft });
      floatLoop = gsap.to(float, { y: -10, duration: 4.2, ease: EASE.drift, yoyo: true, repeat: -1, delay: 0.45 });
    });
    return () => {
      cancel();
      floatIn?.kill();
      floatLoop?.kill();
      cleanups.forEach((fn) => fn && fn());
    };
  });

  mm.add(DESKTOP, () => {
    heroDepth(root, 10, -7, -6);
    return studioPin(root);
  });

  mm.add(MOBILE, () => {
    heroDepth(root, 4, -3, 0);
    fromReveal(root.querySelectorAll("[data-chapter]"), {
      variant: "up",
      trigger: root.querySelector("[data-studio-stage]"),
      stagger: 0.06,
    });
  });

  mm.add(FINE, () => {
    const stopGlow = heroPointer(root);
    const stopTilt = bindTilt(root.querySelectorAll("[data-industry]"), { max: 4 });
    return () => {
      stopGlow?.();
      stopTilt?.();
    };
  });

  workMotion(root, mm);
}
