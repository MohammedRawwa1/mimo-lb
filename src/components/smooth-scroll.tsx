"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";

export function SmoothScroll() {
  const pathname = usePathname();

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const lenis = new Lenis({
      duration: 1.1,
      smoothWheel: true,
      syncTouch: false,
    });

    let frame = 0;

    const raf = (time: number) => {
      lenis.raf(time);
      frame = requestAnimationFrame(raf);
    };

    frame = requestAnimationFrame(raf);

    const scrollToHash = (hash: string, immediate = false) => {
      if (!hash) return;
      const element = document.querySelector<HTMLElement>(hash);
      if (!element) return;

      lenis.scrollTo(element, {
        offset: -88,
        immediate,
        onComplete: () => {
          element.setAttribute("tabindex", "-1");
          element.focus({ preventScroll: true });
          element.addEventListener("blur", () => element.removeAttribute("tabindex"), {
            once: true,
          });
        },
      });
    };

    const handleAnchor = (event: MouseEvent) => {
      const target = (event.target as HTMLElement).closest<HTMLAnchorElement>(
        'a[href^="/#"], a[href^="#"]',
      );
      if (!target) return;

      const url = new URL(target.href, window.location.origin);
      if (url.pathname !== "/" || !url.hash) return;

      if (!document.querySelector(url.hash)) return;

      event.preventDefault();
      scrollToHash(url.hash);
      window.history.pushState({}, "", `${url.pathname}${url.hash}`);
    };

    const handleHistoryNavigation = () => scrollToHash(window.location.hash);

    document.addEventListener("click", handleAnchor);
    window.addEventListener("popstate", handleHistoryNavigation);
    window.addEventListener("hashchange", handleHistoryNavigation);
    requestAnimationFrame(() => scrollToHash(window.location.hash, true));

    return () => {
      cancelAnimationFrame(frame);
      document.removeEventListener("click", handleAnchor);
      window.removeEventListener("popstate", handleHistoryNavigation);
      window.removeEventListener("hashchange", handleHistoryNavigation);
      lenis.destroy();
    };
  }, [pathname]);

  return null;
}
