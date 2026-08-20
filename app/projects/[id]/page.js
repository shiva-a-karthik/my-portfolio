import Link from "next/link";
import { getProjectById, projects } from "@/data/projects";
import { notFound } from "next/navigation";

export function generateStaticParams() {
  return projects.map((p) => ({ id: p.id }));
}

export function generateMetadata({ params }) {
  const project = getProjectById(params.id);
  if (!project) return { title: "Project Not Found" };
  return {
    title: `${project.title} | Shiva A Karthik`,
    description: project.description,
  };
}

export default function ProjectDetailPage({ params }) {
  const project = getProjectById(params.id);
  if (!project) notFound();

  const {
    title,
    tagline,
    date,
    tags,
    category,
    overview,
    problem,
    role,
    features,
    github,
    demo,
  } = project;

  return (
    <>
      {/* Header */}
      <section
        style={{
          padding: "5rem 0 3.5rem",
          borderBottom: "1px solid var(--border-subtle)",
          background: "var(--bg-secondary)",
          position: "relative",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: 0,
            right: 0,
            width: "400px",
            height: "400px",
            background: "radial-gradient(circle at 100% 0%, rgba(249,115,22,0.07) 0%, transparent 70%)",
            pointerEvents: "none",
          }}
        />
        <div className="container-custom">
          {/* Breadcrumb */}
          <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "1.5rem", flexWrap: "wrap" }}>
            <Link
              href="/projects"
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: "0.72rem",
                color: "var(--text-muted)",
                letterSpacing: "0.08em",
                transition: "color 0.2s",
              }}
              className="breadcrumb-link"
            >
              / projects
            </Link>
            <span style={{ color: "var(--text-muted)", fontSize: "0.72rem" }}>/</span>
            <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.72rem", color: "var(--accent)" }}>
              {project.id}
            </span>
          </div>

          <div style={{ display: "flex", gap: "0.5rem", marginBottom: "1.25rem", flexWrap: "wrap" }}>
            <span className="tag-neutral tag">{category}</span>
            <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.72rem", color: "var(--text-muted)", alignSelf: "center" }}>{date}</span>
          </div>

          <h1 style={{ fontSize: "clamp(2rem, 5vw, 3.5rem)", fontWeight: 800, letterSpacing: "-0.03em", color: "var(--text-primary)", marginBottom: "0.5rem" }}>
            {title}
          </h1>
          <p style={{ fontSize: "1rem", color: "var(--accent)", fontFamily: "var(--font-mono)", fontWeight: 500, marginBottom: "1.5rem" }}>
            {tagline}
          </p>

          {/* Actions */}
          <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap" }}>
            {github ? (
              <a href={github} target="_blank" rel="noopener noreferrer" className="btn-primary">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0 1 12 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z" />
                </svg>
                GitHub
              </a>
            ) : (
              <span
                className="btn-secondary"
                style={{ cursor: "default", opacity: 0.5 }}
                title="Repository not publicly available"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0 1 12 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z" />
                </svg>
                Private Repo
              </span>
            )}
            {demo && (
              <a href={demo} target="_blank" rel="noopener noreferrer" className="btn-secondary">
                Live Demo ↗
              </a>
            )}
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="section-padding">
        <div className="container-custom">
          <div
            style={{ display: "grid", gridTemplateColumns: "1fr 320px", gap: "3rem", alignItems: "flex-start" }}
            className="project-detail-grid"
          >
            {/* Main */}
            <div style={{ display: "flex", flexDirection: "column", gap: "2.5rem" }}>
              {/* Overview */}
              <div>
                <h2 style={{ fontSize: "1.15rem", fontWeight: 700, color: "var(--text-primary)", marginBottom: "0.875rem" }}>
                  Overview
                </h2>
                <p style={{ color: "var(--text-secondary)", lineHeight: 1.8 }}>{overview}</p>
              </div>

              {/* Problem */}
              {problem && (
                <div>
                  <h2 style={{ fontSize: "1.15rem", fontWeight: 700, color: "var(--text-primary)", marginBottom: "0.875rem" }}>
                    Problem & Motivation
                  </h2>
                  <p style={{ color: "var(--text-secondary)", lineHeight: 1.8 }}>{problem}</p>
                </div>
              )}

              {/* Features */}
              {features && features.length > 0 && (
                <div>
                  <h2 style={{ fontSize: "1.15rem", fontWeight: 700, color: "var(--text-primary)", marginBottom: "1rem" }}>
                    Key Features
                  </h2>
                  <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "0.625rem" }}>
                    {features.map((f, i) => (
                      <li
                        key={i}
                        style={{
                          display: "flex",
                          gap: "0.75rem",
                          fontSize: "0.9rem",
                          color: "var(--text-secondary)",
                          lineHeight: 1.65,
                        }}
                      >
                        <span style={{ color: "var(--accent)", fontWeight: 700, marginTop: "0.05rem", flexShrink: 0 }}>
                          ✓
                        </span>
                        {f}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Role */}
              {role && (
                <div className="card" style={{ padding: "1.5rem", borderLeft: "3px solid var(--accent)" }}>
                  <h2 style={{ fontSize: "0.9rem", fontWeight: 700, color: "var(--accent)", marginBottom: "0.625rem", fontFamily: "var(--font-mono)", letterSpacing: "0.06em", textTransform: "uppercase" }}>
                    My Role
                  </h2>
                  <p style={{ color: "var(--text-secondary)", fontSize: "0.875rem", lineHeight: 1.75 }}>{role}</p>
                </div>
              )}
            </div>

            {/* Sidebar */}
            <div style={{ position: "sticky", top: "80px" }}>
              <div className="card" style={{ padding: "1.5rem" }}>
                <p style={{ fontFamily: "var(--font-mono)", fontSize: "0.7rem", color: "var(--text-muted)", letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: "1rem" }}>
                  Tech Stack
                </p>
                <div style={{ display: "flex", flexWrap: "wrap", gap: "0.4rem" }}>
                  {tags.map((t) => (
                    <span key={t} className="tag">{t}</span>
                  ))}
                </div>
              </div>

              <div style={{ marginTop: "1rem", padding: "1.25rem", borderRadius: "10px", border: "1px solid var(--border-subtle)", background: "var(--bg-card)" }}>
                <p style={{ fontFamily: "var(--font-mono)", fontSize: "0.7rem", color: "var(--text-muted)", letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: "0.75rem" }}>
                  Details
                </p>
                <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
                  <div>
                    <p style={{ fontSize: "0.72rem", color: "var(--text-muted)" }}>Year</p>
                    <p style={{ fontSize: "0.875rem", color: "var(--text-primary)", fontWeight: 500 }}>{date}</p>
                  </div>
                  <div>
                    <p style={{ fontSize: "0.72rem", color: "var(--text-muted)" }}>Category</p>
                    <p style={{ fontSize: "0.875rem", color: "var(--text-primary)", fontWeight: 500 }}>{category}</p>
                  </div>
                </div>
              </div>

              {/* Back */}
              <Link
                href="/projects"
                className="btn-secondary"
                style={{ width: "100%", justifyContent: "center", marginTop: "1rem" }}
              >
                ← All Projects
              </Link>
            </div>
          </div>
        </div>
      </section>

      <style>{`
        @media (max-width: 768px) {
          .project-detail-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </>
  );
}
