import ExperienceCard from "@/components/ExperienceCard";
import SectionHeading from "@/components/SectionHeading";

export const metadata = {
  title: "Experience | Shiva A Karthik",
  description: "Work experience at Accenture as a Packaged App Development Associate — performance testing and analysis.",
};

const experiences = [
  {
    company: "Accenture",
    role: "Packaged App Development Associate",
    location: "Bengaluru, India",
    period: "September 2024 – December 2025",
    description:
      "Worked within a cross-functional Agile team focused on enterprise application performance. My role involved the full lifecycle of performance testing — from planning and scripting to execution, monitoring, analysis, and reporting — for large-scale enterprise applications.",
    responsibilities: [
      "Designed and executed performance tests using Apache JMeter and BlazeMeter for enterprise-scale applications.",
      "Performed load, stress, endurance, and ramp-up testing to validate application behaviour under varying conditions.",
      "Monitored real-time application performance using Dynatrace and Splunk dashboards.",
      "Analysed performance metrics and logs to identify bottlenecks and assist with root cause analysis.",
      "Collaborated with developers, QA engineers, and DevOps teams during Agile sprint cycles.",
      "Prepared performance reports and recommendations to support application scalability and release readiness decisions.",
    ],
    tools: ["Apache JMeter", "BlazeMeter", "Dynatrace", "Splunk"],
  },
];

export default function ExperiencePage() {
  return (
    <>
      {/* Page Header */}
      <section
        style={{
          padding: "5rem 0 3rem",
          borderBottom: "1px solid var(--border-subtle)",
          background: "var(--bg-secondary)",
        }}
      >
        <div className="container-custom">
          <p style={{ fontFamily: "var(--font-mono)", fontSize: "0.72rem", color: "var(--accent)", letterSpacing: "0.12em", textTransform: "uppercase", marginBottom: "0.75rem" }}>
            / experience
          </p>
          <h1 style={{ fontSize: "clamp(2rem, 5vw, 3.5rem)", fontWeight: 800, letterSpacing: "-0.03em", color: "var(--text-primary)", marginBottom: "1rem" }}>
            Work Experience
          </h1>
          <p style={{ maxWidth: "520px", color: "var(--text-secondary)", fontSize: "1rem", lineHeight: 1.75 }}>
            A look at my professional background and the roles that have shaped how I approach software development.
          </p>
        </div>
      </section>

      {/* Experience */}
      <section className="section-padding">
        <div className="container-custom" style={{ maxWidth: "860px" }}>
          <SectionHeading label="Professional" title="Where I've Worked" />
          <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
            {experiences.map((exp, i) => (
              <ExperienceCard key={i} experience={exp} />
            ))}
          </div>
        </div>
      </section>

      {/* What I Learned */}
      <section className="section-padding" style={{ borderTop: "1px solid var(--border-subtle)", background: "var(--bg-secondary)" }}>
        <div className="container-custom" style={{ maxWidth: "860px" }}>
          <SectionHeading
            label="Takeaways"
            title="What I took away from Accenture"
          />
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))",
              gap: "1rem",
            }}
          >
            {[
              {
                title: "Enterprise-grade thinking",
                desc: "Working with large-scale applications taught me how to think about software in terms of reliability, scalability, and real-world load — not just functionality.",
              },
              {
                title: "Data-driven debugging",
                desc: "Using Dynatrace and Splunk daily honed my ability to trace issues through metrics and logs, building strong analytical and problem-solving instincts.",
              },
              {
                title: "Agile collaboration",
                desc: "Working in Agile sprints with developers, QA, and DevOps gave me practical experience in how professional software teams operate.",
              },
              {
                title: "Performance-first mindset",
                desc: "This role fundamentally shaped how I think about code — a feature isn't done until it performs correctly under real conditions.",
              },
            ].map(({ title, desc }) => (
              <div key={title} className="card" style={{ padding: "1.5rem" }}>
                <div
                  style={{
                    width: "8px",
                    height: "8px",
                    borderRadius: "50%",
                    background: "var(--accent)",
                    marginBottom: "0.875rem",
                    boxShadow: "0 0 8px var(--accent-glow)",
                  }}
                />
                <h3 style={{ fontSize: "0.95rem", fontWeight: 700, color: "var(--text-primary)", marginBottom: "0.5rem" }}>
                  {title}
                </h3>
                <p style={{ fontSize: "0.85rem", color: "var(--text-secondary)", lineHeight: 1.7 }}>
                  {desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
