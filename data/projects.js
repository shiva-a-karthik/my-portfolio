// data/projects.js — Structured project data for the portfolio

export const projects = [
  {
    id: "ecopilot",
    title: "EcoPilot",
    tagline: "Smart EV Ownership Assistant",
    description:
      "A full-stack web application designed to simplify and enhance the electric vehicle ownership experience. EcoPilot consolidates vehicle management, maintenance tracking, trip planning, and emergency support into a single cohesive platform.",
    featured: true,
    date: "2025",
    category: "Full-Stack",
    tags: ["React", "Next.js", "Node.js", "Express", "MongoDB", "JWT", "Tailwind CSS"],
    features: [
      "JWT-based user authentication and secure session management",
      "User profile management and personalisation",
      "Vehicle management — add, update and track multiple EVs",
      "Maintenance tracking with service history and reminders",
      "Smart trip planning with range estimation",
      "Vehicle document management and storage",
      "Knowledge Hub for EV tips, guides and FAQs",
      "Emergency support with quick access to assistance resources",
      "Admin dashboard for platform management",
    ],
    overview:
      "EcoPilot is built as a comprehensive full-stack application addressing the real pain points EV owners face — scattered information, maintenance tracking, and trip anxiety. The platform brings together the most critical aspects of EV ownership under one roof.",
    problem:
      "EV owners often struggle with fragmented tools — separate apps for maintenance, range planning, and documentation. EcoPilot solves this by providing a unified platform that handles the complete ownership lifecycle.",
    role:
      "Developer responsible for system design, backend API development with Node.js and Express, database modelling with MongoDB, frontend implementation with React, and authentication with JWT.",
    github: null,
    demo: null,
    screenshots: [],
  },
  {
    id: "resq",
    title: "ResQ",
    tagline: "First Aid Assistant Application",
    description:
      "A mobile and web-based emergency assistance system providing step-by-step first aid guidance, illustrated instructions, offline-accessible resources, and real-time ambulance support integration.",
    featured: false,
    date: "March 2024",
    category: "Mobile / Web",
    tags: ["Python", "SQL", "Flutter"],
    features: [
      "Step-by-step first aid guidance with visual illustrations",
      "Offline-accessible emergency resources",
      "Real-time ambulance support integration",
      "Emergency contact management",
      "Condition-based guidance search",
    ],
    overview:
      "ResQ was developed as the final year undergraduate project. The goal was to build a reliable emergency assistance tool that works even in low-connectivity scenarios, providing clear and accurate first aid instructions to users in critical moments.",
    problem:
      "In medical emergencies, people often don't know the right first aid steps to take before professional help arrives. ResQ bridges this gap by providing clear, illustrated, offline-capable guidance — particularly useful in areas with poor network connectivity.",
    role:
      "Project developer responsible for the full application — Python backend with SQL database, Flutter-based cross-platform frontend, offline data storage, and UI/UX design.",
    github: null,
    demo: null,
    screenshots: [],
  },
];

export function getProjectById(id) {
  return projects.find((p) => p.id === id) || null;
}

export function getFeaturedProject() {
  return projects.find((p) => p.featured) || null;
}
