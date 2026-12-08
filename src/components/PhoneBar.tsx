"use client";

// Phones (under 760px): a fixed booking bar at the bottom of every page except the business check itself.
import Link from "next/link";
import { usePathname } from "next/navigation";
import { bookHref } from "@/data/nav";
import s from "./PhoneBar.module.css";

export default function PhoneBar() {
  if (usePathname() === bookHref) return null;
  return (
    <div className={s.bar}>
      <span className={s.note}>Free · 20 minutes</span>
      <Link className={s.cta} href={bookHref}>Book a free business check</Link>
    </div>
  );
}
