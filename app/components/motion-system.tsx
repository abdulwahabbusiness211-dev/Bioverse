"use client";
import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export default function MotionSystem() {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const cleanups: Array<() => void> = [];
    const ctx = gsap.context(() => {
      gsap.fromTo("main > *, .learning-shell > *, .lesson-shell > *, .tutor-shell > *, .progress-shell > *",
        { autoAlpha: 0, y: 18 },
        { autoAlpha: 1, y: 0, duration: 0.65, stagger: 0.055, ease: "power3.out", clearProps: "all" }
      );
      gsap.utils.toArray<HTMLElement>("main h1, main h2, main h3, .chapter-card, .experience-card, .lesson-card, .topic-row, .visual-card, .lab-panel, .practice-card, .revision-card, .progress-card, .tutor-panel, [data-reveal]").forEach((el) => {
        if (el.closest(".hero-copy")) return;
        gsap.fromTo(el, { y: 26, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.68, ease: "power2.out", scrollTrigger: { trigger: el, start: "top 91%", once: true } });
      });

      const progress = document.querySelector<HTMLElement>(".reading-progress");
      const updateProgress = () => {
        if (!progress) return;
        const max = document.documentElement.scrollHeight - window.innerHeight;
        progress.style.transform = `scaleX(${max > 0 ? window.scrollY / max : 0})`;
      };
      updateProgress();
      window.addEventListener("scroll", updateProgress, { passive: true });
      cleanups.push(() => window.removeEventListener("scroll", updateProgress));

      const spotlight = document.querySelector<HTMLElement>(".motion-spotlight");
      const moveSpotlight = (event: PointerEvent) => {
        if (!spotlight || event.pointerType === "touch") return;
        spotlight.style.setProperty("--spot-x", `${event.clientX}px`);
        spotlight.style.setProperty("--spot-y", `${event.clientY}px`);
        spotlight.classList.add("is-visible");
      };
      const hideSpotlight = () => spotlight?.classList.remove("is-visible");
      window.addEventListener("pointermove", moveSpotlight, { passive: true });
      window.addEventListener("blur", hideSpotlight);
      cleanups.push(() => { window.removeEventListener("pointermove", moveSpotlight); window.removeEventListener("blur", hideSpotlight); });

      if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
        gsap.utils.toArray<HTMLElement>(".chapter-card, .experience-card, .visual-card, .practice-card, .revision-card, .progress-card").forEach((card) => {
          const move = (event: PointerEvent) => {
            const rect = card.getBoundingClientRect();
            const x = (event.clientX - rect.left) / rect.width - 0.5;
            const y = (event.clientY - rect.top) / rect.height - 0.5;
            gsap.to(card, { rotateY: x * 4, rotateX: -y * 4, transformPerspective: 900, duration: 0.3, ease: "power2.out" });
          };
          const reset = () => gsap.to(card, { rotateX: 0, rotateY: 0, duration: 0.5, ease: "power3.out" });
          card.addEventListener("pointermove", move);
          card.addEventListener("pointerleave", reset);
          cleanups.push(() => { card.removeEventListener("pointermove", move); card.removeEventListener("pointerleave", reset); });
        });
      }

      gsap.utils.toArray<HTMLElement>("button, .button, [role='tab'], .filter-button, .card-bottom a, .coming-soon").forEach((control) => {
        const down = () => gsap.to(control, { scale: 0.965, duration: 0.12, ease: "power2.out" });
        const up = () => gsap.to(control, { scale: 1, duration: 0.42, ease: "elastic.out(1,0.5)" });
        control.addEventListener("pointerdown", down);
        control.addEventListener("pointerup", up);
        control.addEventListener("pointercancel", up);
        cleanups.push(() => { control.removeEventListener("pointerdown", down); control.removeEventListener("pointerup", up); control.removeEventListener("pointercancel", up); });
      });

      if (document.querySelector(".hero-art")) gsap.to(".hero-art", { yPercent: 9, ease: "none", scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: 0.7 } });
    });
    return () => { cleanups.forEach((cleanup) => cleanup()); ctx.revert(); ScrollTrigger.getAll().forEach((trigger) => trigger.kill()); };
  }, []);

  return <><div className="reading-progress" aria-hidden="true" /><div className="motion-spotlight" aria-hidden="true" /></>;
}