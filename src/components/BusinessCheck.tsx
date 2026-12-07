"use client";

// The free business check: About you → Your business → What to improve → Choose a time → confirmation.
// The answers are sent (Formspree, or the visitor's email app if no endpoint is set) when they leave step 3,
// so they reach GREAM before the call even if the visitor books later. Step 4 opens the booking page
// with their name and email filled in.
import Link from "next/link";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { sendForm } from "@/lib/send";
import s from "./BusinessCheck.module.css";

const improve = ["Win more customers", "Get paid in full and on time", "Cut repetitive work", "See my numbers clearly", "Something else"];

type Props = { endpoint: string; email: string; bookingUrl: string };

function Progress({ n }: { n: number }) {
  return (
    <>
      <p className={s.count}>Step {n} of 4</p>
      <div className={s.bars} aria-hidden="true">
        {[1, 2, 3, 4].map((i) => <span key={i} className={i <= n ? s.on : ""} />)}
      </div>
    </>
  );
}

function Field({ id, name, label, type = "text", required = false, auto, placeholder }: { id: string; name: string; label: string; type?: string; required?: boolean; auto?: string; placeholder?: string }) {
  return (
    <div className={s.field}>
      <label htmlFor={id}>{label}</label>
      <input id={id} name={name} type={type} required={required} autoComplete={auto} placeholder={placeholder} />
    </div>
  );
}

function Nav({ back = true, label = "Continue", busy, onBack }: { back?: boolean; label?: string; busy: boolean; onBack: () => void }) {
  return (
    <div className={s.nav}>
      {back ? <button type="button" className={s.back} onClick={onBack}>Back</button> : <span />}
      <button type="submit" className={s.next} disabled={busy}>{busy ? "Sending" : label}</button>
    </div>
  );
}


export default function BusinessCheck({ endpoint, email, bookingUrl }: Props) {
  const [step, setStep] = useState(1);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [who, setWho] = useState({ name: "", email: "" });
  const formRef = useRef<HTMLFormElement>(null);
  const headRef = useRef<HTMLHeadingElement>(null);
  const moved = useRef(false);

  // Move focus to the new step's heading, so keyboard and screen reader users land in the right place.
  useEffect(() => {
    if (moved.current) headRef.current?.focus();
    moved.current = true;
  }, [step]);

  const fieldsOf = (n: number) =>
    Array.from(formRef.current?.querySelectorAll<HTMLInputElement>(`[data-step="${n}"] input`) ?? []);

  function validate(n: number) {
    const fields = fieldsOf(n);
    fields.forEach((f) => f.removeAttribute("aria-invalid"));
    const bad = fields.find((f) => !f.checkValidity());
    if (!bad) return setError(""), true;
    bad.setAttribute("aria-invalid", "true");
    const label = bad.labels?.[0]?.textContent?.replace(/\s*\(.*\)$/, "") ?? "this field";
    setError(bad.validity.typeMismatch ? "Please enter a valid email, like you@business.com." : `Please fill in: ${label}.`);
    bad.focus();
    return false;
  }

  async function next() {
    if (!validate(step)) return;
    if (step === 3) {
      const form = formRef.current!;
      if ((form.elements.namedItem("_gotcha") as HTMLInputElement).value) return; // a bot filled the hidden field
      const fd = new FormData(form);
      const data: Record<string, string> = {};
      fd.forEach((v, k) => { if (k !== "_gotcha" && k !== "improve") data[k] = String(v).trim(); });
      data.improve = fd.getAll("improve").join(", ") || "Not given";
      setBusy(true);
      try {
        await sendForm(endpoint, email, `Free business check: ${data.business}`, data);
        setWho({ name: data.name, email: data.email });
      } catch {
        setBusy(false);
        return setError(`Your answers didn't send. Please try again, or email ${email}.`);
      }
      setBusy(false);
    }
    setError("");
    setStep(step + 1);
  }

  const goBack = () => { setError(""); setStep(step - 1); };

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    next();
  }

  const calendar = (() => {
    try {
      const u = new URL(bookingUrl);
      if (who.name) u.searchParams.set("name", who.name);
      if (who.email) u.searchParams.set("email", who.email);
      return u.toString();
    } catch {
      return bookingUrl;
    }
  })();

  return (
    <div className={s.card}>
      <form ref={formRef} noValidate onSubmit={onSubmit} aria-label="Free business check">
        <div data-step="1" hidden={step !== 1} className={s.step}>
          <Progress n={1} />
          <h2 className={s.h} tabIndex={-1} ref={step === 1 ? headRef : undefined}>About you</h2>
          <Field id="bc-name" name="name" label="Your name" required auto="name" />
          <Field id="bc-email" name="email" label="Work email" type="email" required auto="email" placeholder="you@business.com" />
          <Field id="bc-phone" name="phone" label="Phone or WhatsApp" type="tel" auto="tel" />
          <Nav back={false} busy={busy} onBack={goBack} />
        </div>

        <div data-step="2" hidden={step !== 2} className={s.step}>
          <Progress n={2} />
          <h2 className={s.h} tabIndex={-1} ref={step === 2 ? headRef : undefined}>Your business</h2>
          <Field id="bc-business" name="business" label="Business name" required auto="organization" />
          <Field id="bc-website" name="website" label="Website or social page (optional)" auto="url" />
          <Field id="bc-does" name="does" label="What does your business do?" />
          <Field id="bc-country" name="country" label="Country" auto="country-name" />
          <Nav busy={busy} onBack={goBack} />
        </div>

        <div data-step="3" hidden={step !== 3} className={s.step}>
          <Progress n={3} />
          <h2 className={s.h} tabIndex={-1} ref={step === 3 ? headRef : undefined}>What would you like to improve?</h2>
          <fieldset className={s.choices}>
            <legend className="sr-only">What would you like to improve?</legend>
            {improve.map((x) => (
              <label key={x} className={s.choice}><input type="checkbox" name="improve" value={x} />{x}</label>
            ))}
          </fieldset>
          <Nav busy={busy} onBack={goBack} />
        </div>

        <div data-step="4" hidden={step !== 4} className={s.step}>
          <Progress n={4} />
          <h2 className={s.h} tabIndex={-1} ref={step === 4 ? headRef : undefined}>Choose a time</h2>
          <p className={s.text}>Pick a 20-minute slot that suits you. You will get a calendar invite and a reminder.</p>
          <a className={s.calendar} href={calendar} target="_blank" rel="noopener">Open the calendar to choose a time</a>
          <Nav label="Confirm my check" busy={busy} onBack={goBack} />
        </div>

        <div data-step="5" hidden={step !== 5} className={s.done}>
          <h2 className={s.doneH} tabIndex={-1} ref={step === 5 ? headRef : undefined}>You are booked in.</h2>
          <p className={s.doneText}>We will look at your business before the call, so the 20 minutes are about you. Check your email for the invite.</p>
          <Link className={s.text} href="/">Back to home</Link>
        </div>

        <p className={s.error} role="alert">{error}</p>
        <div className="hp" aria-hidden="true">
          <label>Leave this empty<input type="text" name="_gotcha" tabIndex={-1} autoComplete="off" /></label>
        </div>
      </form>
    </div>
  );
}
