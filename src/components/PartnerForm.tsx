import SimpleForm from "./SimpleForm";
import s from "./PartnerForm.module.css";

const kinds = ["Service partner", "Delivery partner", "Product partner", "Referral partner", "Not sure yet"];

/** The partner application: sent to the partner endpoint, or the visitor's email app if none is set. */
export default function PartnerForm({ endpoint, email }: { endpoint: string; email: string }) {
  return (
    <SimpleForm endpoint={endpoint} email={email} subject="Partner application" label="Become a GREAM partner" success="Thanks. We'll be in touch soon." className={s.form} errorClass={s.error} successClass={s.ok}>
      <div className={s.field}><label htmlFor="pf-name">Your name</label><input id="pf-name" name="name" required autoComplete="name" /></div>
      <div className={s.field}><label htmlFor="pf-email">Work email</label><input id="pf-email" name="email" type="email" required autoComplete="email" placeholder="you@business.com" /></div>
      <div className={s.field}><label htmlFor="pf-company">Company</label><input id="pf-company" name="company" required autoComplete="organization" /></div>
      <div className={s.field}>
        <label htmlFor="pf-kind">How you'd like to partner</label>
        <select id="pf-kind" name="kind" defaultValue={kinds[0]}>{kinds.map((k) => <option key={k}>{k}</option>)}</select>
      </div>
      <div className={s.field}><label htmlFor="pf-serve">Who you serve (optional)</label><input id="pf-serve" name="serve" placeholder="For example, hotels in Lagos" /></div>
      <button type="submit" className={s.submit}>Apply to partner</button>
    </SimpleForm>
  );
}
