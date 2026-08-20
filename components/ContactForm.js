"use client";

import { useState } from "react";

function validate(values) {
  const errors = {};
  if (!values.name.trim()) {
    errors.name = "Name is required.";
  }
  if (!values.email.trim()) {
    errors.email = "Email is required.";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) {
    errors.email = "Please enter a valid email address.";
  }
  if (!values.message.trim()) {
    errors.message = "Message is required.";
  } else if (values.message.trim().length < 20) {
    errors.message = "Message must be at least 20 characters.";
  }
  return errors;
}

export default function ContactForm() {
  const [values, setValues] = useState({ name: "", email: "", message: "" });
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setValues((v) => ({ ...v, [name]: value }));
    if (touched[name]) {
      const newErrors = validate({ ...values, [name]: value });
      setErrors((prev) => ({ ...prev, [name]: newErrors[name] }));
    }
  };

  const handleBlur = (e) => {
    const { name } = e.target;
    setTouched((t) => ({ ...t, [name]: true }));
    const newErrors = validate(values);
    setErrors((prev) => ({ ...prev, [name]: newErrors[name] }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const allTouched = { name: true, email: true, message: true };
    setTouched(allTouched);
    const newErrors = validate(values);
    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) return;

    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 1200);
  };

  if (submitted) {
    return (
      <div
        style={{
          textAlign: "center",
          padding: "3rem 2rem",
          background: "var(--bg-card)",
          border: "1px solid rgba(249,115,22,0.3)",
          borderRadius: "12px",
        }}
      >
        <div
          style={{
            width: "56px",
            height: "56px",
            borderRadius: "50%",
            background: "var(--accent-dim)",
            border: "1px solid var(--accent)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            margin: "0 auto 1.25rem",
          }}
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--accent)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="20 6 9 17 4 12" />
          </svg>
        </div>
        <h3
          style={{
            fontSize: "1.25rem",
            fontWeight: 700,
            color: "var(--text-primary)",
            marginBottom: "0.5rem",
          }}
        >
          Message sent!
        </h3>
        <p style={{ color: "var(--text-secondary)", fontSize: "0.9rem", marginBottom: "1.5rem" }}>
          Thanks for reaching out, {values.name.split(" ")[0]}. I'll get back to you as soon as possible.
        </p>
        <button
          className="btn-secondary"
          onClick={() => {
            setValues({ name: "", email: "", message: "" });
            setTouched({});
            setErrors({});
            setSubmitted(false);
          }}
        >
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>
      {/* Name */}
      <div>
        <label
          htmlFor="cf-name"
          style={{
            display: "block",
            fontSize: "0.8rem",
            fontWeight: 500,
            color: "var(--text-secondary)",
            marginBottom: "0.5rem",
          }}
        >
          Name
        </label>
        <input
          id="cf-name"
          name="name"
          type="text"
          className={`form-input ${errors.name && touched.name ? "error" : ""}`}
          placeholder="Your full name"
          value={values.name}
          onChange={handleChange}
          onBlur={handleBlur}
          autoComplete="name"
        />
        {errors.name && touched.name && (
          <p style={{ fontSize: "0.78rem", color: "#f87171", marginTop: "0.4rem" }}>{errors.name}</p>
        )}
      </div>

      {/* Email */}
      <div>
        <label
          htmlFor="cf-email"
          style={{
            display: "block",
            fontSize: "0.8rem",
            fontWeight: 500,
            color: "var(--text-secondary)",
            marginBottom: "0.5rem",
          }}
        >
          Email
        </label>
        <input
          id="cf-email"
          name="email"
          type="email"
          className={`form-input ${errors.email && touched.email ? "error" : ""}`}
          placeholder="your@email.com"
          value={values.email}
          onChange={handleChange}
          onBlur={handleBlur}
          autoComplete="email"
        />
        {errors.email && touched.email && (
          <p style={{ fontSize: "0.78rem", color: "#f87171", marginTop: "0.4rem" }}>{errors.email}</p>
        )}
      </div>

      {/* Message */}
      <div>
        <label
          htmlFor="cf-message"
          style={{
            display: "block",
            fontSize: "0.8rem",
            fontWeight: 500,
            color: "var(--text-secondary)",
            marginBottom: "0.5rem",
          }}
        >
          Message
        </label>
        <textarea
          id="cf-message"
          name="message"
          rows={5}
          className={`form-input ${errors.message && touched.message ? "error" : ""}`}
          placeholder="Tell me about your project or opportunity..."
          value={values.message}
          onChange={handleChange}
          onBlur={handleBlur}
          style={{ resize: "vertical", minHeight: "130px" }}
        />
        {errors.message && touched.message && (
          <p style={{ fontSize: "0.78rem", color: "#f87171", marginTop: "0.4rem" }}>{errors.message}</p>
        )}
      </div>

      <button
        type="submit"
        className="btn-primary"
        disabled={loading}
        style={{
          justifyContent: "center",
          opacity: loading ? 0.75 : 1,
          cursor: loading ? "not-allowed" : "pointer",
        }}
      >
        {loading ? (
          <>
            <span
              style={{
                width: "15px",
                height: "15px",
                border: "2px solid rgba(255,255,255,0.3)",
                borderTopColor: "#fff",
                borderRadius: "50%",
                animation: "spin 0.7s linear infinite",
                display: "inline-block",
              }}
            />
            Sending...
          </>
        ) : (
          <>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="22" y1="2" x2="11" y2="13" />
              <polygon points="22 2 15 22 11 13 2 9 22 2" />
            </svg>
            Send Message
          </>
        )}
      </button>
    </form>
  );
}
