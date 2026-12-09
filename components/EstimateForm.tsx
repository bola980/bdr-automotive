"use client";
import { useState } from "react";

/* Demo-only estimate form: nothing is sent anywhere. Submitting shows a
   local confirmation so the shop owner can see how the flow would read. */
export default function EstimateForm() {
  const [sent, setSent] = useState(false);
  const [vehicle, setVehicle] = useState("");
  const [issue, setIssue] = useState("");

  if (sent) {
    return (
      <div className="form-done" role="status">
        <b>Got it — that&rsquo;s how it would read.</b>
        <br />
        {vehicle ? (
          <>
            A {vehicle} — {issue || "no details yet"}.
          </>
        ) : (
          <>No details yet.</>
        )}{" "}
        In the real shop, Nicole would call you back with what they find
        and a price before any work starts. (Demo — nothing was sent.)
      </div>
    );
  }

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        setSent(true);
      }}
    >
      <label className="field">
        <span>Vehicle year, make &amp; model</span>
        <input
          type="text"
          value={vehicle}
          onChange={(e) => setVehicle(e.target.value)}
          placeholder="e.g. 2019 Toyota RAV4"
          autoComplete="off"
        />
      </label>
      <label className="field">
        <span>What&rsquo;s it doing (or not doing)?</span>
        <textarea
          value={issue}
          onChange={(e) => setIssue(e.target.value)}
          placeholder="Year, make, model — and what's it doing (or not doing)?"
        />
      </label>
      <button type="submit" className="btn btn-amber">
        Request a Free Estimate
      </button>
      <p className="form-note">
        Demo form — nothing is sent anywhere. In the real shop, they call
        you back before any work starts.
      </p>
    </form>
  );
}
