"use client";
import { useEffect, useState } from "react";

const roles = ["Software Engineer", ".NET Developer", "ERP Systems Engineer", "MLOps & AI Enthusiast", "Team Lead & Mentor"];

export default function Typed() {
  const [text, setText] = useState(roles[0]);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let r = 0, c = roles[0].length, del = true, t: ReturnType<typeof setTimeout>;
    const tick = () => {
      const w = roles[r];
      setText(w.slice(0, c));
      if (!del && c < w.length) c++;
      else if (del && c > 0) c--;
      else if (!del) { del = true; t = setTimeout(tick, 1400); return; }
      else { del = false; r = (r + 1) % roles.length; }
      t = setTimeout(tick, del ? 45 : 85);
    };
    t = setTimeout(tick, 1400);
    return () => clearTimeout(t);
  }, []);
  return <><span id="typed">{text}</span><span className="caret">|</span></>;
}
