OSS Explorer

A responsive Next.js application for discovering and exploring
open-source projects by domain, technology, difficulty, and other useful
filters.

Live Demo: https://ossexplorer.vercel.app/

Features

Search projects by name, description, domain, and technology

Filter by domain

Filter by multiple technologies

Filter by difficulty

Filter beginner-friendly projects

Sort by relevance, GitHub stars, and recently added projects

URL-synchronized filters

Active filter chips with individual removal

Clear individual filters or all filters

Load more projects

Project detail pages

Direct GitHub repository links

Bookmark projects

Persistent saved-project collection

Share project pages

Light and dark mode

Responsive mobile layout

Custom project-not-found page

Featured projects section

Recently added projects section

Project statistics and domain sections

Tech Stack

Next.js 16

React

TypeScript

Tailwind CSS

Next.js App Router

Local Storage

useSyncExternalStore

Application Routes

Route              Description

/                Home page
/projects        Project explorer and filters
/projects/[id]   Project detail page
/saved           Bookmarked projects

URL-Based Filtering

Filters are synchronized with the URL, making filtered views directly
shareable and restorable.

Example:

/projects?domain=Backend&difficulty=Intermediate&technology=Python

This allows users to:

Share filtered project views

Refresh without losing filters

Open filtered pages directly

Use browser back/forward navigation

Bookmarks

Projects can be bookmarked from project cards and project detail pages.

Saved projects are available at:

/saved

Bookmarks are persisted locally in the browser.

Dark Mode

The application supports light and dark themes across the application,
including navigation, project explorer, filters, cards, details, saved
projects, buttons, form controls, and empty states.

Responsive Design

The interface is designed for desktop, tablet, and mobile screens.

Mobile behavior includes responsive navigation, stacked project actions,
responsive filter controls, responsive project grids, touch-friendly
controls, and mobile-friendly project details.

Project Structure

src/
├── app/
│   ├── page.tsx
│   ├── globals.css
│   ├── layout.tsx
│   ├── projects/
│   │   ├── page.tsx
│   │   ├── ProjectsContent.tsx
│   │   └── [id]/
│   │       ├── page.tsx
│   │       └── not-found.tsx
│   └── saved/
│       └── page.tsx
│
├── components/
│   ├── home/
│   ├── layout/
│   ├── project/
│   └── ui/
│
├── data/
│   └── projects.ts
│
└── lib/
    ├── bookmarks.ts
    └── cn.ts

Getting Started

Prerequisites

Node.js

npm

Installation

Clone the repository:

git clone <YOUR_GITHUB_REPOSITORY_URL>
cd open-source-project-explorer

Install dependencies:

npm install

Start the development server:

npm run dev

Open http://localhost:3000.

Production Build

Create a production build:

npm run build

Start the production server:

npm start

Deployment

The application is deployed with Vercel.

Live application: https://ossexplorer.vercel.app/

Error Handling

Invalid project IDs are handled with a custom not-found page.

For example:

/projects/999999

Future Improvements

GitHub API integration

Real-time GitHub repository statistics

GitHub repository metadata

User authentication

Cloud-synchronized bookmarks

Project submission system

Advanced project recommendations

GitHub issue discovery

Good First Issue integration

Open-source contribution tracking

Pagination or infinite scrolling

License

Add your preferred license here.

For example:

MIT License