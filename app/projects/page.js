import ProjectFilter from "@/components/ProjectFilter";
import SectionHeading from "@/components/SectionHeading";
import { projects } from "@/data/projects";

export const metadata = {
  title: "Projects | Shiva A Karthik",
  description: "Projects by Shiva A Karthik — EcoPilot Smart EV Ownership Assistant and ResQ First Aid Application.",
};

export default function ProjectsPage() {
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
            / projects
          </p>
          <h1 style={{ fontSize: "clamp(2rem, 5vw, 3.5rem)", fontWeight: 800, letterSpacing: "-0.03em", color: "var(--text-primary)", marginBottom: "1rem" }}>
            Projects
          </h1>
          <p style={{ maxWidth: "520px", color: "var(--text-secondary)", fontSize: "1rem", lineHeight: 1.75 }}>
            Things I&apos;ve built — from a full-stack EV ownership platform to a mobile first aid assistant.
          </p>
        </div>
      </section>

      {/* Filter + Grid */}
      <section className="section-padding">
        <div className="container-custom">
          <SectionHeading
            label="All Projects"
            title="What I've built"
            subtitle="Use the filter below to browse by technology."
          />
          <ProjectFilter projects={projects} />
        </div>
      </section>
    </>
  );
}
