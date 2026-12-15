"use client";

// Phones (under 760px): a fixed booking bar at the bottom of every page, linking to the cal.com booking page.
// It steps aside while one of the page's own booking buttons (marked data-primary) is on screen,
// so there is never more than one Vermilion button in view.
import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { bookHref } from "@/data/nav";
import s from "./PhoneBar.module.css";

export default function PhoneBar() {
  const [hidden, setHidden] = useState(true);
  const path = usePathname();
  useEffect(() => {
    const targets = Array.from(document.querySelectorAll("[data-primary]"));
    if (!targets.length) return setHidden(false);
    const inView = new Set<Element>();
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) (e.isIntersecting ? inView.add(e.target) : inView.delete(e.target));
      setHidden(inView.size > 0);
    });
    targets.forEach((t) => io.observe(t));
    return () => io.disconnect();
  }, [path]);
  return (
    <div className={`${s.bar} ${hidden ? s.away : ""}`} aria-hidden={hidden || undefined}>
      <span className={s.note}>Free · 20 minutes</span>
      <Link className={s.cta} href={bookHref} tabIndex={hidden ? -1 : undefined}>Book a free business check</Link>
    </div>
  );
}
