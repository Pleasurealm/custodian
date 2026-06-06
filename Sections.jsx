/* Custodian — marketing site sections (WhyNow, WhatItIs, HowItWorks, Footer, RequestModal) */

function SectionLabel({ children, dark }) {
  return (
    <h2 style={{ fontSize: 11, letterSpacing: ".18em", textTransform: "uppercase",
      color: "#B5934E", fontWeight: 600, marginBottom: 22 }}>{children}</h2>
  );
}

function WhyNow() {
  const stats = [
    ["~1.3M", "UK businesses owned by people nearing retirement"],
    ["~35%", "of UK small firms have any formal exit plan"],
    ["20–30%", "of businesses that go to market actually sell"],
  ];
  return (
    <section style={{ background: "#F5EEE1", padding: "72px 40px", position: "relative" }}>
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        <SectionLabel>Why now</SectionLabel>
        <p style={{ fontFamily: "'Space Grotesk'", fontWeight: 500, fontSize: 30,
          lineHeight: 1.18, letterSpacing: "-.01em", color: "#16130F", maxWidth: "22ch", marginBottom: 44 }}>
          A demographic cliff — and the default outcome is <em style={{ fontStyle: "italic", color: "#1C3A2E" }}>closure.</em>
        </p>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 40,
          borderTop: "1px solid rgba(22,19,15,.16)", paddingTop: 32 }}>
          {stats.map(([n, l]) => (
            <div key={n}>
              <div style={{ fontSize: 44, fontWeight: 600, letterSpacing: "-.01em", color: "#1C3A2E" }}>{n}</div>
              <div style={{ fontSize: 13, color: "#36302A", marginTop: 8, fontWeight: 300, lineHeight: 1.45, maxWidth: "26ch" }}>{l}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function WhatItIs() {
  const cells = [
    ["The problem", "Millions of profitable owners are ageing out with no successor and no buyer. The default outcome is closure — jobs, value and legacy lost."],
    ["The wedge", "Every incumbent stops at the introduction. Custodian closes the loop — provenance, KYC and escrow via TrustFrame turn a match into a completed transfer."],
    ["The experience", "A curated, swipe-with-gravitas discovery layer. Confidential by default: anonymised cards, identity revealed only on a mutual match under NDA."],
    ["The origination edge", "We don't aggregate what's already for sale — we originate upstream from Companies House and The Gazette to reach owners before they list."],
  ];
  return (
    <section style={{ background: "#13291F", padding: "76px 40px", position: "relative" }}>
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        <SectionLabel>What it is</SectionLabel>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 1,
          background: "rgba(245,238,225,.16)", border: "1px solid rgba(245,238,225,.16)",
          borderRadius: 8, overflow: "hidden" }}>
          {cells.map(([k, p]) => (
            <div key={k} style={{ background: "#13291F", padding: "26px 28px" }}>
              <div style={{ fontSize: 10, letterSpacing: ".16em", textTransform: "uppercase",
                color: "#B5934E", marginBottom: 11, fontWeight: 600 }}>{k}</div>
              <p style={{ fontSize: 14, color: "rgba(245,238,225,.86)", fontWeight: 300, lineHeight: 1.5 }}>{p}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function HowItWorks() {
  const steps = [
    ["01", "List, confidentially", "Anonymised card + exit-readiness score."],
    ["02", "Match", "Mutual interest unlocks identity under NDA."],
    ["03", "Deal room", "Secure chat, vault, milestones, deal-ops."],
    ["04", "Complete", "TrustFrame escrow → settled transfer."],
  ];
  return (
    <section style={{ background: "#F5EEE1", padding: "76px 40px", position: "relative" }}>
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        <SectionLabel>How it works</SectionLabel>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 14 }}>
          {steps.map(([n, t, d]) => (
            <div key={n} style={{ background: "#FBF6EC", border: "1px solid rgba(22,19,15,.16)",
              borderRadius: 8, padding: "22px 20px" }}>
              <div style={{ fontSize: 12, color: "#B5934E", fontWeight: 600, letterSpacing: ".1em" }}>{n}</div>
              <div style={{ fontWeight: 500, fontSize: 17, margin: "12px 0 6px", color: "#16130F" }}>{t}</div>
              <div style={{ fontSize: 12.5, color: "#36302A", fontWeight: 300, lineHeight: 1.5 }}>{d}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ClosingCreed({ onRequest }) {
  return (
    <section style={{ background: "#13291F", padding: "90px 40px", position: "relative", textAlign: "center" }}>
      <div style={{ maxWidth: 760, margin: "0 auto" }}>
        <img src="../../assets/Custodian_mark_O_reversed.svg" alt="" style={{ width: 56, marginBottom: 30 }} />
        <p style={{ fontFamily: "'Space Grotesk'", fontWeight: 400, fontSize: 32, lineHeight: 1.3,
          letterSpacing: "-.005em", color: "#F5EEE1" }}>
          We don't list businesses.<br />We find them their <em style={{ fontStyle: "italic", color: "#C9AE76" }}>next custodian.</em>
        </p>
        <div style={{ marginTop: 38, display: "flex", justifyContent: "center" }}>
          <CTAButton variant="primary-light" onClick={onRequest}>Request an introduction</CTAButton>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  const cols = [
    ["Custodian", ["For sellers", "For successors", "How it works", "Pricing"]],
    ["Company", ["About", "succession.global", "Careers", "Press"]],
    ["Trust", ["Secured by TrustFrame", "Confidentiality", "Privacy", "Terms"]],
  ];
  return (
    <footer style={{ background: "#16130F", padding: "54px 40px 36px", position: "relative" }}>
      <div style={{ maxWidth: 1100, margin: "0 auto", display: "grid",
        gridTemplateColumns: "1.4fr 1fr 1fr 1fr", gap: 40 }}>
        <div>
          <img src="../../assets/Custodian_wordmark_on-green.svg" alt="Custodian" style={{ height: 22 }} />
          <p style={{ fontSize: 12.5, color: "rgba(245,238,225,.5)", marginTop: 16, fontWeight: 300, maxWidth: "30ch", lineHeight: 1.5 }}>
            Find the right hands for your life's work.
          </p>
        </div>
        {cols.map(([h, items]) => (
          <div key={h}>
            <div style={{ fontSize: 10, letterSpacing: ".14em", textTransform: "uppercase",
              color: "#B5934E", fontWeight: 600, marginBottom: 14 }}>{h}</div>
            {items.map((it) => (
              <div key={it} style={{ fontSize: 13, color: "rgba(245,238,225,.62)", fontWeight: 300, padding: "5px 0" }}>{it}</div>
            ))}
          </div>
        ))}
      </div>
      <div style={{ maxWidth: 1100, margin: "36px auto 0", paddingTop: 20,
        borderTop: "1px solid rgba(245,238,225,.12)", display: "flex", justifyContent: "space-between",
        fontSize: 10.5, letterSpacing: ".1em", textTransform: "uppercase", color: "rgba(245,238,225,.4)" }}>
        <span>Custodian · A succession.global company</span>
        <span style={{ display: "inline-flex", alignItems: "center", gap: 8 }}><BrassDot /> Secured by TrustFrame</span>
      </div>
    </footer>
  );
}

function RequestModal({ open, onClose }) {
  const [sent, setSent] = React.useState(false);
  React.useEffect(() => { if (!open) setSent(false); }, [open]);
  if (!open) return null;
  return (
    <div onClick={onClose} style={{ position: "fixed", inset: 0, zIndex: 100,
      background: "rgba(14,31,23,.78)", backdropFilter: "blur(10px)",
      display: "flex", alignItems: "center", justifyContent: "center", padding: 24 }}>
      <div onClick={(e) => e.stopPropagation()} style={{ width: 440, background: "#FBF6EC",
        border: "1px solid rgba(22,19,15,.16)", borderRadius: 10, padding: 34,
        boxShadow: "0 30px 70px rgba(0,0,0,.4)" }}>
        {!sent ? (
          <>
            <span style={{ fontSize: 10.5, letterSpacing: ".18em", textTransform: "uppercase", color: "#B5934E", fontWeight: 600 }}>In confidence</span>
            <h3 style={{ fontFamily: "'Space Grotesk'", fontWeight: 600, fontSize: 24, letterSpacing: "-.01em", color: "#16130F", margin: "10px 0 6px" }}>Request an introduction</h3>
            <p style={{ fontSize: 13.5, color: "#36302A", fontWeight: 300, lineHeight: 1.5, marginBottom: 22 }}>
              Tell us a little about your business. Nothing is listed publicly — we reach out personally.
            </p>
            <Field label="Your name" placeholder="Margaret Hale" />
            <Field label="Company number" placeholder="08241956" />
            <Field label="Email" placeholder="margaret@hale-engineering.co.uk" />
            <div style={{ marginTop: 22, display: "flex", gap: 12, justifyContent: "flex-end" }}>
              <CTAButton variant="ghost-dark" onClick={onClose}>Not now</CTAButton>
              <CTAButton variant="primary" onClick={() => setSent(true)}>Send in confidence</CTAButton>
            </div>
          </>
        ) : (
          <div style={{ textAlign: "center", padding: "16px 0" }}>
            <img src="../../assets/Custodian_mark_O.svg" alt="" style={{ width: 56, marginBottom: 20 }} />
            <h3 style={{ fontFamily: "'Space Grotesk'", fontWeight: 600, fontSize: 22, color: "#16130F", marginBottom: 8 }}>In good keeping.</h3>
            <p style={{ fontSize: 13.5, color: "#36302A", fontWeight: 300, lineHeight: 1.5, maxWidth: "30ch", margin: "0 auto 22px" }}>
              We'll be in touch within two working days. Your details stay private.
            </p>
            <CTAButton variant="primary" onClick={onClose}>Close</CTAButton>
          </div>
        )}
      </div>
    </div>
  );
}

function Field({ label, placeholder }) {
  const [f, setF] = React.useState(false);
  return (
    <div style={{ marginBottom: 14 }}>
      <label style={{ fontSize: 10, letterSpacing: ".12em", textTransform: "uppercase", color: "#8C8576", display: "block", marginBottom: 7 }}>{label}</label>
      <input placeholder={placeholder}
        onFocus={() => setF(true)} onBlur={() => setF(false)}
        style={{ width: "100%", fontFamily: "'Space Grotesk'", fontSize: 15, fontWeight: 300,
          padding: "11px 13px", borderRadius: 6, background: "#fff",
          border: `1px solid ${f ? "#B5934E" : "rgba(22,19,15,.24)"}`,
          boxShadow: f ? "0 0 0 3px rgba(181,147,78,.18)" : "none", color: "#16130F", outline: "none" }} />
    </div>
  );
}

Object.assign(window, { SectionLabel, WhyNow, WhatItIs, HowItWorks, ClosingCreed, Footer, RequestModal, Field });
