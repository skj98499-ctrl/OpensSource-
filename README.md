# Open Source Project Explorer

A responsive Next.js application for discovering and exploring open-source projects by domain, technology, difficulty, and other useful filters.

## Features

- 🔎 Search projects by name, description, domain, and technology
- 🏷️ Filter by domain
- 💻 Filter by multiple technologies
- 📊 Filter by difficulty
- 🌱 Beginner-friendly project filter
- ⭐ Sort projects by GitHub stars
- 🆕 Sort by recently added projects
- 🔗 URL-synchronized filters
- 🔖 Bookmark projects
- 💾 Persistent saved projects
- 🌙 Light and dark mode
- 📱 Responsive mobile interface
- 📄 Project detail pages
- 🔗 Direct GitHub links
- 📤 Share project pages
- 🚫 Custom project-not-found page
- 📈 Featured and recently added projects
- ➕ Load more projects
- ♿ Accessible focus states and keyboard-friendly controls

## Tech Stack

- Next.js
- React
- TypeScript
- Tailwind CSS
- App Router
- Local Storage
- React `useSyncExternalStore`

## Project Structure

```text
src/
├── app/
│   ├── page.tsx
│   ├── projects/
│   │   ├── page.tsx
│   │   ├── ProjectsContent.tsx
│   │   └── [id]/
│   │       ├── page.tsx
│   │       └── not-found.tsx
│   │
│   └── saved/
│       └── page.tsx
│
├── components/
│   ├── home/
│   │   ├── Hero.tsx
│   │   ├── FeaturedProjects.tsx
│   │   ├── ProjectStats.tsx
│   │   └── DomainSection.tsx
│   │
│   ├── layout/
│   │   ├── Navbar.tsx
│   │   └── Footer.tsx
│   │
│   ├── project/
│   │   ├── ProjectCard.tsx
│   │   ├── ProjectDetails.tsx
│   │   ├── FilterPanel.tsx
│   │   ├── BookmarkButton.tsx
│   │   ├── ShareButton.tsx
│   │   ├── DifficultyBadge.tsx
│   │   └── TechnologyTags.tsx
│   │
│   └── ui/
│       ├── Button.tsx
│       ├── Card.tsx
│       ├── Input.tsx
│       ├── Badge.tsx
│       └── ThemeToggle.tsx
│
├── data/
│   └── projects.ts
│
└── lib/
    ├── bookmarks.ts
    ├── cn.ts
    └── ...