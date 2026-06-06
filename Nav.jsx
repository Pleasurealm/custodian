/* Custodian — marketing site components (Nav, Hero) */

function CTAButton({ children, variant = "primary", onClick, href }) {
  const base = {
    fontFamily: "'Space Grotesk',sans-serif", fontSize: 15, fontWeight: 500,
    borderRadius: 6, padding: "13px 24px", cursor: "pointer",
    border: "1px solid transparent", letterSpacing: ".01em",
    transition: "background .18s ease, color .18s ease, border-color .18s ease",
    textDecoration: "none", display: "inline-flex", alignItems: "center", gap: 8,
  };
  const variants = {
    primary: { background: "#13291F", color: "#F5EEE1" },
    "primary-light": { background: "#F5EEE1", color: "#13291F" },
    ghost: { background: "transparent", color: "#F5EEE1", borderColor: "rgba(245,238,225,.32)" },
    "ghost-dark": { background: "transparent", color: "#1C3A2E", borderColor: "rgba(22,19,15,.24)" },
  };
  const [h, setH] = React.useState(false);
  const hover = {
    primary: { background: "#0E1F17" },
    "primary-light": { background: "#EFE6D4" },
    ghost: { borderColor: "rgba(245,238,225,.6)" },
    "ghost-dark": { borderColor: "rgba(181,147,78,.9)", color: "#7a5e26" },
  };
  const Tag = href ? "a" : "button";
  return (
    <Tag href={href} onClick={onClick}
      style={{ ...base, ...variants[variant], ...(h ? hover[variant] : {}) }}
      onMouseEnter={() => setH(true)} onMouseLeave={() => setH(false)}>
      {children}
    </Tag>
  );
}

function Nav({ onRequest }) {
  const [scrolled, setScrolled] = React.useState(false);
  React.useEffect(() => {
    const root = document.querySelector("#cst-site");
    const onScroll = () => setScrolled((root ? root.scrollTop : window.scrollY) > 20);
    const el = root || window;
    el.addEventListener("scroll", onScroll);
    return () => el.removeEventListener("scroll", onScroll);
  }, []);
  const links = ["How it works", "Why now", "For sellers", "For successors"];
  return (
    <nav style={{
      position: "sticky", top: 0, zIndex: 50,
      display: "flex", alignItems: "center", justifyContent: "space-between",
      padding: "16px 40px",
      background: scrolled ? "rgba(19,41,31,.82)" : "transparent",
      backdropFilter: scrolled ? "blur(12px)" : "none",
      borderBottom: scrolled ? "1px solid rgba(245,238,225,.12)" : "1px solid transparent",
      transition: "background .25s ease, border-color .25s ease",
    }}>
      <div style={{ display: "flex", alignItems: "center", gap: 11 }}>
        <img src="../../assets/Custodian_mark_O_reversed.svg" alt="" style={{ width: 30 }} />
        <img src="../../assets/Custodian_wordmark_on-green.svg" alt="Custodian" style={{ height: 19 }} />
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: 30 }}>
        <div style={{ display: "flex", gap: 26 }}>
          {links.map((l) => <NavLink key={l} label={l} />)}
        </div>
        <CTAButton variant="primary-light" onClick={onRequest}>Request an introduction</CTAButton>
      </div>
    </nav>
  );
}

function NavLink({ label }) {
  const [h, setH] = React.useState(false);
  return (
    <a href="#" onClick={(e) => e.preventDefault()}
      onMouseEnter={() => setH(true)} onMouseLeave={() => setH(false)}
      style={{
        fontSize: 14, fontWeight: 300, textDecoration: "none",
        color: h ? "#F5EEE1" : "rgba(245,238,225,.74)",
        borderBottom: h ? "1px solid #B5934E" : "1px solid transparent",
        paddingBottom: 2, transition: "color .18s ease, border-color .18s ease",
      }}>{label}</a>
  );
}

function Hero({ onRequest }) {
  return (
    <header style={{ position: "relative", padding: "70px 40px 90px", overflow: "hidden" }}>
      <div style={{ maxWidth: 1180, margin: "0 auto", display: "grid",
        gridTemplateColumns: "1.15fr .85fr", gap: 60, alignItems: "center" }}>
        <div>
          <span style={{ fontSize: 11, letterSpacing: ".22em", textTransform: "uppercase",
            color: "#C9AE76", fontWeight: 600 }}>A succession.global company</span>
          <h1 style={{ fontFamily: "'Space Grotesk'", fontWeight: 500, fontSize: 58,
            lineHeight: 1.04, letterSpacing: "-.02em", color: "#F5EEE1", margin: "26px 0 0" }}>
            Find the right hands for <em style={{ fontStyle: "italic", color: "#C9AE76" }}>your life's work.</em>
          </h1>
          <p style={{ fontSize: 18, fontWeight: 300, lineHeight: 1.5,
            color: "rgba(245,238,225,.82)", maxWidth: "46ch", marginTop: 24 }}>
            A confidentiality-first marketplace that matches retiring owners with vetted
            successors — and runs every deal to completion. Not a listing. A handover.
          </p>
          <div style={{ display: "flex", gap: 14, marginTop: 34 }}>
            <CTAButton variant="primary-light" onClick={onRequest}>Request an introduction</CTAButton>
            <CTAButton variant="ghost">See how it works</CTAButton>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 9, marginTop: 30,
            fontSize: 10.5, letterSpacing: ".14em", textTransform: "uppercase",
            color: "rgba(245,238,225,.5)" }}>
            <BrassDot /> Secured by TrustFrame
          </div>
        </div>
        <ConfidentialCard />
      </div>
    </header>
  );
}

function BrassDot() {
  return (
    <span style={{ width: 10, height: 10, borderRadius: "50%", border: "1.5px solid #C9AE76",
      position: "relative", display: "inline-block" }}>
      <span style={{ position: "absolute", inset: 2, background: "#B5934E", borderRadius: "50%" }} />
    </span>
  );
}

function ConfidentialCard() {
  return (
    <div style={{ background: "#FBF6EC", border: "1px solid rgba(22,19,15,.16)",
      borderRadius: 10, overflow: "hidden", boxShadow: "0 18px 48px rgba(0,0,0,.35)",
      transform: "rotate(-1.2deg)" }}>
      <div style={{ background: "#1C3A2E", padding: "20px 22px", color: "#F5EEE1" }}>
        <div style={{ fontSize: 10, letterSpacing: ".14em", textTransform: "uppercase",
          color: "#C9AE76" }}>REF · CST·0427 · Confidential</div>
        <div style={{ fontSize: 21, fontWeight: 500, marginTop: 8 }}>A precision engineering firm</div>
        <div style={{ fontSize: 12.5, color: "rgba(245,238,225,.62)", marginTop: 4, fontWeight: 300 }}>
          West Midlands · est. 1979 · 24 staff</div>
      </div>
      <div style={{ padding: "18px 22px", display: "flex", justifyContent: "space-between" }}>
        <Metric k="EBITDA band" v="£400–600K" />
        <Metric k="Exit readiness" v="82 / 100" />
        <div style={{ alignSelf: "flex-end", display: "inline-flex", alignItems: "center", gap: 7,
          fontSize: 10, letterSpacing: ".1em", textTransform: "uppercase", fontWeight: 600, color: "#1C3A2E" }}>
          <BrassDot /> Verified
        </div>
      </div>
    </div>
  );
}

function Metric({ k, v }) {
  return (
    <div>
      <div style={{ fontSize: 9.5, letterSpacing: ".1em", textTransform: "uppercase", color: "#8C8576" }}>{k}</div>
      <div style={{ fontSize: 16, fontWeight: 600, color: "#1C3A2E", marginTop: 3 }}>{v}</div>
    </div>
  );
}

Object.assign(window, { CTAButton, Nav, NavLink, Hero, BrassDot, ConfidentialCard, Metric });
