# Branch Manager Dashboard

A full-stack interactive dashboard application for managing branch performance, agent statistics, and lead analytics.

## 📋 Table of Contents

- [Overview](#overview)
- [Tech Stack](#tech-stack)
- [Architecture](#architecture)
- [Getting Started](#getting-started)
- [Project Structure](#project-structure)
- [Features](#features)
- [Development](#development)
- [Trade-offs & Challenges](#trade-offs--challenges)
- [Future Improvements](#future-improvements)

## 🎯 Overview

This application provides a comprehensive dashboard for branch managers to:
- Monitor key performance indicators (KPIs)
- Analyze leads by branch with interactive charts
- Track revenue performance across branches
- View agent performance rankings
- Filter data by date range, agent, branch, product, segment, and campaign

The solution consists of a React-based frontend (Next.js) and a Node.js backend (Hono) API service.

## 🛠 Tech Stack

### Frontend
- **Framework**: Next.js 16 (App Router)
- **Language**: TypeScript
- **UI Library**: React 19
- **Styling**: Tailwind CSS
- **State Management**: 
  - Zustand (client state)
  - React Query / TanStack Query (server state)
- **Charts**: Nivo (Bar, Line, Pie charts)
- **UI Components**: Radix UI primitives
- **Date Handling**: date-fns, react-day-picker

### Backend
- **Framework**: Hono
- **Language**: TypeScript
- **Runtime**: Node.js
- **Data Source**: JSON files (mock database)

## 🏗 Architecture

### Frontend Architecture

The frontend follows Next.js App Router conventions with a clear separation of concerns:

```
frontend/
├── app/                   # Next.js App Router
│   ├── (pages)/           # Route groups
│   ├── layout.tsx         # Root layout with sidebar/topbar
│   ├── providers.tsx      # Global providers (React Query, etc.)
│   └── error.tsx          # Root error boundary
├── components/
│   ├── global/            # App-wide components (sidebar, topbar)
│   ├── shared/            # Reusable components (charts, tables)
│   └── ui/                # Base UI components (buttons, inputs)
├── data-access/           # API client functions
├── store/                 # Zustand stores
├── lib/                   # Utility functions
└── hooks/                 # Custom React hooks
```

**Key Patterns:**
- **Server Components by Default**: Most components are server components for optimal performance
- **Client Components**: Used only when needed (interactivity, hooks, state)
- **Error Boundaries**: Multiple layers (root, page, component level)
- **State Management**: 
  - Server state via React Query
  - Client state via Zustand

### Backend Architecture

The backend follows a service-oriented architecture:

```
backend/
├── src/
│   ├── routes/            # API route handlers
│   ├── services/          # Business logic layer
│   │   ├── agent-service/
│   │   ├── branch-service/
│   │   ├── leads-service/
│   │   └── dashboard-service/  # Facade pattern
│   ├── data/              # JSON mock data
│   ├── types/             # TypeScript type definitions
│   └── utils/             # Utility functions
```

**Key Patterns:**
- **Facade Pattern**: `dashboard-service` acts as a facade for domain services
- **Repository Pattern**: Data access abstracted through repositories
- **Service Layer**: Business logic separated from data access
- **Type Safety**: Full TypeScript coverage

## 🚀 Getting Started

### Prerequisites

- Node.js 20+ 
- npm, yarn, pnpm, or bun

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd branch-manager-dashboard
   ```

2. **Install Frontend Dependencies**
   ```bash
   cd frontend
   npm install
   ```

3. **Install Backend Dependencies**
   ```bash
   cd ../backend
   npm install
   ```

4. **Set Up Environment Variables**

   Create `frontend/.env.local`:
   ```env
   NEXT_PUBLIC_API_URL=http://localhost:4000
   ```

   The backend doesn't require environment variables for basic operation, but you can set:
   ```env
   PORT=4000
   ```

### Running the Application

**Option 1: Run Both Services Separately (Recommended for Development)**

1. **Start the Backend Server**
   ```bash
   cd backend
   npm run dev
   ```
   The API will be available at `http://localhost:4000`

2. **Start the Frontend Server** (in a new terminal)
   ```bash
   cd frontend
   npm run dev
   ```
   The application will be available at `http://localhost:3000`

**Option 2: Use a Process Manager**

You can use tools like `concurrently` or `npm-run-all` to run both services:

```bash
# Install concurrently globally
npm install -g concurrently

# From root directory
concurrently "cd backend && npm run dev" "cd frontend && npm run dev"
```

### Building for Production

**Frontend:**
```bash
cd frontend
npm run build
npm start
```

**Backend:**
```bash
cd backend
npm run build
npm start
```

## 📁 Project Structure

```
branch-manager-dashboard/
├── frontend/             # Next.js frontend application
│   ├── app/              # App Router pages and layouts
│   ├── components/       # React components
│   ├── data-access/      # API client functions
│   ├── lib/              # Utility functions
│   ├── store/            # Zustand state stores
│   └── public/           # Static assets
│
├── backend/              # Hono backend API
│   └── src/
│       ├── routes/       # API route handlers
│       ├── services/     # Business logic
│       ├── data/         # Mock JSON data
│       └── types/        # TypeScript types
│
└── README.md            # This file
```

## ✨ Features

### Implemented Features

- ✅ **Dashboard Layout**: Sidebar navigation and top navigation bar
- ✅ **KPI Cards**: Four key metrics with icons, color coding, and trend indicators
- ✅ **Interactive Charts**:
  - Leads by Branch (Line Chart)
  - Revenue by Branch (Line Chart)
  - Agent Performance (Bar Chart)
  - Lead Status Distribution (Donut Chart)
- ✅ **Data Tables**:
  - Top Performing Agents
  - Branch Agent Ranking (with tabs)
- ✅ **Filtering System**:
  - Agent filter
  - Branch filter
  - Date range picker (UI implemented)
  - Product filter (UI ready, needs data)
  - Segment filter (UI ready, needs data)
- ✅ **Responsive Design**: Mobile and tablet layouts
- ✅ **Error Handling**: Multiple error boundaries and user-friendly error messages
- ✅ **Loading States**: Skeleton loaders and loading indicators
- ✅ **State Management**: Proper separation of server and client state

### API Endpoints

- `GET /api/dashboard` - Main dashboard data endpoint
- `GET /api/dashboard/agents` - List all agents
- `GET /api/dashboard/agents/:id` - Get agent details
- `GET /api/dashboard/agents/:id/leads` - Get agent leads
- `GET /api/dashboard/branches` - List all branches
- `GET /api/dashboard/branches/:id` - Get branch details
- `GET /api/dashboard/branches/:id/leads` - Get branch leads
- `GET /api/dashboard/branches/:id/agents` - Get branch agents

## 🔧 Development

### Frontend Development

```bash
cd frontend
npm run dev      # Start development server
npm run build    # Build for production
npm run lint     # Run ESLint
```

### Backend Development

```bash
cd backend
npm run dev      # Start development server with hot reload
npm run build    # Compile TypeScript
npm start        # Run production build
```

## 🤔 Trade-offs & Challenges

### Trade-offs Made

1. **Mock Data vs. Real Database**
   - **Choice**: Used JSON files as mock data source
   - **Reason**: Meets requirement for simple data source, allows focus on frontend/API integration
   - **Trade-off**: No persistence, data resets on server restart

2. **Multiple Endpoints vs. Single Comprehensive Endpoint**
   - **Choice**: Implemented multiple specific endpoints
   - **Reason**: Better separation of concerns, easier to maintain
   - **Trade-off**: Doesn't fully meet requirement for "single comprehensive endpoint" (partially implemented)

3. **Server Components vs. Client Components**
   - **Choice**: Used server components by default, client components only when needed
   - **Reason**: Better performance, reduced bundle size
   - **Trade-off**: Some complexity in managing client/server boundaries

4. **Filter State Management**
   - **Choice**: Zustand for filter state
   - **Reason**: Simple, lightweight, works well with Next.js
   - **Trade-off**: Date range filter integration incomplete (local state not connected to store)

### Challenges Encountered

1. **Date Range Filter Integration**
   - **Challenge**: Connecting calendar component state to filter store
   - **Status**: UI implemented, integration pending
   - **Solution**: Need to update `CalendarFilter` to use `useFilterStore`

2. **Comprehensive API Response**
   - **Challenge**: Returning all dashboard data in single payload
   - **Status**: Partially implemented
   - **Solution**: Refactor `dashboard-service` to aggregate all data

3. **Error Handling Across Layers**
   - **Challenge**: Ensuring errors are caught at appropriate levels
   - **Status**: Resolved with multiple error boundaries
   - **Solution**: Implemented root, page, and component-level error boundaries

4. **Type Safety Across Frontend/Backend**
   - **Challenge**: Maintaining type consistency
   - **Status**: Resolved with shared type definitions
   - **Solution**: TypeScript types defined in backend, imported in frontend

## 🚧 Future Improvements

1. **Complete Filter Functionality**
   - Connect date range filter to filter store
   - Populate Product and Segment filter dropdowns
   - Add Campaign filter to UI
   - Implement backend filtering for all filter types
   - Switch to URL params based filtering on the browser; Shareable and reduces complexity between client/server

2. **Comprehensive API Endpoint**
   - Refactor `/api/dashboard` to return complete dashboard data structure
   - Include KPIs, chart data, and table data in single response
   - Optimize data aggregation

3. **Enhanced Error Handling**
   - Implement error logging service integration
   - Add error recovery mechanisms

4. **Documentation**
   - Add JSDoc comments to key functions
   - Create component documentation
   - Add API documentation

5. **Performance Optimizations**
   - Implement data caching strategies
   - Add request deduplication
   - Optimize chart rendering for large datasets

6. **Testing**
   - Add unit tests for utility functions
   - Add integration tests for API endpoints
   - Add component tests for critical UI components

7. **Accessibility**
   - Improve keyboard navigation
   - Add ARIA labels
   - Ensure screen reader compatibility

8. **Data Validation**
   - Add input validation for filters
   - Validate API responses
   - Add type guards

9. **Features**
   - Add data export functionality
   - Implement real-time updates
   - Add user preferences/settings

10. **Infrastructure**
   - Set up CI/CD pipeline
   - Add Docker containerization
   - Implement database migration (if moving to real DB)

11. **Monitoring**
   - Add performance monitoring
   - Implement error tracking (Sentry, etc.)
   - Add analytics

## 📝 Notes

- Backend runs on port 4000, frontend on port 3000
- CORS is configured to allow requests from `http://localhost:3000`
