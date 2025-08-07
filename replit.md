# Overview

This is a fullstack AI education platform called "iagenerator333" that teaches artificial intelligence concepts in Spanish. The platform features a modern landing page showcasing AI courses covering ChatGPT, Sora, Gemini, and other AI tools. Built with React, TypeScript, and Express.js, it includes a contact form system and a comprehensive payment page with Venezuelan payment methods. The pricing is set at 2,560 VES ($20 USD) with a YouTube video integration for course previews.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
- **Framework**: React 18 with TypeScript, built using Vite for fast development and optimized builds
- **UI Framework**: Tailwind CSS for styling with shadcn/ui component library for consistent design patterns
- **Component Structure**: Modular component architecture with separate components for navigation, hero section, features, testimonials, pricing, contact form, payment page, and footer
- **Animation**: Framer Motion for smooth animations and interactive elements throughout the landing page
- **State Management**: React Query (TanStack Query) for server state management and API data fetching
- **Routing**: Wouter for lightweight client-side routing with dedicated payment page at /pago route
- **Payment Integration**: Venezuelan payment methods including Pago Móvil, Binance Pay, and AirTM with file upload for payment verification

## Backend Architecture
- **Server**: Express.js with TypeScript running in ESM mode
- **Development Setup**: Custom Vite integration for hot module replacement and development server
- **Data Storage**: In-memory storage implementation with interface for future database integration
- **API Design**: RESTful endpoints for contact form submissions and admin contact retrieval
- **Validation**: Zod schemas for request validation with proper error handling
- **Middleware**: Custom logging middleware for API request monitoring

## Database Schema
The application uses Drizzle ORM with PostgreSQL schema definition:
- **Users Table**: Basic user management with username/password authentication structure
- **Contacts Table**: Contact form submissions with name, email, subject, message, and timestamp
- **Schema Validation**: Drizzle-Zod integration for type-safe database operations and validation

## Design System
- **Theme**: Modern AI-focused design with purple/pink gradient color scheme
- **Typography**: Inter font family for clean, professional appearance
- **Components**: Comprehensive UI component library based on Radix UI primitives
- **Responsive Design**: Mobile-first approach with breakpoint-specific layouts
- **Accessibility**: ARIA-compliant components with keyboard navigation support

# External Dependencies

## Core Technologies
- **React Ecosystem**: React 18, React DOM, React Query for state management
- **Build Tools**: Vite with TypeScript, ESLint for code quality, PostCSS with Tailwind CSS
- **Backend**: Express.js with custom Vite integration for development

## Database & ORM
- **Database**: PostgreSQL with Neon serverless database provider
- **ORM**: Drizzle ORM with Drizzle Kit for migrations
- **Validation**: Zod for schema validation and Drizzle-Zod integration

## UI Libraries
- **Component System**: Radix UI primitives for accessible, unstyled components
- **Styling**: Tailwind CSS with custom CSS variables for theming
- **Icons**: Lucide React for consistent iconography
- **Animations**: Framer Motion for page transitions and component animations

## Development Tools
- **Replit Integration**: Custom Vite plugins for Replit development environment
- **Error Handling**: Runtime error overlay for development debugging
- **Session Management**: connect-pg-simple for PostgreSQL session storage (configured but not actively used)

## Utilities
- **Class Management**: clsx and class-variance-authority for conditional styling
- **Date Handling**: date-fns for date formatting and manipulation
- **UI Enhancements**: Embla Carousel for image carousels, CMDK for command interfaces