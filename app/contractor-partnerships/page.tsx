import PartnerForm from "./partner-form";

export default function ContractorPartnershipsPage() {
  return (
    <main className="contractor-section">
      <div className="page-width">
        <a className="text-link" href="/#partners">
          &larr; Back to Lovett Homes
        </a>
        <div className="contractor-inner">
          <div className="contractor-copy">
            <p className="eyebrow">CONTRACTOR PARTNERSHIPS</p>
            <h1>Let&apos;s build something together.</h1>
            <p>
              Tell us about your company, the work you do, and how you see us
              working together.
            </p>
          </div>
          <PartnerForm />
        </div>
      </div>
    </main>
  );
}
