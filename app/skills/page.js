import SectionHeading from "@/components/SectionHeading";

export const metadata = {
  title: "Skills | Shiva A Karthik",
  description: "Technical skills and tools: performance engineering, full-stack development, databases, and professional skills.",
};

const skillCategories = [
  {
    label: "Professional Skills",
    icon: "🧩",
    description: "Non-technical skills developed through professional experience and team collaboration.",
    skills: [
      "Problem Solving",
      "Analytical Thinking",
      "Adaptability",
      "Team Collaboration",
      "Agile / Sprint Workflows",
      "Communication",
      "Leadership",
    ],
  },
  {
    label: "Performance Engineering",
    icon: "⚡",
    description: "My primary professional expertise — tools and practices from my time at Accenture.",
    skills: [
      "Performance Testing & Analysis",
      "Apache JMeter",
      "BlazeMeter",
      "Dynatrace",
      "Splunk",
      "Load Testing",
      "Stress Testing",
      "Endurance Testing",
      "Root Cause Analysis",
    ],
  },
  {
    label: "Programming & Development",
    icon: "💻",
    description: "Languages and frameworks I've worked with across academic and project work.",
    skills: [
      "JavaScript",
      "Python",
      "Java",
      "C",
      "HTML",
      "CSS",
      "React",
      "Next.js",
      "Node.js",
      "Express",
      "Tailwind CSS",
      "Flutter",
    ],
  },
  {
    label: "Databases",
    icon: "🗄️",
    description: "Database systems used in coursework and project development.",
    skills: ["Oracle SQL", "MongoDB"],
  },
  {
    label: "Tools & Platforms",
    icon: "🔧",
    description: "Development tools and platforms I use in my daily workflow.",
    skills: ["Git", "GitHub", "VS Code"],
  },
];

export default function SkillsPage() {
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
            / skills
          </p>
          <h1 style={{ fontSize: "clamp(2rem, 5vw, 3.5rem)", fontWeight: 800, letterSpacing: "-0.03em", color: "var(--text-primary)", marginBottom: "1rem" }}>
            Skills
          </h1>
          <p style={{ maxWidth: "520px", color: "var(--text-secondary)", fontSize: "1rem", lineHeight: 1.75 }}>
            An honest overview of my technical knowledge — from enterprise performance tools to full-stack development.
          </p>
        </div>
      </section>

      {/* Skills */}
      <section className="section-padding">
        <div className="container-custom">
          <div style={{ display: "flex", flexDirection: "column", gap: "3.5rem" }}>
            {skillCategories.map((cat) => (
              <div key={cat.label}>
                {/* Category header */}
                <div style={{ display: "flex", gap: "0.875rem", alignItems: "center", marginBottom: "0.75rem" }}>
                  <span style={{ fontSize: "1.4rem" }}>{cat.icon}</span>
                  <h2 style={{ fontSize: "1.25rem", fontWeight: 700, color: "var(--text-primary)" }}>
                    {cat.label}
                  </h2>
                </div>
                <p style={{ fontSize: "0.875rem", color: "var(--text-muted)", marginBottom: "1.25rem" }}>
                  {cat.description}
                </p>

                {/* Divider */}
                <div style={{ height: "1px", background: "var(--border-subtle)", marginBottom: "1.25rem" }} />

                {/* Skills grid */}
                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))",
                    gap: "0.625rem",
                  }}
                >
                  {cat.skills.map((skill) => (
                    <div key={skill} className="skill-item">
                      <span
                        style={{
                          width: "6px",
                          height: "6px",
                          borderRadius: "50%",
                          background: "var(--accent)",
                          flexShrink: 0,
                        }}
                      />
                      <span style={{ fontSize: "0.875rem" }}>{skill}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>


    </>
  );
}
