import { useState, useEffect, useRef } from "react";

function useIsMobile() {
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);
  useEffect(() => {
    const handler = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener("resize", handler);
    return () => window.removeEventListener("resize", handler);
  }, []);
  return isMobile;
}

const NAV_LINKS = ["Treatments", "Weight Loss", "Our Doctors", "Blog"];

const STATS = [
  { value: "5,000+", label: "Patients Treated" },
  { value: "15+ Yrs", label: "Clinical Excellence" },
  { value: "FDA", label: "Approved Collagen" },
  { value: "98%", label: "Satisfaction Rate" },
];

const SERVICES = [
  {
    icon: "💉",
    title: "Botox & Injectables",
    desc: "Precision dosing for wrinkles, jaw slimming, and facial tension — natural results, never frozen.",
  },
  {
    icon: "✨",
    title: "Dermal Fillers",
    desc: "Cheek, chin, jawline, and under-eye restoration with hyaluronic acid, tailored to your anatomy.",
  },
  {
    icon: "🧬",
    title: "Sculptra Collagen",
    desc: "FDA-approved biostimulator that rebuilds collagen from within for lasting, gradual rejuvenation.",
  },
  {
    icon: "🔬",
    title: "Laser Treatments",
    desc: "Medical-grade lasers targeting acne, pigmentation, and skin texture — calibrated per skin type.",
  },
  {
    icon: "⚖️",
    title: "Medical Weight Loss",
    desc: "Doctor-supervised programs with Mounjaro, Saxenda, and Ozempic — evidence-based, monitored closely.",
  },
  {
    icon: "🩺",
    title: "Skin Health Programs",
    desc: "Holistic skin diagnostics leading to personalised treatment plans — no upselling, just what you need.",
  },
];

const WHY_ITEMS = [
  {
    title: "Doctor-led, always",
    body: "Every injectable and prescription is assessed and administered by licensed doctors — not aestheticians.",
  },
  {
    title: "MOH-registered clinic",
    body: "We meet Malaysia's Ministry of Health standards for medical practice, safety, and patient rights.",
  },
  {
    title: "Diagnosis before treatment",
    body: "You start with an honest assessment. We tell you what you need — and what you don't.",
  },
  {
    title: "Conservative, evidence-based",
    body: "We follow ethical dosing protocols. Subtle, natural outcomes over trend-chasing transformations.",
  },
];

function useInView(ref, threshold = 0.15) {
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setInView(true); },
      { threshold }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return inView;
}

function FadeIn({ children, delay = 0, className = "" }) {
  const ref = useRef(null);
  const inView = useInView(ref);
  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: inView ? 1 : 0,
        transform: inView ? "translateY(0)" : "translateY(28px)",
        transition: `opacity 0.7s ease ${delay}s, transform 0.7s ease ${delay}s`,
      }}
    >
      {children}
    </div>
  );
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeWhy, setActiveWhy] = useState(0);
  const isMobile = useIsMobile();

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  return (
    <div style={{ fontFamily: "'DM Sans', 'Segoe UI', sans-serif", background: "#FAFAF8", color: "#1A1A18", minHeight: "100vh" }}>

      {/* Top Banner */}
      <div style={{ background: "#0D5C47", color: "#E8F5F0", textAlign: "center", padding: "10px 16px", fontSize: 14, letterSpacing: "0.02em" }}>
        Chat with a doctor today —&nbsp;
        <a href="#book" style={{ color: "#7EDAB8", fontWeight: 600, textDecoration: "none" }}>
          Claim your RM100 voucher →
        </a>
      </div>

      {/* Navbar */}
      <nav style={{
        position: "sticky", top: 0, zIndex: 100,
        background: scrolled ? "rgba(250,250,248,0.95)" : "transparent",
        backdropFilter: scrolled ? "blur(12px)" : "none",
        borderBottom: scrolled ? "1px solid #E0E8E4" : "none",
        transition: "all 0.3s ease",
        padding: "0 6vw",
        display: "flex", alignItems: "center", justifyContent: "space-between",
        height: 68,
      }}>
        <a href="#" style={{ display: "flex", alignItems: "center", gap: 10, textDecoration: "none" }}>
          <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
            <circle cx="14" cy="14" r="13" stroke="#0D5C47" strokeWidth="2" />
            <path d="M14 7C14 7 9 10 9 14.5C9 17.5 11.2 20 14 20C16.8 20 19 17.5 19 14.5C19 10 14 7 14 7Z" fill="#0D5C47" opacity="0.3" />
            <path d="M14 10C14 10 11 12 11 14.5C11 16.4 12.3 18 14 18C15.7 18 17 16.4 17 14.5C17 12 14 10 14 10Z" fill="#0D5C47" />
          </svg>
          <span style={{ fontWeight: 700, fontSize: 17, color: "#0D5C47", letterSpacing: "-0.02em" }}>NEXUS CLINIC</span>
        </a>

        {isMobile ? (
          <button onClick={() => setMenuOpen(!menuOpen)} style={{ background: "none", border: "none", cursor: "pointer", fontSize: 24, color: "#0D5C47" }}>
            {menuOpen ? "✕" : "☰"}
          </button>
        ) : (
          <div style={{ display: "flex", gap: 32, alignItems: "center" }}>
            {NAV_LINKS.map(l => (
              <a key={l} href="#" style={{ fontSize: 14, color: "#3A4A44", textDecoration: "none", fontWeight: 500 }}>{l}</a>
            ))}
            <a href="#book" style={{
              background: "#0D5C47", color: "#fff", padding: "10px 22px",
              borderRadius: 8, fontSize: 14, fontWeight: 600, textDecoration: "none",
            }}>
              Book Assessment
            </a>
          </div>
        )}
      </nav>

      {/* Mobile Menu Drawer */}
      {isMobile && menuOpen && (
        <div style={{
          position: "fixed", top: 68, left: 0, right: 0, zIndex: 99,
          background: "#fff", borderBottom: "1px solid #E0E8E4",
          padding: "20px 6vw", display: "flex", flexDirection: "column", gap: 20,
          boxShadow: "0 8px 24px rgba(0,0,0,0.08)",
        }}>
          {NAV_LINKS.map(l => (
            <a key={l} href="#" onClick={() => setMenuOpen(false)} style={{ fontSize: 16, color: "#0D1A16", textDecoration: "none", fontWeight: 500 }}>{l}</a>
          ))}
          <a href="#book" onClick={() => setMenuOpen(false)} style={{
            background: "#0D5C47", color: "#fff", padding: "12px 0",
            borderRadius: 8, fontSize: 15, fontWeight: 700, textDecoration: "none", textAlign: "center",
          }}>
            Book Assessment
          </a>
        </div>
      )}

      {/* HERO */}
      <section style={{
        minHeight: "92vh", display: "flex", alignItems: "center",
        background: "linear-gradient(135deg, #EBF5F0 0%, #F5F0EB 60%, #EBF0F5 100%)",
        padding: "80px 6vw 60px", position: "relative", overflow: "hidden",
      }}>
        {/* Decorative circles */}
        <div style={{ position: "absolute", top: -80, right: -80, width: 400, height: 400, borderRadius: "50%", background: "rgba(13,92,71,0.06)", pointerEvents: "none" }} />
        <div style={{ position: "absolute", bottom: -60, left: "30%", width: 280, height: 280, borderRadius: "50%", background: "rgba(13,92,71,0.04)", pointerEvents: "none" }} />

        <div style={{ maxWidth: 1100, margin: "0 auto", width: "100%", display: "grid", gridTemplateColumns: isMobile ? "1fr" : "1fr 1fr", gap: isMobile ? 40 : 64, alignItems: "center" }}>
          <div>
            <div style={{
              display: "inline-block", background: "#D0EDE3", color: "#0A4A38",
              fontSize: 12, fontWeight: 700, letterSpacing: "0.1em", padding: "5px 14px",
              borderRadius: 20, marginBottom: 24, textTransform: "uppercase",
            }}>
              MOH Accredited Clinic · Kuala Lumpur
            </div>
            <h1 style={{
              fontSize: "clamp(36px, 4.5vw, 58px)", fontWeight: 800, lineHeight: 1.08,
              color: "#0D1A16", letterSpacing: "-0.03em", marginBottom: 24,
            }}>
              Aesthetic &<br />
              <span style={{ color: "#0D5C47" }}>Medical Weight</span><br />
              Loss Clinic
            </h1>
            <p style={{ fontSize: 17, lineHeight: 1.7, color: "#4A5A54", marginBottom: 36, maxWidth: 460 }}>
              Doctor-led treatments for face, skin, hair, and body. We start with an honest assessment — so you know exactly what you need before committing to anything.
            </p>
            <div style={{ display: "flex", gap: 12, flexWrap: "wrap", marginBottom: 48 }}>
              {["Botox & Fillers", "Sculptra Collagen", "Laser Acne/Pigmentation", "Weight Loss Programs"].map(tag => (
                <span key={tag} style={{
                  background: "#fff", border: "1px solid #C5DEDA", color: "#0D5C47",
                  fontSize: 13, padding: "6px 14px", borderRadius: 20, fontWeight: 500,
                }}>✓ {tag}</span>
              ))}
            </div>
            <div style={{ display: "flex", gap: 14, flexDirection: isMobile ? "column" : "row" }}>
              <a href="#book" id="book" style={{
                background: "#0D5C47", color: "#fff", padding: "15px 32px",
                borderRadius: 10, fontSize: 16, fontWeight: 700, textDecoration: "none",
                boxShadow: "0 4px 20px rgba(13,92,71,0.25)",
              }}>
                Book Free Assessment
              </a>
              <a href="#services" style={{
                background: "transparent", color: "#0D5C47", padding: "15px 24px",
                borderRadius: 10, fontSize: 16, fontWeight: 600, textDecoration: "none",
                border: "2px solid #0D5C47",
              }}>
                Our Treatments →
              </a>
            </div>
          </div>

          {/* Right side — Stats card */}
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            <div style={{
              background: "#fff", borderRadius: 20, padding: "36px 40px",
              boxShadow: "0 8px 48px rgba(13,92,71,0.1)", border: "1px solid #E0EDE8",
            }}>
              <p style={{ fontSize: 12, fontWeight: 700, letterSpacing: "0.08em", color: "#8A9E98", textTransform: "uppercase", marginBottom: 24 }}>
                Trusted by Thousands
              </p>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24 }}>
                {STATS.map(s => (
                  <div key={s.label}>
                    <div style={{ fontSize: 30, fontWeight: 800, color: "#0D5C47", letterSpacing: "-0.03em" }}>{s.value}</div>
                    <div style={{ fontSize: 12, color: "#6A7A74", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.06em", marginTop: 4 }}>{s.label}</div>
                  </div>
                ))}
              </div>
            </div>
            <div style={{
              background: "#0D5C47", borderRadius: 16, padding: "22px 28px", color: "#fff",
              display: "flex", alignItems: "center", gap: 16,
            }}>
              <div style={{ fontSize: 28 }}>🩺</div>
              <div>
                <div style={{ fontWeight: 700, fontSize: 15 }}>All injectables by doctors only</div>
                <div style={{ fontSize: 13, opacity: 0.75, marginTop: 3 }}>Not aestheticians. Not nurses. Actual doctors.</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section id="services" style={{ padding: "96px 6vw", background: "#FAFAF8" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <FadeIn>
            <p style={{ fontSize: 12, fontWeight: 700, letterSpacing: "0.1em", color: "#0D5C47", textTransform: "uppercase", marginBottom: 12 }}>What We Treat</p>
            <h2 style={{ fontSize: "clamp(28px, 3.5vw, 44px)", fontWeight: 800, letterSpacing: "-0.025em", color: "#0D1A16", maxWidth: 520, lineHeight: 1.15, marginBottom: 56 }}>
              Clinically guided treatments, not beauty-salon guesswork.
            </h2>
          </FadeIn>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: 24 }}>
            {SERVICES.map((s, i) => (
              <FadeIn key={s.title} delay={i * 0.08}>
                <div style={{
                  background: "#fff", borderRadius: 16, padding: "28px 28px",
                  border: "1px solid #E8EDEA", transition: "transform 0.25s, box-shadow 0.25s", cursor: "default",
                }}
                  onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-4px)"; e.currentTarget.style.boxShadow = "0 12px 40px rgba(13,92,71,0.1)"; }}
                  onMouseLeave={e => { e.currentTarget.style.transform = "none"; e.currentTarget.style.boxShadow = "none"; }}
                >
                  <div style={{ fontSize: 28, marginBottom: 14 }}>{s.icon}</div>
                  <h3 style={{ fontSize: 17, fontWeight: 700, color: "#0D1A16", marginBottom: 10 }}>{s.title}</h3>
                  <p style={{ fontSize: 14, color: "#5A6A64", lineHeight: 1.65 }}>{s.desc}</p>
                  <div style={{ marginTop: 20 }}>
                    <a href="#book" style={{ fontSize: 13, color: "#0D5C47", fontWeight: 700, textDecoration: "none" }}>Learn more →</a>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* WHY NEXUS */}
      <section style={{ padding: "96px 6vw", background: "#EBF5F0" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto", display: "grid", gridTemplateColumns: isMobile ? "1fr" : "1fr 1fr", gap: isMobile ? 40 : 80, alignItems: "start" }}>
          <FadeIn>
            <p style={{ fontSize: 12, fontWeight: 700, letterSpacing: "0.1em", color: "#0D5C47", textTransform: "uppercase", marginBottom: 12 }}>Why Nexus</p>
            <h2 style={{ fontSize: "clamp(28px, 3.5vw, 44px)", fontWeight: 800, letterSpacing: "-0.025em", color: "#0D1A16", lineHeight: 1.15, marginBottom: 20 }}>
              A medical clinic.<br />Not a beauty brand.
            </h2>
            <p style={{ fontSize: 16, color: "#4A5A54", lineHeight: 1.7, marginBottom: 40 }}>
              We prioritise safety, facial harmony, and long-term skin health over trends and upsells. Every treatment starts with a proper diagnosis.
            </p>
            <a href="#book" style={{
              display: "inline-block", background: "#0D5C47", color: "#fff", padding: "14px 28px",
              borderRadius: 10, fontSize: 15, fontWeight: 700, textDecoration: "none",
            }}>
              Book Your Assessment
            </a>
          </FadeIn>

          <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
            {WHY_ITEMS.map((item, i) => (
              <FadeIn key={item.title} delay={i * 0.1}>
                <div
                  onClick={() => setActiveWhy(activeWhy === i ? -1 : i)}
                  style={{
                    background: activeWhy === i ? "#fff" : "transparent",
                    border: "1px solid", borderColor: activeWhy === i ? "#C5DEDA" : "transparent",
                    borderRadius: 12, padding: "20px 24px", cursor: "pointer",
                    transition: "all 0.25s", marginBottom: 4,
                  }}
                >
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <span style={{ fontWeight: 700, fontSize: 16, color: "#0D1A16" }}>{item.title}</span>
                    <span style={{ color: "#0D5C47", fontSize: 20, fontWeight: 300 }}>{activeWhy === i ? "−" : "+"}</span>
                  </div>
                  {activeWhy === i && (
                    <p style={{ fontSize: 14, color: "#5A6A64", lineHeight: 1.65, marginTop: 12, marginBottom: 0 }}>{item.body}</p>
                  )}
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* CTA BANNER */}
      <section style={{
        background: "#0D1A16", padding: "80px 6vw", textAlign: "center",
      }}>
        <FadeIn>
          <p style={{ fontSize: 12, fontWeight: 700, letterSpacing: "0.1em", color: "#7EDAB8", textTransform: "uppercase", marginBottom: 16 }}>Ready to start?</p>
          <h2 style={{ fontSize: "clamp(28px, 4vw, 52px)", fontWeight: 800, color: "#fff", letterSpacing: "-0.03em", marginBottom: 20, lineHeight: 1.1 }}>
            Your assessment starts<br />the conversation — not a commitment.
          </h2>
          <p style={{ fontSize: 17, color: "#8AAAA0", maxWidth: 500, margin: "0 auto 40px", lineHeight: 1.65 }}>
            Walk in, get assessed by a doctor, and leave knowing exactly what would help — with zero pressure to buy anything.
          </p>
          <div style={{ display: "flex", gap: 14, justifyContent: "center", flexWrap: "wrap", flexDirection: isMobile ? "column" : "row", alignItems: "center" }}>
            <a href="#book" style={{
              background: "#0D5C47", color: "#fff", padding: "16px 36px",
              borderRadius: 10, fontSize: 16, fontWeight: 700, textDecoration: "none",
              boxShadow: "0 4px 24px rgba(13,92,71,0.4)",
            }}>
              Book Free Assessment
            </a>
            <a href="#" style={{
              background: "transparent", color: "#7EDAB8", padding: "16px 28px",
              borderRadius: 10, fontSize: 16, fontWeight: 600, textDecoration: "none",
              border: "1.5px solid #2A4A40",
            }}>
              Chat with a Doctor
            </a>
          </div>
        </FadeIn>
      </section>

      {/* FOOTER */}
      <footer style={{ background: "#0A120F", padding: "48px 6vw", color: "#5A7A70" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto", display: "flex", justifyContent: "space-between", alignItems: isMobile ? "flex-start" : "center", flexDirection: isMobile ? "column" : "row", gap: 24 }}>
          <div>
            <div style={{ fontWeight: 800, fontSize: 16, color: "#7EDAB8", marginBottom: 6 }}>NEXUS CLINIC</div>
            <div style={{ fontSize: 13 }}>MOH-registered · Kuala Lumpur, Malaysia</div>
          </div>
          <div style={{ display: "flex", gap: 28, flexWrap: "wrap" }}>
            {["Treatments", "Weight Loss", "Our Doctors", "Blog", "Privacy Policy"].map(l => (
              <a key={l} href="#" style={{ fontSize: 13, color: "#5A7A70", textDecoration: "none" }}>{l}</a>
            ))}
          </div>
          <div style={{ fontSize: 12 }}>© 2025 Nexus Clinic. All rights reserved.</div>
        </div>
      </footer>
    </div>
  );
}