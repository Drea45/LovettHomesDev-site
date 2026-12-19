"use client";

import { useActionState, useState } from "react";
import { initialFormState } from "@/lib/partners";
import type { MiniFarmInterest } from "@/lib/mini-farm-interests";
import { editInterest, submitInterest } from "./actions";

export default function InterestForm({ interest }: { interest?: MiniFarmInterest }) {
  const [name, setName] = useState(interest?.name ?? "");
  const [email, setEmail] = useState(interest?.email ?? "");
  const action = interest ? editInterest.bind(null, interest.id) : submitInterest;
  const [state, formAction, pending] = useActionState(action, initialFormState);

  if (!interest && state.status === "success") {
    return <p className="form-message form-message--success" role="status">{state.message}</p>;
  }

  return (
    <form className="contractor-form" action={formAction}>
      <div className="contractor-field">
        <label htmlFor="buyer-name">Name</label>
        <input id="buyer-name" name="name" autoComplete="name" maxLength={255}
          value={name} onChange={(event) => setName(event.target.value)} required />
      </div>
      <div className="contractor-field">
        <label htmlFor="buyer-email">Email address</label>
        <input id="buyer-email" name="email" type="email" autoComplete="email" maxLength={255}
          value={email} onChange={(event) => setEmail(event.target.value)} required />
      </div>
      <div className="contractor-form-footer">
        {state.message && (
          <p className={`form-message form-message--${state.status}`} role={state.status === "error" ? "alert" : "status"}>
            {state.message}
          </p>
        )}
        <button className="button contractor-submit" type="submit" disabled={pending}>
          {pending ? "Saving..." : interest ? "Save changes" : "Submit interest"}
        </button>
      </div>
    </form>
  );
}
