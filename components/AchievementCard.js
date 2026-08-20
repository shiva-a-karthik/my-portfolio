export default function AchievementCard({ achievement }) {
  const { title, subtitle, date, org, description, tags } = achievement;

  return (
    <div
      className="card"
      style={{
        padding: "1.75rem",
        display: "flex",
        gap: "1.25rem",
        alignItems: "flex-start",
      }}
    >
      {/* Icon */}
      <div
        style={{
          width: "44px",
          height: "44px",
          borderRadius: "10px",
          background: "var(--accent-dim)",
          border: "1px solid rgba(249,115,22,0.25)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          flexShrink: 0,
        }}
      >
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="var(--accent)"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" />
        </svg>
      </div>

      {/* Content */}
      <div style={{ flex: 1 }}>
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "space-between",
            alignItems: "flex-start",
            gap: "0.5rem",
            marginBottom: "0.375rem",
          }}
        >
          <div>
            <h3
              style={{
                fontSize: "1.05rem",
                fontWeight: 700,
                color: "var(--text-primary)",
                marginBottom: "0.15rem",
              }}
            >
              {title}
            </h3>
            {subtitle && (
              <p style={{ fontSize: "0.85rem", color: "var(--accent)", fontWeight: 500 }}>
                {subtitle}
              </p>
            )}
          </div>
          {date && (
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
              {date}
            </span>
          )}
        </div>

        {org && (
          <p style={{ fontSize: "0.8rem", color: "var(--text-muted)", marginBottom: "0.625rem" }}>
            {org}
          </p>
        )}

        {description && (
          <p style={{ fontSize: "0.875rem", color: "var(--text-secondary)", lineHeight: 1.7 }}>
            {description}
          </p>
        )}

        {tags && tags.length > 0 && (
          <div style={{ display: "flex", flexWrap: "wrap", gap: "0.4rem", marginTop: "0.875rem" }}>
            {tags.map((tag) => (
              <span key={tag} className="tag-neutral tag">
                {tag}
              </span>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
