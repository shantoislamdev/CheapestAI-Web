# Cheapest AI Landing Website

A modern landing website for Cheapest AI - an API gateway providing access to 15+ top AI models at reduced prices.

## Project Overview

This repository contains the frontend landing page for Cheapest AI, built with React 19, Vite, TypeScript, and Tailwind CSS. The site showcases the service's features, pricing, and provides access to API documentation.

## Tech Stack

- **Framework**: React 19
- **Build Tool**: Vite 6
- **Language**: TypeScript 5.8
- **Styling**: Tailwind CSS 4
- **Routing**: React Router v7
- **Animations**: Framer Motion
- **Icons**: Lucide React

## Getting Started

### Prerequisites

- Node.js (v18+)
- npm or yarn

### Installation

```bash
# Clone the repository
git clone <repository-url>
cd cheapest-ai

# Install dependencies
npm install
```

### Environment Setup

Create a `.env.local` file based on `.env.example`:

```bash
cp .env.example .env.local
```

The following environment variables may be configured:
- `VITE_APP_URL`: The hosted URL (auto-injected in production)
- Other variables as needed for API integration


### Production Build

```bash
# Create production build
npm run build

# Preview production build locally
npm run preview
```

## Project Structure

```
src/
├── components/     # Reusable UI components
├── pages/          # Page components (Home, Docs, Terms, Privacy)
├── App.tsx         # Router configuration
├── main.tsx        # Application entry point
└── index.css       # Global styles and Tailwind configuration
```

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Create production build
- `npm run preview` - Preview production build
- `npm run lint` - Run TypeScript type checking
- `npm run clean` - Remove dist directory

## Deployment

The site can be deployed to any static hosting service (Vercel, Netlify, etc.) after running `npm run build`.

## License

This project is licensed under the Apache-2.0 License.