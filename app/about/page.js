import SectionHeading from "@/components/SectionHeading";
import EducationTimeline from "@/components/EducationTimeline";

export const metadata = {
  title: "About | Shiva A Karthik",
  description: "Learn more about Shiva A Karthik — MCA student and aspiring software developer with a keen interest in AI.",
};

const education = [
  {
    degree: "Master of Computer Applications (MCA)",
    institution: "CHRIST (Deemed to be University)",
    location: "Bengaluru, India",
    period: "May 2026 – Present",
    grade: null,
  },
  {
    degree: "Bachelor of Science, Computer Science",
    institution: "St. Joseph's College (Autonomous), Devagiri",
    location: "Calicut, Kerala",
    period: "September 2021 – April 2024",
    grade: "CGPA: 7.467",
  },
  {
    degree: "Higher Secondary, Computer Science",
    institution: "GVHSS Madappally",
    location: "Kozhikode, Kerala",
    period: "July 2019 – July 2021",
    grade: "Grade: 96.5%",
  },
];

const journey = [
  { year: "2019", title: "Higher Secondary", desc: "Completed Class 10, pursued Computer Science stream at GVHSS Madappally." },
  { year: "2021", title: "BSc Computer Science Begins", desc: "Joined St. Joseph's College, Devagiri for BSc Computer Science." },
  { year: "2024", title: "BSc Computer Science Completed", desc: "Graduated with a CGPA of 7.467. Built ResQ — a first aid assistant app — as the final year project." },
  { year: "2024", title: "Joined Accenture", desc: "Started as a Packaged App Development Associate in Bengaluru, working in performance testing and analysis." },
  { year: "2025", title: "Completed at Accenture", desc: "Completed over a year of professional experience working with JMeter, Dynatrace, Splunk, and enterprise-scale performance workflows." },
  { year: "2026", title: "Started MCA at CHRIST University", desc: "Enrolled in the Master of Computer Applications programme, exploring AI technologies and growing as an aspiring software developer." },
];

export default function AboutPage() {
  return (
    <>
      {/* ─── PAGE HEADER ───────────────────────────── */}
      <section
        style={{
          padding: "5rem 0 3rem",
          borderBottom: "1px solid var(--border-subtle)",
          background: "var(--bg-secondary)",
        }}
      >
        <div className="container-custom">
          <p style={{ fontFamily: "var(--font-mono)", fontSize: "0.72rem", color: "var(--accent)", letterSpacing: "0.12em", textTransform: "uppercase", marginBottom: "0.75rem" }}>
            / about
          </p>
          <h1 style={{ fontSize: "clamp(2rem, 5vw, 3.5rem)", fontWeight: 800, letterSpacing: "-0.03em", color: "var(--text-primary)", marginBottom: "1rem" }}>
            About Me
          </h1>
          <p style={{ maxWidth: "560px", color: "var(--text-secondary)", fontSize: "1rem", lineHeight: 1.75 }}>
            A brief look at who I am, where I&apos;ve been, and what I&apos;m working towards.
          </p>
        </div>
      </section>

      {/* ─── ABOUT ME ──────────────────────────────── */}
      <section className="section-padding">
        <div className="container-custom">
          <div
            style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "4rem", alignItems: "flex-start" }}
            className="about-grid"
          >
            <div>
              <SectionHeading label="Who I Am" title="Learning to build. Driven to become a better developer." />
              <p style={{ color: "var(--text-secondary)", lineHeight: 1.8, marginBottom: "1.25rem" }}>
                I&apos;m Shiva A Karthik — an MCA student at CHRIST (Deemed to be University), Bengaluru,
                with a background that blends enterprise performance engineering and hands-on software development.
              </p>
              <p style={{ color: "var(--text-secondary)", lineHeight: 1.8, marginBottom: "1.25rem" }}>
                Before starting my MCA, I worked at Accenture as a Packaged App Development Associate, where I
                spent over a year designing and executing performance tests, monitoring enterprise applications,
                and collaborating with cross-functional teams in Agile environments. Tools like Apache JMeter,
                BlazeMeter, Dynatrace, and Splunk became part of my day-to-day workflow.
              </p>
              <p style={{ color: "var(--text-secondary)", lineHeight: 1.8, marginBottom: "1.25rem" }}>
                That experience shaped how I think about software — not just whether it works, but how well it
                performs under real conditions. Now, I&apos;m applying that perspective to full-stack development:
                building applications with React, Next.js, Node.js, and MongoDB, with a clear awareness of
                performance at every layer.
              </p>
              <p style={{ color: "var(--text-secondary)", lineHeight: 1.8 }}>
                I hold a BSc in Computer Science from St. Joseph&apos;s College, Devagiri (2021–2024), and I&apos;m
                currently expanding my skills in databases, system design, and modern web engineering.
              </p>
            </div>

            <div>
              {/* Quick facts */}
              <div className="card" style={{ padding: "2rem" }}>
                <p style={{ fontFamily: "var(--font-mono)", fontSize: "0.7rem", color: "var(--text-muted)", letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: "1.25rem" }}>
                  Quick Facts
                </p>
                {[
                  { icon: "🎓", label: "MCA @ CHRIST University, Bengaluru" },
                  { icon: "💼", label: "Ex-Accenture — Performance Testing" },
                  { icon: "📍", label: "Bengaluru, India" },
                  { icon: "🔧", label: "Building full-stack applications" },
                  { icon: "📖", label: "Continuous learner, practical builder" },
                ].map(({ icon, label }) => (
                  <div
                    key={label}
                    style={{
                      display: "flex",
                      gap: "0.875rem",
                      alignItems: "center",
                      padding: "0.75rem 0",
                      borderBottom: "1px solid var(--border-subtle)",
                      fontSize: "0.875rem",
                      color: "var(--text-secondary)",
                    }}
                  >
                    <span style={{ fontSize: "1rem" }}>{icon}</span>
                    {label}
                  </div>
                ))}
              </div>

              {/* Currently */}
              <div className="card" style={{ padding: "2rem", marginTop: "1rem" }}>
                <p style={{ fontFamily: "var(--font-mono)", fontSize: "0.7rem", color: "var(--text-muted)", letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: "1.25rem" }}>
                  Currently Exploring
                </p>
                <div style={{ display: "flex", flexWrap: "wrap", gap: "0.4rem" }}>
                  {["Full-Stack Development", "System Design", "Databases", "Modern Web Engineering", "Performance Optimisation"].map((item) => (
                    <span key={item} className="tag">{item}</span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── JOURNEY TIMELINE ──────────────────────── */}
      <section className="section-padding" style={{ borderTop: "1px solid var(--border-subtle)", background: "var(--bg-secondary)" }}>
        <div className="container-custom">
          <SectionHeading label="Timeline" title="My Journey" />
          <div className="timeline">
            {journey.map((item, i) => (
              <div key={i} style={{ position: "relative", paddingBottom: i < journey.length - 1 ? "2.5rem" : 0 }}>
                <div className="timeline-dot" />
                <div style={{ display: "flex", gap: "1.25rem", alignItems: "flex-start" }}>
                  <span
                    style={{
                      fontFamily: "var(--font-mono)",
                      fontSize: "0.75rem",
                      color: "var(--accent)",
                      fontWeight: 700,
                      minWidth: "3.5rem",
                    }}
                  >
                    {item.year}
                  </span>
                  <div>
                    <h3 style={{ fontSize: "0.95rem", fontWeight: 700, color: "var(--text-primary)", marginBottom: "0.25rem" }}>
                      {item.title}
                    </h3>
                    <p style={{ fontSize: "0.875rem", color: "var(--text-secondary)", lineHeight: 1.65 }}>
                      {item.desc}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── EDUCATION ─────────────────────────────── */}
      <section className="section-padding" style={{ borderTop: "1px solid var(--border-subtle)" }}>
        <div className="container-custom">
          <SectionHeading label="Education" title="Academic Background" />
          <EducationTimeline items={education} />
        </div>
      </section>

      <style>{`
        @media (max-width: 900px) {
          .about-grid { grid-template-columns: 1fr !important; gap: 2.5rem !important; }
        }
      `}</style>
    </>
  );
}
