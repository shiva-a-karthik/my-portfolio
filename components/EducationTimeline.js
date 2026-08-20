export default function EducationTimeline({ items }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
      {items.map((item, index) => (
        <div
          key={index}
          style={{
            display: "flex",
            gap: "1.25rem",
          }}
        >
          {/* Timeline */}
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              flexShrink: 0,
            }}
          >
            <div
              style={{
                width: "12px",
                height: "12px",
                borderRadius: "50%",
                background: index === 0 ? "var(--accent)" : "var(--border)",
                border: `2px solid ${index === 0 ? "var(--accent)" : "var(--border)"}`,
                boxShadow: index === 0 ? "0 0 10px var(--accent-glow)" : "none",
                flexShrink: 0,
                marginTop: "0.4rem",
              }}
            />
            {index < items.length - 1 && (
              <div
                style={{
                  width: "1px",
                  flex: 1,
                  background: "var(--border-subtle)",
                  marginTop: "0.5rem",
                  minHeight: "2rem",
                }}
              />
            )}
          </div>

          {/* Card */}
          <div
            className="card"
            style={{
              padding: "1.25rem 1.5rem",
              flex: 1,
              marginBottom: "0",
            }}
          >
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                justifyContent: "space-between",
                alignItems: "flex-start",
                gap: "0.5rem",
                marginBottom: "0.5rem",
              }}
            >
              <div>
                <h3
                  style={{
                    fontSize: "1rem",
                    fontWeight: 700,
                    color: "var(--text-primary)",
                    marginBottom: "0.15rem",
                  }}
                >
                  {item.degree}
                </h3>
                <p
                  style={{
                    fontSize: "0.875rem",
                    color: "var(--accent)",
                    fontWeight: 500,
                  }}
                >
                  {item.institution}
                </p>
              </div>
              <span
                style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: "0.72rem",
                  color: "var(--text-secondary)",
                  background: "var(--bg-card-hover)",
                  border: "1px solid var(--border)",
                  padding: "0.2rem 0.6rem",
                  borderRadius: "4px",
                  whiteSpace: "nowrap",
                }}
              >
                {item.period}
              </span>
            </div>

            <p style={{ fontSize: "0.8rem", color: "var(--text-muted)", marginBottom: "0.25rem" }}>
              {item.location}
            </p>

            {item.grade && (
              <p
                style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: "0.8rem",
                  color: "var(--text-secondary)",
                  marginTop: "0.4rem",
                }}
              >
                {item.grade}
              </p>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}
