"use client";

// The free business check (gream-site-handoff/preview/BusinessCheck.html): Your details → Choose a time →
// confirmation with an optional "Help us prepare" form. The details are sent (Formspree, or the visitor's
// email app if no endpoint is set) when they leave step 1, so GREAM has them even if the visitor books later.
// Step 2 opens the booking page with their name and email filled in.
import Link from "next/link";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { sendForm } from "@/lib/send";
import s from "./BusinessCheck.module.css";

const results = ["More revenue, collected", "Hours back for my team", "Every customer answered", "A clear view of my numbers"];
const sizes = ["1–9 people", "10–49 people", "50–199 people", "200 or more"];

type Props = { endpoint: string; email: string; bookingUrl: string };

function Progress({ n }: { n: number }) {
  return (
    <>
      <p className={s.count}>Step {n} of 2</p>
      <div className={s.bars} aria-hidden="true">
        {[1, 2].map((i) => <span key={i} className={i <= n ? s.on : ""} />)}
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

const valuesOf = (form: HTMLFormElement) => {
  const fd = new FormData(form);
  const data: Record<string, string> = {};
  fd.forEach((v, k) => { if (k !== "_gotcha" && k !== "result") data[k] = String(v).trim(); });
  return { fd, data };
};

export default function BusinessCheck({ endpoint, email, bookingUrl }: Props) {
  const [step, setStep] = useState(1);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [who, setWho] = useState({ name: "", email: "", company: "" });
  const [prep, setPrep] = useState<"" | "sending" | "sent">("");
  const [prepError, setPrepError] = useState("");
  const formRef = useRef<HTMLFormElement>(null);
  const headRef = useRef<HTMLHeadingElement>(null);
  const moved = useRef(false);

  // Move focus to the new step's heading, so keyboard and screen reader users land in the right place.
  useEffect(() => {
    if (moved.current) headRef.current?.focus();
    moved.current = true;
  }, [step]);

  function validate() {
    const fields = Array.from(formRef.current?.querySelectorAll<HTMLInputElement>(`[data-step="1"] input`) ?? []);
    fields.forEach((f) => f.removeAttribute("aria-invalid"));
    const bad = fields.find((f) => !f.checkValidity());
    if (!bad) return setError(""), true;
    bad.setAttribute("aria-invalid", "true");
    const label = bad.labels?.[0]?.textContent ?? "this field";
    setError(bad.validity.typeMismatch ? "Please enter a valid email, like you@company.com." : `Please fill in: ${label}.`);
    bad.focus();
    return false;
  }

  async function onDetails(e: FormEvent) {
    e.preventDefault();
    if (step === 2) return setStep(3);
    if (!validate()) return;
    const form = formRef.current!;
    if ((form.elements.namedItem("_gotcha") as HTMLInputElement).value) return; // a bot filled the hidden field
    const { data } = valuesOf(form);
    setBusy(true);
    try {
      await sendForm(endpoint, email, `Free business check: ${data.company}`, data);
    } catch {
      setBusy(false);
      return setError(`Your details didn't send. Please try again, or email ${email}.`);
    }
    setBusy(false);
    setWho({ name: data.name, email: data.email, company: data.company });
    setError("");
    setStep(2);
  }

  async function onPrepare(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const { fd, data } = valuesOf(e.currentTarget);
    data.result = fd.getAll("result").join(", ") || "Not given";
    setPrep("sending");
    try {
      await sendForm(endpoint, email, `Business check, help us prepare: ${who.company}`, { ...who, ...data });
      setPrep("sent");
      setPrepError("");
    } catch {
      setPrep("");
      setPrepError(`That didn't send. Please try again, or email ${email}.`);
    }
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
      <form ref={formRef} noValidate onSubmit={onDetails} aria-label="Free business check" hidden={step === 3}>
        <div data-step="1" hidden={step !== 1} className={s.step}>
          <Progress n={1} />
          <h2 className={s.h} tabIndex={-1} ref={step === 1 ? headRef : undefined}>Your details</h2>
          <Field id="bc-name" name="name" label="Your name" required auto="name" />
          <Field id="bc-email" name="email" label="Work email" type="email" required auto="email" placeholder="you@company.com" />
          <Field id="bc-company" name="company" label="Company" required auto="organization" />
          <div className={s.nav}>
            <span />
            <button type="submit" className={s.next} disabled={busy}>{busy ? "Sending" : "Continue"}</button>
          </div>
        </div>

        <div data-step="2" hidden={step !== 2} className={s.step}>
          <Progress n={2} />
          <h2 className={s.h} tabIndex={-1} ref={step === 2 ? headRef : undefined}>Choose a time</h2>
          <p className={s.text}>Pick a 20-minute slot that suits you. You will get a calendar invite and a reminder.</p>
          <a className={s.calendar} href={calendar} target="_blank" rel="noopener">Open the calendar to choose a time</a>
          <div className={s.nav}>
            <button type="button" className={s.back} onClick={() => { setError(""); setStep(1); }}>Back</button>
            <button type="submit" className={s.next}>Confirm my check</button>
          </div>
        </div>

        <p className={s.error} role="alert">{error}</p>
        <div className="hp" aria-hidden="true">
          <label>Leave this empty<input type="text" name="_gotcha" tabIndex={-1} autoComplete="off" /></label>
        </div>
      </form>

      <div hidden={step !== 3} className={s.done}>
        <h2 className={s.doneH} tabIndex={-1} ref={step === 3 ? headRef : undefined}>You are booked in.</h2>
        <p className={s.doneText}>We will look at your business before the call, so the 20 minutes are about you. Check your email for the invite.</p>
        {prep === "sent" ? (
          <p className={s.prepared} role="status">Thank you. We will use this to prepare for your call.</p>
        ) : (
          <form className={s.prepare} onSubmit={onPrepare} aria-labelledby="bc-prep">
            <p className={s.prepH} id="bc-prep">Help us prepare (optional)</p>
            <Field id="bc-role" name="role" label="Your role" auto="organization-title" />
            <div className={s.field}>
              <label htmlFor="bc-size">Team size</label>
              <select id="bc-size" name="teamSize" defaultValue="">
                <option value="">Choose one</option>
                {sizes.map((x) => <option key={x}>{x}</option>)}
              </select>
            </div>
            <fieldset className={s.choices}>
              <legend className="sr-only">The result you want</legend>
              {results.map((x) => (
                <label key={x} className={s.choice}><input type="checkbox" name="result" value={x} />{x}</label>
              ))}
            </fieldset>
            <Field id="bc-cost" name="monthlyCost" label="Roughly what is this costing you each month?" />
            <button type="submit" className={s.send} disabled={prep === "sending"}>{prep === "sending" ? "Sending" : "Send"}</button>
            <p className={s.error} role="alert">{prepError}</p>
          </form>
        )}
        <Link className={s.text} href="/">Back to home</Link>
      </div>
    </div>
  );
}
