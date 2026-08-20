export default function SectionHeading({ label, title, subtitle, center = false }) {
  return (
    <div
      style={{
        marginBottom: "3.5rem",
        textAlign: center ? "center" : "left",
      }}
    >
      {label && (
        <p
          style={{
            fontFamily: "var(--font-mono)",
            fontSize: "0.75rem",
            fontWeight: 500,
            color: "var(--accent)",
            letterSpacing: "0.12em",
            textTransform: "uppercase",
            marginBottom: "0.75rem",
          }}
        >
          {label}
        </p>
      )}
      <h2
        style={{
          fontSize: "clamp(1.75rem, 4vw, 2.5rem)",
          fontWeight: 800,
          letterSpacing: "-0.02em",
          color: "var(--text-primary)",
          lineHeight: 1.15,
        }}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          style={{
            marginTop: "1rem",
            fontSize: "1rem",
            color: "var(--text-secondary)",
            maxWidth: center ? "550px" : "600px",
            margin: center ? "1rem auto 0" : "1rem 0 0",
            lineHeight: 1.7,
          }}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
