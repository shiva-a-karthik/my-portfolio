import Image from "next/image";
import Link from "next/link";
import SocialLinks from "@/components/SocialLinks";
import { getFeaturedProject } from "@/data/projects";

export const metadata = {
  title: "Shiva A Karthik | Developer Portfolio",
  description:
    "MCA student at CHRIST University with professional experience in performance engineering at Accenture. Currently building expertise in full-stack development and modern software engineering.",
};

export default function HomePage() {
  const featured = getFeaturedProject();

  return (
    <>
      {/* ─── HERO ────────────────────────────────────── */}
      <section
        className="dot-grid"
        style={{
          minHeight: "calc(100vh - 64px)",
          display: "flex",
          alignItems: "center",
          position: "relative",
          overflow: "hidden",
        }}
      >
        {/* Radial glow background */}
        <div
          style={{
            position: "absolute",
            top: "20%",
            right: "10%",
            width: "500px",
            height: "500px",
            background: "radial-gradient(circle, rgba(249,115,22,0.08) 0%, transparent 70%)",
            pointerEvents: "none",
          }}
        />

        <div className="container-custom" style={{ paddingTop: "4rem", paddingBottom: "4rem" }}>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr auto",
              gap: "4rem",
              alignItems: "center",
            }}
            className="hero-grid"
          >
            {/* Text */}
            <div>
              {/* Label */}
              <div
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "0.5rem",
                  background: "var(--accent-dim)",
                  border: "1px solid rgba(249,115,22,0.25)",
                  borderRadius: "100px",
                  padding: "0.3rem 0.875rem",
                  marginBottom: "1.75rem",
                }}
              >
                <span
                  style={{
                    width: "7px",
                    height: "7px",
                    borderRadius: "50%",
                    background: "var(--accent)",
                    animation: "glowPulse 2s ease-in-out infinite",
                  }}
                />
                <span
                  style={{
                    fontFamily: "var(--font-mono)",
                    fontSize: "0.72rem",
                    fontWeight: 500,
                    color: "var(--accent)",
                    letterSpacing: "0.06em",
                  }}
                >
                  Available for opportunities
                </span>
              </div>

              {/* Greeting */}
              <p
                style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: "1rem",
                  color: "var(--text-secondary)",
                  marginBottom: "0.5rem",
                }}
              >
                Hi, I&apos;m
              </p>

              {/* Name */}
              <h1
                style={{
                  fontSize: "clamp(2.5rem, 7vw, 5rem)",
                  fontWeight: 800,
                  letterSpacing: "-0.03em",
                  lineHeight: 1.05,
                  color: "var(--text-primary)",
                  marginBottom: "0.75rem",
                }}
              >
                Shiva A{" "}
                <span className="text-gradient">Karthik</span>
              </h1>

              {/* Tagline */}
              <h2
                style={{
                  fontSize: "clamp(1rem, 2.5vw, 1.375rem)",
                  fontWeight: 500,
                  color: "var(--text-secondary)",
                  letterSpacing: "-0.01em",
                  marginBottom: "1.5rem",
                  lineHeight: 1.4,
                }}
              >
                MCA Student &bull; Aspiring Software Developer
              </h2>

              {/* Description */}
              <p
                style={{
                  maxWidth: "520px",
                  fontSize: "1rem",
                  color: "var(--text-secondary)",
                  lineHeight: 1.75,
                  marginBottom: "2rem",
                }}
              >
                MCA student at CHRIST University, Bengaluru — turning curiosity into practical projects while continuously building skills in software development.
              </p>

              {/* Location chip */}
              <div
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "0.5rem",
                  marginBottom: "2.5rem",
                  padding: "0.5rem 0.875rem",
                  borderRadius: "8px",
                  border: "1px solid var(--border)",
                  background: "var(--bg-card)",
                }}
              >
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="var(--accent)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
                <span
                  style={{
                    fontFamily: "var(--font-mono)",
                    fontSize: "0.75rem",
                    color: "var(--text-muted)",
                  }}
                >
                  Bengaluru, India
                </span>
              </div>

              {/* CTAs */}
              <div style={{ display: "flex", gap: "0.875rem", flexWrap: "wrap", marginBottom: "2.5rem" }}>
                <Link href="/projects" className="btn-primary">
                  View My Work
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <line x1="5" y1="12" x2="19" y2="12" />
                    <polyline points="12 5 19 12 12 19" />
                  </svg>
                </Link>
                <Link href="/contact" className="btn-secondary">
                  Get In Touch
                </Link>
              </div>

              {/* Social — client component */}
              <SocialLinks />
            </div>

            {/* Profile Image */}
            <div
              style={{
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
              }}
              className="hero-image"
            >
              <div className="profile-wrapper">
                {/* Glow ring */}
                <div
                  style={{
                    position: "absolute",
                    inset: "-10px",
                    borderRadius: "50%",
                    background: "conic-gradient(from 0deg, transparent 40%, rgba(249,115,22,0.6) 70%, transparent 100%)",
                    animation: "spin 8s linear infinite",
                    zIndex: 0,
                  }}
                />
                {/* Blur layer */}
                <div
                  style={{
                    position: "absolute",
                    inset: "-10px",
                    borderRadius: "50%",
                    background: "conic-gradient(from 0deg, transparent 40%, rgba(249,115,22,0.3) 70%, transparent 100%)",
                    animation: "spin 8s linear infinite",
                    filter: "blur(8px)",
                    zIndex: 0,
                  }}
                />
                <Image
                  src="/images/profile.jpg"
                  alt="Shiva A Karthik"
                  width={280}
                  height={280}
                  className="profile-img"
                  style={{
                    width: "clamp(200px, 25vw, 280px)",
                    height: "clamp(200px, 25vw, 280px)",
                    zIndex: 1,
                    position: "relative",
                  }}
                  priority
                />
              </div>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div
          style={{
            position: "absolute",
            bottom: "2rem",
            left: "50%",
            transform: "translateX(-50%)",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: "0.5rem",
          }}
        >
          <span style={{ fontSize: "0.7rem", fontFamily: "var(--font-mono)", color: "var(--text-muted)", letterSpacing: "0.08em" }}>scroll</span>
          <div
            style={{
              width: "1px",
              height: "40px",
              background: "linear-gradient(to bottom, var(--accent), transparent)",
            }}
          />
        </div>
      </section>

      {/* ─── ABOUT PREVIEW ─────────────────────────── */}
      <section className="section-padding" style={{ borderTop: "1px solid var(--border-subtle)" }}>
        <div className="container-custom">
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: "4rem",
              alignItems: "center",
            }}
            className="two-col-grid"
          >
            <div>
              <p style={{ fontFamily: "var(--font-mono)", fontSize: "0.72rem", color: "var(--accent)", letterSpacing: "0.12em", textTransform: "uppercase", marginBottom: "1rem" }}>
                About Me
              </p>
              <h2 style={{ fontSize: "clamp(1.5rem, 3vw, 2.25rem)", fontWeight: 800, letterSpacing: "-0.02em", marginBottom: "1.25rem", color: "var(--text-primary)" }}>
                Building software and growing as a developer
              </h2>
              <p style={{ color: "var(--text-secondary)", lineHeight: 1.75, marginBottom: "1rem" }}>
                I&apos;m an MCA student at CHRIST (Deemed to be University), Bengaluru,
                with a BSc in Computer Science and hands-on experience building full-stack
                applications using React, Next.js, Node.js, and MongoDB.
              </p>
              <p style={{ color: "var(--text-secondary)", lineHeight: 1.75, marginBottom: "2rem" }}>
                I also bring professional experience from Accenture, which has sharpened
                how I think about code quality and reliability. Right now I&apos;m focused on
                building real projects and expanding my skills in modern software engineering.
              </p>
              <Link href="/about" className="btn-secondary">
                Read More About Me
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="5" y1="12" x2="19" y2="12" />
                  <polyline points="12 5 19 12 12 19" />
                </svg>
              </Link>
            </div>

            {/* Stats */}
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: "1rem",
              }}
            >
              {[
                { value: "1+", label: "Years at Accenture" },
                { value: "2", label: "Major Projects" },
                { value: "BSc", label: "Computer Science" },
                { value: "MCA", label: "In Progress" },
              ].map(({ value, label }) => (
                <div
                  key={label}
                  className="card"
                  style={{ padding: "1.75rem", textAlign: "center" }}
                >
                  <p
                    style={{
                      fontSize: "2rem",
                      fontWeight: 800,
                      color: "var(--accent)",
                      letterSpacing: "-0.03em",
                      fontFamily: "var(--font-mono)",
                    }}
                  >
                    {value}
                  </p>
                  <p style={{ fontSize: "0.78rem", color: "var(--text-muted)", marginTop: "0.25rem" }}>
                    {label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ─── FEATURED PROJECT ──────────────────────── */}
      {featured && (
        <section className="section-padding" style={{ borderTop: "1px solid var(--border-subtle)", background: "var(--bg-secondary)" }}>
          <div className="container-custom">
            <p style={{ fontFamily: "var(--font-mono)", fontSize: "0.72rem", color: "var(--accent)", letterSpacing: "0.12em", textTransform: "uppercase", marginBottom: "1rem" }}>
              Featured Project
            </p>
            <div className="card" style={{ padding: "2.5rem", position: "relative", overflow: "hidden" }}>
              <div
                style={{
                  position: "absolute",
                  top: 0,
                  right: 0,
                  width: "300px",
                  height: "300px",
                  background: "radial-gradient(circle at 100% 0%, rgba(249,115,22,0.06) 0%, transparent 70%)",
                  pointerEvents: "none",
                }}
              />
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "1fr auto",
                  gap: "2rem",
                  alignItems: "flex-start",
                }}
                className="featured-grid"
              >
                <div>
                  <div style={{ display: "flex", gap: "0.5rem", marginBottom: "1rem", flexWrap: "wrap" }}>
                    <span
                      style={{
                        fontFamily: "var(--font-mono)",
                        fontSize: "0.65rem",
                        fontWeight: 600,
                        letterSpacing: "0.08em",
                        padding: "0.2rem 0.6rem",
                        borderRadius: "4px",
                        background: "var(--accent-dim)",
                        color: "var(--accent)",
                        border: "1px solid rgba(249,115,22,0.3)",
                        textTransform: "uppercase",
                      }}
                    >
                      Featured
                    </span>
                    <span className="tag-neutral tag">{featured.category}</span>
                  </div>
                  <h2 style={{ fontSize: "clamp(1.5rem, 3vw, 2rem)", fontWeight: 800, letterSpacing: "-0.02em", color: "var(--text-primary)", marginBottom: "0.375rem" }}>
                    {featured.title}
                  </h2>
                  <p style={{ fontSize: "0.9rem", color: "var(--accent)", fontFamily: "var(--font-mono)", fontWeight: 500, marginBottom: "1rem" }}>
                    {featured.tagline}
                  </p>
                  <p style={{ color: "var(--text-secondary)", lineHeight: 1.75, marginBottom: "1.5rem", maxWidth: "560px" }}>
                    {featured.description}
                  </p>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: "0.4rem", marginBottom: "1.75rem" }}>
                    {featured.tags.map((t) => (
                      <span key={t} className="tag">{t}</span>
                    ))}
                  </div>
                  <Link href={`/projects/${featured.id}`} className="btn-primary">
                    View Project
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <line x1="5" y1="12" x2="19" y2="12" />
                      <polyline points="12 5 19 12 12 19" />
                    </svg>
                  </Link>
                </div>

                <div style={{ textAlign: "right" }}>
                  <p style={{ fontFamily: "var(--font-mono)", fontSize: "0.72rem", color: "var(--text-muted)", letterSpacing: "0.06em" }}>
                    {featured.date}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* ─── QUICK SKILLS STRIP ────────────────────── */}
      <section className="section-padding" style={{ borderTop: "1px solid var(--border-subtle)" }}>
        <div className="container-custom">
          <div style={{ textAlign: "center", marginBottom: "3rem" }}>
            <p style={{ fontFamily: "var(--font-mono)", fontSize: "0.72rem", color: "var(--accent)", letterSpacing: "0.12em", textTransform: "uppercase", marginBottom: "0.75rem" }}>
              Tech Stack
            </p>
            <h2 style={{ fontSize: "clamp(1.5rem, 3vw, 2rem)", fontWeight: 800, letterSpacing: "-0.02em", color: "var(--text-primary)" }}>
              What I work with
            </h2>
          </div>

          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: "0.625rem",
              justifyContent: "center",
            }}
          >
            {[
              "JMeter", "Dynatrace", "Splunk",
              "React", "Next.js", "Node.js", "Express",
              "MongoDB", "Oracle SQL",
              "Python", "Java", "JavaScript",
              "Git", "GitHub",
            ].map((tech) => (
              <span key={tech} className="skill-item" style={{ cursor: "default" }}>
                {tech}
              </span>
            ))}
          </div>

          <div style={{ textAlign: "center", marginTop: "2.5rem" }}>
            <Link href="/skills" className="btn-secondary">
              View All Skills
            </Link>
          </div>
        </div>
      </section>

      {/* ─── CTA STRIP ─────────────────────────────── */}
      <section
        style={{
          borderTop: "1px solid var(--border-subtle)",
          padding: "6rem 0",
          background: "var(--bg-secondary)",
          textAlign: "center",
          position: "relative",
          overflow: "hidden",
        }}
      >
        {/* Background glow */}
        <div
          style={{
            position: "absolute",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            width: "600px",
            height: "300px",
            background: "radial-gradient(ellipse, rgba(249,115,22,0.06) 0%, transparent 70%)",
            pointerEvents: "none",
          }}
        />
        <div className="container-custom" style={{ position: "relative" }}>
          <p style={{ fontFamily: "var(--font-mono)", fontSize: "0.72rem", color: "var(--accent)", letterSpacing: "0.12em", textTransform: "uppercase", marginBottom: "1.25rem" }}>
            Let&apos;s work together
          </p>
          <h2 style={{ fontSize: "clamp(1.75rem, 4vw, 2.75rem)", fontWeight: 800, letterSpacing: "-0.025em", color: "var(--text-primary)", marginBottom: "1.25rem", lineHeight: 1.15 }}>
            Interested in working<br />
            <span className="text-gradient">together?</span>
          </h2>
          <p style={{ color: "var(--text-secondary)", maxWidth: "440px", margin: "0 auto 2.5rem", lineHeight: 1.75, fontSize: "0.95rem" }}>
            I&apos;m actively looking for software development internships and graduate roles. If you have an opportunity or just want to connect, I&apos;d love to hear from you.
          </p>
          <Link href="/contact" className="btn-primary" style={{ fontSize: "0.9375rem", padding: "0.875rem 2.25rem" }}>
            Get In Touch
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <line x1="5" y1="12" x2="19" y2="12" />
              <polyline points="12 5 19 12 12 19" />
            </svg>
          </Link>
        </div>
      </section>

      {/* Responsive overrides */}
      <style>{`
        @media (max-width: 900px) {
          .hero-grid { grid-template-columns: 1fr !important; gap: 2.5rem !important; }
          .hero-image { order: -1; }
          .two-col-grid { grid-template-columns: 1fr !important; gap: 2.5rem !important; }
          .featured-grid { grid-template-columns: 1fr !important; }
        }
        @media (max-width: 600px) {
          .hero-grid { text-align: center; }
          .hero-image { justify-content: center; }
        }
      `}</style>
    </>
  );
}
