"use client";
import { usePathname } from "next/navigation";
import { useEffect } from "react";

/** Scroll-reveal animations + privacy-friendly page-view tracking (no cookies). */
export default function Effects() {
  const path = usePathname();
  useEffect(() => {
    const io = new IntersectionObserver((es) => es.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add("visible"); io.unobserve(e.target); }
    }), { threshold: 0.1 });
    document.querySelectorAll(".reveal:not(.visible)").forEach((el) => io.observe(el));
    if (!path.startsWith("/admin")) {
      fetch("/api/track", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ path }), keepalive: true }).catch(() => {});
    }
    return () => io.disconnect();
  }, [path]);
  return null;
}
