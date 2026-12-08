"use client";

// Phones (under 760px): a fixed booking bar at the bottom of every page, linking to the cal.com booking page.
import Link from "next/link";
import { bookHref } from "@/data/nav";
import s from "./PhoneBar.module.css";

export default function PhoneBar() {
  return (
    <div className={s.bar}>
      <span className={s.note}>Free · 20 minutes</span>
      <Link className={s.cta} href={bookHref}>Book a free business check</Link>
    </div>
  );
}
