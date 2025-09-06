# Overview

Speedom Studio is a production-ready website for a social media content and web services agency. The application serves as both a marketing website and client portal, showcasing services like social media management, content production, paid advertising, and web development. Built with modern web technologies, it features a dark theme with neon teal accents, comprehensive portfolio showcase, blog system, and integrated contact forms with multiple communication channels.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
The frontend is built using React 18 with TypeScript, utilizing Wouter for lightweight client-side routing. The application follows a component-based architecture with pages organized in `/client/src/pages/` and reusable components in `/client/src/components/`. The design system is implemented using shadcn/ui components built on top of Radix UI primitives, ensuring accessibility and consistency.

## Styling and Design System
Tailwind CSS provides utility-first styling with custom CSS variables for brand colors. The design features a dark theme with geometric backgrounds, subtle animations, and a carefully crafted color palette using neon teal (#00E5FF) as primary and performance red (#FF0033) as accent colors. Typography uses Space Grotesk for headings and Inter for body text.

## State Management and Data Fetching
The application uses TanStack Query (React Query) for server state management, caching, and data synchronization. Client state is managed through React hooks and local component state. Data is currently served from JSON files but structured to easily transition to database-backed APIs.

## Backend Architecture
Express.js server provides RESTful API endpoints for data retrieval and form submissions. The backend is organized with route handlers in `/server/routes.ts` and uses an abstracted storage interface that currently implements in-memory storage but is designed to easily switch to PostgreSQL via Drizzle ORM.

## Database Design
Drizzle ORM is configured for PostgreSQL with schemas defined in `/shared/schema.ts`. The database structure includes tables for users, contact submissions, and newsletter subscriptions with proper relationships and constraints. The shared schema approach ensures type safety between frontend and backend.

## Form Handling and Validation
Forms use React Hook Form with Zod validation schemas for type-safe form handling. Contact forms include honeypot fields for spam protection and implement graceful error handling with toast notifications.

## Development and Build Process
Vite serves as the build tool and development server, configured with path aliases for clean imports. The build process generates static assets with proper optimization. TypeScript configuration enables strict type checking across the entire codebase.

## Content Management
Content is currently managed through JSON files in `/client/src/data/` for services, team members, testimonials, case studies, blog posts, FAQs, pricing plans, and portfolio pieces. This approach allows for easy content updates while maintaining type safety.

# External Dependencies

## UI and Component Libraries
- **Radix UI**: Provides accessible, unstyled UI primitives for components like dialogs, dropdowns, and form elements
- **shadcn/ui**: Pre-built components using Radix UI primitives with consistent styling
- **Lucide React**: Icon library providing consistent iconography throughout the application

## Analytics and Tracking
- **Google Analytics 4**: Website analytics integration via gtag with environment variable configuration
- **Meta Pixel**: Facebook/Instagram advertising pixel for conversion tracking (placeholder implementation)

## Form Processing
- **Formspree**: Third-party form processing service for contact form submissions with fallback to server-side handling
- **WhatsApp Business API**: Direct messaging integration for instant customer communication

## Styling and Fonts
- **Tailwind CSS**: Utility-first CSS framework with custom configuration for brand colors and design tokens
- **Google Fonts**: Space Grotesk and Inter font families loaded via CDN with display=swap for performance

## Development Tools
- **Drizzle Kit**: Database migration and schema management tool
- **Replit Integration**: Development environment optimizations and error handling for Replit platform