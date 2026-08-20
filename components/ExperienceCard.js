export default function ExperienceCard({ experience }) {
  const {
    company,
    role,
    location,
    period,
    description,
    responsibilities,
    tools,
  } = experience;

  return (
    <div className="card" style={{ padding: "2rem", overflow: "hidden", position: "relative" }}>
      {/* Accent line */}
      <div
        style={{
          position: "absolute",
          left: 0,
          top: 0,
          bottom: 0,
          width: "3px",
          background: "linear-gradient(to bottom, var(--accent), transparent)",
          borderRadius: "0 0 0 12px",
        }}
      />

      <div style={{ paddingLeft: "0.5rem" }}>
        {/* Header */}
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "space-between",
            alignItems: "flex-start",
            gap: "0.75rem",
            marginBottom: "0.25rem",
          }}
        >
          <div>
            <h3
              style={{
                fontSize: "1.2rem",
                fontWeight: 700,
                color: "var(--text-primary)",
                marginBottom: "0.2rem",
              }}
            >
              {role}
            </h3>
            <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", flexWrap: "wrap" }}>
              <span
                style={{
                  fontSize: "0.95rem",
                  fontWeight: 600,
                  color: "var(--accent)",
                }}
              >
                {company}
              </span>
              <span style={{ color: "var(--text-muted)", fontSize: "0.8rem" }}>·</span>
              <span style={{ fontSize: "0.8rem", color: "var(--text-muted)" }}>{location}</span>
            </div>
          </div>
          <span
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: "0.75rem",
              color: "var(--text-secondary)",
              background: "var(--bg-card-hover)",
              border: "1px solid var(--border)",
              borderRadius: "4px",
              padding: "0.3rem 0.75rem",
              whiteSpace: "nowrap",
            }}
          >
            {period}
          </span>
        </div>

        {/* Description */}
        {description && (
          <p style={{ fontSize: "0.875rem", color: "var(--text-secondary)", margin: "1rem 0", lineHeight: 1.7 }}>
            {description}
          </p>
        )}

        {/* Responsibilities */}
        {responsibilities && responsibilities.length > 0 && (
          <div style={{ marginTop: "1.25rem" }}>
            <p
              style={{
                fontSize: "0.7rem",
                fontFamily: "var(--font-mono)",
                color: "var(--text-muted)",
                letterSpacing: "0.08em",
                textTransform: "uppercase",
                marginBottom: "0.75rem",
              }}
            >
              Key Responsibilities
            </p>
            <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "0.5rem" }}>
              {responsibilities.map((item, i) => (
                <li
                  key={i}
                  style={{
                    display: "flex",
                    gap: "0.625rem",
                    fontSize: "0.875rem",
                    color: "var(--text-secondary)",
                    lineHeight: 1.6,
                  }}
                >
                  <span style={{ color: "var(--accent)", marginTop: "0.25rem", flexShrink: 0 }}>›</span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Tools */}
        {tools && tools.length > 0 && (
          <div style={{ marginTop: "1.5rem" }}>
            <p
              style={{
                fontSize: "0.7rem",
                fontFamily: "var(--font-mono)",
                color: "var(--text-muted)",
                letterSpacing: "0.08em",
                textTransform: "uppercase",
                marginBottom: "0.75rem",
              }}
            >
              Tools & Technologies
            </p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem" }}>
              {tools.map((tool) => (
                <span key={tool} className="tag">
                  {tool}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
