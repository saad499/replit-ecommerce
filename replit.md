# Multi-Actor E-Commerce Platform

## Overview

This is a full-stack multi-actor e-commerce platform built with React, Express, and PostgreSQL. The application connects three main user types (Merchants/Commerçants, Delivery Drivers/Livreurs, and Clients) plus an Admin role, each with dedicated dashboards and workflows. The platform supports product management with category-specific size rules, real-time order tracking, messaging between actors, and a comprehensive review system. It features multi-language support (French, English, Arabic) with RTL capabilities and a modern, accessible UI built with shadcn/ui components.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript using Vite as the build tool
- **Styling**: Tailwind CSS with shadcn/ui component library ("new-york" style variant)
- **State Management**: TanStack Query (React Query) for server state, React Context for global UI state (language, theme, role)
- **Routing**: Wouter for client-side routing
- **Form Handling**: React Hook Form with Zod validation via @hookform/resolvers
- **UI Design System**: Material Design-inspired with focus on data-dense dashboards, using Inter font for UI/body text and Poppins for headings

**Key Frontend Design Decisions**:
- Multi-language support built into context (French, English, Arabic) with RTL layout support
- Theme system supporting light/dark modes via ThemeContext
- Role-based rendering where UI adapts based on current user role (admin, commercant, livreur, client)
- Component-driven architecture with reusable UI components in `/client/src/components/ui`
- Role simulation via RoleContext (allows switching roles without re-authentication for development/testing)

### Backend Architecture
- **Framework**: Express.js with TypeScript, ES modules enabled
- **Architecture Pattern**: Layered architecture with storage abstraction
- **Authentication**: Replit Auth integration using OpenID Connect with Passport.js strategy
- **Session Management**: PostgreSQL-backed sessions using connect-pg-simple
- **API Design**: RESTful endpoints under `/api` namespace with role-based access control

**Key Backend Design Decisions**:
- Storage layer abstraction via `IStorage` interface in `server/storage.ts` for database operations
- Middleware-based authentication using `isAuthenticated` guard from replitAuth.ts
- Development mode includes Vite middleware for HMR and SSR of React application
- Production build bundles selected dependencies to reduce cold start times (openat syscalls)
- Request logging middleware tracks method, path, status, and duration for all API calls

### Database Design
- **ORM**: Drizzle ORM with Neon serverless PostgreSQL driver
- **Schema Location**: `shared/schema.ts` for type sharing between frontend and backend
- **Migrations**: Drizzle Kit for schema management, outputs to `./migrations` directory

**Database Schema Highlights**:
- Enums for user roles (admin, commercant, livreur, client), order status, delivery status, and category types
- User table with role-based columns and profile information
- Product system supporting category-specific attributes (e.g., sizes for clothes vs shoes vs electronics)
- Product images stored as separate relation allowing multiple images per product
- Order and order items tables with status tracking
- Delivery tracking separate from orders to support livreur workflows
- Cart system with items linked to products
- Messaging system with conversations and messages between actors
- Review system supporting reviews for products, merchants, and delivery drivers
- Notification system for cross-actor communication

**Category-Specific Product Attributes**:
- Clothes category: letter-based sizes (XS, S, M, L, XL)
- Shoes category: number-based sizes with decimal support
- Electronics category: no sizes, but supports model, capacity, color attributes
- Extensible design for additional category types

### Authentication & Authorization
- **Authentication Provider**: Replit Auth via OpenID Connect
- **Session Storage**: PostgreSQL-backed sessions with 1-week TTL
- **Authorization**: Role-based access control enforced at route level
- **User Management**: Users upserted on login with claims from OIDC provider

**Security Considerations**:
- HTTPOnly, secure cookies for session management
- Session refresh on token expiration via refresh_token
- CSRF protection through session-based authentication
- Role validation on protected endpoints

### Multi-Language Support
- **Implementation**: React Context providing translation function `t(key)` 
- **Supported Languages**: French (default), English, Arabic
- **RTL Support**: HTML dir attribute controlled by language selection, CSS prepared for RTL layouts
- **Translation Storage**: In-memory translation dictionary in LanguageContext

## External Dependencies

### Database
- **Provider**: Neon Serverless PostgreSQL
- **Connection**: WebSocket-based connection via @neondatabase/serverless
- **Configuration**: DATABASE_URL environment variable required

### Authentication Service
- **Provider**: Replit Auth (OpenID Connect)
- **Configuration**: Requires REPL_ID and optionally ISSUER_URL environment variables
- **Session Secret**: SESSION_SECRET environment variable required for session encryption

### UI Component Library
- **Primary**: Radix UI primitives (@radix-ui/*) for accessible, unstyled components
- **Styling**: Tailwind CSS with custom design tokens
- **Icons**: Lucide React for consistent iconography

### Development Tools
- **Replit Integration**: 
  - @replit/vite-plugin-runtime-error-modal for error overlay
  - @replit/vite-plugin-cartographer for code mapping
  - @replit/vite-plugin-dev-banner for development indicators
- **Build Tool**: Vite for frontend, esbuild for backend bundling

### Third-Party Libraries
- **Date Handling**: date-fns with locale support (fr, en, ar)
- **Validation**: Zod for runtime type checking and drizzle-zod for schema validation
- **Utilities**: 
  - nanoid for ID generation
  - clsx + tailwind-merge for className composition
  - memoizee for OIDC config caching