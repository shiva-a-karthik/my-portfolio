"use client";

import { useState, useMemo } from "react";
import ProjectCard from "./ProjectCard";

const ALL_FILTER = "All";

export default function ProjectFilter({ projects }) {
  const [active, setActive] = useState(ALL_FILTER);

  // Collect unique tags across all projects
  const filters = useMemo(() => {
    const tagSet = new Set();
    projects.forEach((p) => p.tags.forEach((t) => tagSet.add(t)));
    return [ALL_FILTER, ...Array.from(tagSet)];
  }, [projects]);

  const filtered = useMemo(() => {
    if (active === ALL_FILTER) return projects;
    return projects.filter((p) => p.tags.includes(active));
  }, [projects, active]);

  return (
    <div>
      {/* Filter Buttons */}
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: "0.5rem",
          marginBottom: "2.5rem",
        }}
      >
        {filters.map((f) => (
          <button
            key={f}
            className={`filter-btn ${active === f ? "active" : ""}`}
            onClick={() => setActive(f)}
          >
            {f}
          </button>
        ))}
      </div>

      {/* Project Grid */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(340px, 1fr))",
          gap: "1.5rem",
        }}
      >
        {filtered.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>

      {filtered.length === 0 && (
        <div
          style={{
            textAlign: "center",
            padding: "4rem 0",
            color: "var(--text-muted)",
          }}
        >
          <p style={{ fontFamily: "var(--font-mono)", fontSize: "0.875rem" }}>
            No projects found for "{active}"
          </p>
        </div>
      )}
    </div>
  );
}
