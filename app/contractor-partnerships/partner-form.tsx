"use client";

import { useActionState, useState } from "react";
import { editPartner, submitPartner } from "./actions";
import { initialFormState, type Partner, type PartnerInput } from "@/lib/partners";

const emptyPartner: PartnerInput = {
  companyName: "",
  representativeName: "",
  email: "",
  phone: "",
  website: "",
  skillsets: "",
  partnershipInterest: "",
};

export default function PartnerForm({ partner }: { partner?: Partner }) {
  const [values, setValues] = useState<PartnerInput>(partner ?? emptyPartner);
  const action = partner ? editPartner.bind(null, partner.id) : submitPartner;
  const [state, formAction, pending] = useActionState(action, initialFormState);

  function update(field: keyof PartnerInput, value: string) {
    setValues((current) => ({ ...current, [field]: value }));
  }

  if (!partner && state.status === "success") {
    return <p className="form-message form-message--success" role="status">{state.message}</p>;
  }

  return (
    <form className="contractor-form" action={formAction}>
      <div className="contractor-field">
        <label htmlFor="company-name">Company Name</label>
        <input autoComplete="organization" id="company-name" name="companyName" maxLength={255}
          value={values.companyName} onChange={(event) => update("companyName", event.target.value)} required />
      </div>
      <div className="contractor-field">
        <label htmlFor="representative-name">Representative Name</label>
        <input autoComplete="name" id="representative-name" name="representativeName" maxLength={255}
          value={values.representativeName} onChange={(event) => update("representativeName", event.target.value)} required />
      </div>
      <div className="contractor-field">
        <label htmlFor="contractor-email">Email</label>
        <input autoComplete="email" id="contractor-email" name="email" type="email" maxLength={255}
          value={values.email} onChange={(event) => update("email", event.target.value)} required />
      </div>
      <div className="contractor-field">
        <label htmlFor="contractor-phone">Phone Number</label>
        <input autoComplete="tel" id="contractor-phone" name="phone" type="tel" maxLength={255}
          value={values.phone} onChange={(event) => update("phone", event.target.value)} required />
      </div>
      <div className="contractor-field contractor-field--full">
        <label htmlFor="contractor-website">Website (optional)</label>
        <input autoComplete="url" id="contractor-website" name="website" placeholder="https://" type="url" maxLength={255}
          value={values.website} onChange={(event) => update("website", event.target.value)} />
      </div>
      <div className="contractor-field contractor-field--full">
        <label htmlFor="contractor-skillsets">Skillsets</label>
        <textarea id="contractor-skillsets" name="skillsets" placeholder="List your skillsets for new home construction"
          rows={4} maxLength={10000} value={values.skillsets}
          onChange={(event) => update("skillsets", event.target.value)} required />
      </div>
      <div className="contractor-field contractor-field--full">
        <label htmlFor="partnership-interest">Why partner with Lovett Homes? How do you think we can work together?</label>
        <textarea id="partnership-interest" name="partnershipInterest" placeholder="Tell us what you have in mind"
          rows={5} maxLength={10000} value={values.partnershipInterest}
          onChange={(event) => update("partnershipInterest", event.target.value)} required />
      </div>
      <div className="contractor-form-footer">
        {state.message && (
          <p className={`form-message form-message--${state.status}`} role={state.status === "error" ? "alert" : "status"}>
            {state.message}
          </p>
        )}
        <button className="button contractor-submit" disabled={pending} type="submit">
          {pending ? "Saving..." : partner ? "Save changes" : "Submit"}
        </button>
      </div>
    </form>
  );
}
