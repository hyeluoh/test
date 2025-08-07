# IT Asset Management System

## Overview

This is a comprehensive IT asset management system designed for managing enterprise IT resources including servers, data centers (IDCs), racks, companies, and departments. The application provides a clean interface for asset tracking, inventory management, and organizational structure management. Built with a modern tech stack, it features a React frontend with TypeScript, a Node.js/Express backend, and PostgreSQL database with Drizzle ORM for data persistence.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
The client-side is built with React 18 and TypeScript, utilizing a component-based architecture with the following key design decisions:

- **UI Framework**: Radix UI components with shadcn/ui for consistent, accessible design patterns
- **Styling**: Tailwind CSS with CSS variables for theming and responsive design
- **State Management**: TanStack Query (React Query) for server state management and caching
- **Routing**: Wouter for lightweight client-side routing
- **Form Handling**: React Hook Form with Zod validation for type-safe form management
- **Build Tool**: Vite for fast development and optimized production builds

The application follows a modular structure with separate directories for components, pages, hooks, and utilities. The UI is organized into layout components (sidebar, header) and feature-specific components (servers, stats).

### Backend Architecture
The server-side implements a REST API using Express.js with TypeScript:

- **API Design**: RESTful endpoints following resource-based URL patterns
- **Database Integration**: Drizzle ORM with PostgreSQL for type-safe database operations
- **Development Setup**: Hot reloading with Vite integration for seamless development
- **Error Handling**: Centralized error handling middleware with proper HTTP status codes
- **Storage Pattern**: Repository pattern with in-memory storage for development and PostgreSQL for production

### Data Storage Solutions
The application uses a multi-tier data persistence approach:

- **Primary Database**: PostgreSQL with Neon serverless hosting for production
- **ORM**: Drizzle ORM for type-safe database queries and migrations
- **Development Storage**: In-memory storage implementation for rapid development and testing
- **Schema Management**: Centralized schema definitions in TypeScript with automatic validation

The database schema includes five main entities:
- Companies (organizational units)
- Departments (within companies)
- IDCs (data center facilities)
- Racks (within IDCs)
- Servers (assigned to companies, departments, IDCs, and racks)

### Authentication and Authorization
Currently implements a basic authentication structure:

- **Session Management**: Express sessions with PostgreSQL session store
- **User Context**: Basic user identification in the UI
- **Future-Ready**: Architecture prepared for role-based access control expansion

## External Dependencies

### Core Framework Dependencies
- **React 18**: Frontend framework with hooks and modern patterns
- **Express.js**: Backend web server framework
- **TypeScript**: Type safety across the entire application stack

### Database and ORM
- **PostgreSQL**: Primary database with Neon serverless hosting (@neondatabase/serverless)
- **Drizzle ORM**: Type-safe database queries and schema management
- **Drizzle Kit**: Database migrations and schema management tools

### UI and Styling
- **Radix UI**: Accessible component primitives for complex UI patterns
- **Tailwind CSS**: Utility-first CSS framework with custom theming
- **Lucide React**: Consistent icon library
- **shadcn/ui**: Pre-built component library based on Radix UI

### Development and Build Tools
- **Vite**: Fast build tool and development server
- **ESBuild**: JavaScript bundler for production builds
- **TSX**: TypeScript execution for development server
- **PostCSS**: CSS processing with Tailwind CSS

### Data Management
- **TanStack Query**: Server state management and caching
- **React Hook Form**: Form state management and validation
- **Zod**: Runtime type validation and schema parsing
- **Date-fns**: Date manipulation utilities

### Development Environment
- **Replit Integration**: Development environment support with error overlays and cartographer
- **Hot Module Replacement**: Live reloading during development
- **TypeScript Strict Mode**: Enhanced type checking and code quality