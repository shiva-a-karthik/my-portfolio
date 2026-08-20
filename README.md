# Shiva A Karthik — Personal Portfolio

A modern, dark-themed developer portfolio built with Next.js 16, React 19, and Tailwind CSS v4.

**Live:** *(deploy to Vercel — see instructions below)*

---

## About

Personal portfolio for Shiva A Karthik — MCA student at CHRIST (Deemed to be University), Bengaluru, with professional experience in performance testing at Accenture and a background in full-stack development.

---

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | Next.js 16.3 (App Router) |
| UI | React 19 |
| Styling | Tailwind CSS v4 |
| Fonts | Inter + JetBrains Mono (Google Fonts) |
| Deployment | Vercel |

---

## Pages

| Route | Description |
|---|---|
| `/` | Home — Hero, about preview, featured project, tech stack strip |
| `/about` | About — Bio, journey timeline, education, achievements |
| `/skills` | Skills — Categorised skill groups |
| `/experience` | Experience — Accenture work history |
| `/projects` | Projects — Filterable project grid |
| `/projects/[id]` | Project Detail — Full detail for each project |
| `/contact` | Contact — Form + contact info |
| `/api/projects` | API — Returns project data as JSON |

---

## Features

- ⚡ Next.js 16 App Router with Server Components by default
- 🎨 Custom dark design system (CSS variables, no Tailwind config file needed)
- 📱 Fully responsive — mobile, tablet, desktop
- 🔍 Client-side project filter by technology
- ✅ Contact form with real-time validation
- 🖼️ Animated profile photo with glow ring
- 📊 Dynamic project detail pages
- 🔗 SEO metadata on every page

---

## Project Structure

```
my-portfolio/
├── app/
│   ├── layout.js              # Root layout (Navbar, Footer, fonts)
│   ├── globals.css            # Design system + CSS variables
│   ├── page.js                # Home page
│   ├── about/page.js          # About page
│   ├── skills/page.js         # Skills page
│   ├── experience/page.js     # Experience page
│   ├── projects/page.js       # Projects listing
│   ├── projects/[id]/page.js  # Dynamic project detail
│   ├── contact/page.js        # Contact page
│   └── api/projects/route.js  # Projects API endpoint
├── components/
│   ├── Navbar.js
│   ├── Footer.js
│   ├── SectionHeading.js
│   ├── ProjectCard.js
│   ├── ProjectFilter.js       # "use client" — filter by tech
│   ├── ExperienceCard.js
│   ├── EducationTimeline.js
│   ├── AchievementCard.js
│   └── ContactForm.js         # "use client" — form + validation
├── data/
│   └── projects.js            # Project data (add new projects here)
└── public/
    └── images/
        └── profile.jpg        # Your profile photo
```

---

## Running Locally

```bash
# Install dependencies
npm install

# Run dev server
npm run dev
# → http://localhost:3000

# Build for production
npm run build
npm run start
```

---

## Adding a New Project

Open `data/projects.js` and add a new object to the `projects` array:

```js
{
  id: "your-project-id",          // used in URL: /projects/your-project-id
  title: "Project Title",
  tagline: "Short subtitle",
  description: "Card description...",
  featured: false,
  date: "2026",
  category: "Full-Stack",
  tags: ["React", "Node.js"],     // used for filtering
  features: ["Feature 1", ...],
  overview: "Detailed overview...",
  problem: "Problem statement...",
  role: "Your role...",
  github: "https://github.com/...",  // or null
  demo: "https://...",               // or null
  screenshots: [],
}
```

---

## Deploying to Vercel

1. Push the project to GitHub
2. Go to [vercel.com](https://vercel.com) → New Project
3. Import your GitHub repository
4. Framework: **Next.js** (auto-detected)
5. Deploy — no environment variables needed

```
GitHub → Vercel → Live Portfolio
```

---

## Replacing Your Profile Photo

Replace `public/images/profile.jpg` with any new photo.
- Keep the filename as `profile.jpg`
- Square or portrait aspect ratio recommended
- Minimum 400×400px for best quality

---

## .gitignore

The following are excluded from version control:
- `node_modules/`
- `.next/`
- `.env*`

---

*Built with Next.js · Tailwind CSS v4 · Deployed on Vercel*
