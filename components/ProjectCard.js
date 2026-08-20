import Link from "next/link";

export default function ProjectCard({ project }) {
  const { id, title, tagline, description, tags, featured, date } = project;

  return (
    <div
      className="card"
      style={{
        padding: "1.75rem",
        display: "flex",
        flexDirection: "column",
        gap: "1rem",
        height: "100%",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Featured badge */}
      {featured && (
        <div
          style={{
            position: "absolute",
            top: "1rem",
            right: "1rem",
            background: "var(--accent-dim)",
            border: "1px solid rgba(249,115,22,0.3)",
            color: "var(--accent)",
            fontFamily: "var(--font-mono)",
            fontSize: "0.65rem",
            fontWeight: 600,
            letterSpacing: "0.08em",
            padding: "0.2rem 0.6rem",
            borderRadius: "4px",
            textTransform: "uppercase",
          }}
        >
          Featured
        </div>
      )}

      {/* Header */}
      <div>
        <p
          style={{
            fontFamily: "var(--font-mono)",
            fontSize: "0.7rem",
            color: "var(--text-muted)",
            marginBottom: "0.4rem",
            letterSpacing: "0.05em",
          }}
        >
          {date}
        </p>
        <h3
          style={{
            fontSize: "1.2rem",
            fontWeight: 700,
            color: "var(--text-primary)",
            marginBottom: "0.25rem",
            lineHeight: 1.3,
          }}
        >
          {title}
        </h3>
        <p
          style={{
            fontSize: "0.8rem",
            color: "var(--accent)",
            fontWeight: 500,
            fontFamily: "var(--font-mono)",
          }}
        >
          {tagline}
        </p>
      </div>

      {/* Description */}
      <p
        className="line-clamp-3"
        style={{ fontSize: "0.875rem", color: "var(--text-secondary)", lineHeight: 1.65 }}
      >
        {description}
      </p>

      {/* Tags */}
      <div style={{ display: "flex", flexWrap: "wrap", gap: "0.4rem", marginTop: "auto" }}>
        {tags.slice(0, 5).map((tag) => (
          <span key={tag} className="tag">
            {tag}
          </span>
        ))}
        {tags.length > 5 && (
          <span className="tag-neutral tag">+{tags.length - 5}</span>
        )}
      </div>

      {/* Actions */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "0.75rem",
          paddingTop: "0.75rem",
          borderTop: "1px solid var(--border-subtle)",
        }}
      >
        {id === "ecopilot" ? (
          <a href="https://github.com/shiva-a-karthik/EcoPilot-Application" target="_blank" rel="noopener noreferrer" className="btn-primary" style={{ flex: 1, justifyContent: "center", fontSize: "0.8125rem", padding: "0.6rem 1rem" }}>
            View Details
          </a>
        ) : id === "resq" ? (
          <button type="button" className="btn-primary" style={{ flex: 1, justifyContent: "center", fontSize: "0.8125rem", padding: "0.6rem 1rem", cursor: "default" }} onClick={(e) => e.preventDefault()}>
            View Details
          </button>
        ) : (
          <Link href={`/projects/${id}`} className="btn-primary" style={{ flex: 1, justifyContent: "center", fontSize: "0.8125rem", padding: "0.6rem 1rem" }}>
            View Details
          </Link>
        )}
        {project.github && (
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary"
            style={{ padding: "0.6rem 1rem", fontSize: "0.8125rem" }}
            aria-label="GitHub repository"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0 1 12 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z" />
            </svg>
          </a>
        )}
      </div>
    </div>
  );
}
