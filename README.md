# Devanshu Thakur — Developer Portfolio

A premium, futuristic, fully responsive personal portfolio website built with React.js, Vite, Tailwind CSS, and Framer Motion.

## 🚀 Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | React 19 + Vite 8 |
| Styling | Tailwind CSS 3 |
| Animations | Framer Motion 14 |
| Icons | Lucide React + React Icons |
| Fonts | Space Grotesk, Inter |
| Email | EmailJS (configure in Contact.jsx) |

## 📁 Project Structure

```
src/
├── App.jsx                     # Root app with loading screen
├── main.jsx                    # Entry point
├── index.css                   # Tailwind + custom CSS
│
├── components/
│   ├── Navbar.jsx              # Responsive navigation with active section tracking
│   ├── Footer.jsx              # Footer with social links
│   ├── LoadingScreen.jsx       # Cinematic loading screen
│   ├── CustomCursor.jsx        # Desktop-only custom cursor
│   ├── ScrollProgress.jsx      # Top scroll progress bar
│   └── sections/
│       ├── Hero.jsx            # Cinematic hero with typewriter, orb, floating cards
│       ├── About.jsx           # About section with info cards
│       ├── Skills.jsx          # Skills with filter and category cards
│       ├── Projects.jsx        # Project cards with modals
│       ├── Timeline.jsx        # Animated learning timeline
│       ├── Certifications.jsx  # Certification cards
│       ├── Experience.jsx      # Professional experience categories
│       └── Contact.jsx         # Contact form with validation
│   └── ui/
│       └── Motion.jsx          # Reusable animation components
│
└── data/                       # ← Edit your content here
    ├── personalInfo.js         # Name, bio, social links, tech stack
    ├── projects.js             # Project data (add GitHub/demo URLs here)
    ├── skills.js               # Skill categories and icons
    ├── certifications.js       # Certifications (add dates/URLs here)
    └── timeline.js             # Education/learning timeline
```

## 🛠 Getting Started

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## ✏️ Customization

All content lives in `src/data/` — edit these files to update your portfolio without touching component code.

### Add Project URLs

In `src/data/projects.js`, fill in the `github` and `demo` fields:

```js
github: "https://github.com/yourusername/project-name",
demo: "https://your-live-demo.com",
```

### Update Personal Info

In `src/data/personalInfo.js`:
- Update `social.email` with your real email
- Update `social.github` with your GitHub profile URL

### Configure Email (Contact Form)

In `src/components/sections/Contact.jsx`, replace the simulated submit with EmailJS:

```js
// Install: npm install @emailjs/browser
import emailjs from '@emailjs/browser'

// In handleSubmit:
await emailjs.send(
  'YOUR_SERVICE_ID',
  'YOUR_TEMPLATE_ID',
  { name: form.name, email: form.email, subject: form.subject, message: form.message },
  'YOUR_PUBLIC_KEY'
)
```

### Add Certification Details

In `src/data/certifications.js`, fill in `date` and `credentialUrl` for each cert.

## 🎨 Design System

| Token | Value |
|-------|-------|
| Background | `#08090D` |
| Surface | `#11131B` |
| Primary | `#7295FF` |
| Secondary | `#A78BFA` |
| Text | `#FFFFFF` |
| Muted | `#A1A1AA` |

## 🌐 Deployment

Build with `npm run build` and deploy the `dist/` folder to:
- **Vercel** — `vercel --prod`
- **Netlify** — drag & drop `dist/` folder
- **GitHub Pages** — use `gh-pages` package

---

Built with ❤️ by Devanshu Thakur
