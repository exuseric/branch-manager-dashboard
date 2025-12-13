# Frontend - Branch Manager Dashboard

Next.js 16 frontend application for the Branch Manager Dashboard.

## 🚀 Quick Start

### Prerequisites

- Node.js 20 or higher
- npm, yarn, pnpm, or bun

### Installation

```bash
npm install
```

### Environment Setup

Create a `.env` file in the `frontend` directory:

```env
NEXT_PUBLIC_API_URL=http://localhost:4000
```

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for Production

```bash
npm run build
npm start
```

## 📦 Tech Stack

- **Next.js 16** - React framework with App Router
- **TypeScript** - Type safety
- **React 19** - UI library
- **Tailwind CSS 4** - Styling
- **Zustand** - Client state management
- **TanStack Query** - Server state management
- **Nivo** - Chart library (Bar, Line, Pie)
- **Radix UI** - Accessible UI primitives
- **date-fns** - Date utilities

## 📁 Project Structure

```
frontend/
├── app/                        # Next.js App Router
│   ├── (pages)/                # Route groups
│   │   ├── (homepage)/           # Homepage route group
│   │   │   ├── components/       # Page-specific components
│   │   │   └── actions/          # Server actions
│   │   ├── error.tsx           # Page-level error boundary
│   │   └── page.tsx            # Homepage
│   ├── error.tsx              `# Root error boundary
│   ├── layout.tsx              # Root layout
│   ├── providers.tsx           # Global providers
│   └── globals.css             # Global styles
│
├── components/
│   ├── global/                 # App-wide components
│   │   ├── app-sidebar/          # Sidebar navigation
│   │   ├── app-topbar/           # Top navigation bar
│   │   └── app-footer/           # Footer
│   ├── shared/                 # Reusable components
│   │   ├── bar-chart.tsx         # Bar chart component
│   │   ├── line-chart.tsx        # Line chart component
│   │   ├── donut-chart.tsx       # Donut chart component
│   │   ├── error-boundary.tsx    # Error boundary component
│   │   ├── query-error.tsx       # Query error component
│   │   └── tab-table/            # Tabbed table component
│   └── ui/                     # Base UI components
│       ├── button.tsx
│       ├── calendar.tsx
│       ├── dropdown-menu.tsx
│       └── ...
│
├── data-access/               # API client functions
│   ├── agents.ts               # Agent-related API calls
│   └── branches.ts             # Branch-related API calls
│
├── store/                     # Zustand stores
│   ├── data-store.ts           # Dashboard data store
│   └── filter-store.ts         # Filter state store
│
├── lib/                       # Utility functions
│   ├── format-agent-stats.ts
│   ├── format-branch-stats.ts
│   ├── format-currency.ts
│   ├── format-date.ts
│   └── utils.ts
│
├── hooks/                      # Custom React hooks
│   ├── use-dynamic-query-params.ts
│   └── use-mobile.ts
│
└── types.ts                    # TypeScript type definitions
```

## 🏗 Architecture

### Component Architecture

The application follows a component hierarchy:

1. **Layout Components** (`app/layout.tsx`)
   - Root layout with sidebar, topbar, and footer
   - Wraps all pages

2. **Page Components** (`app/(pages)/page.tsx`)
   - Server components that compose feature components
   - Handle data fetching at the page level

3. **Feature Components** (`app/(pages)/(homepage)/components/`)
   - Self-contained feature modules
   - Mix of server and client components

4. **Shared Components** (`components/shared/`)
   - Reusable UI components
   - Charts, tables, error boundaries

5. **UI Components** (`components/ui/`)
   - Base UI primitives
   - Built on Radix UI

### State Management

**Server State (React Query)**
- API data fetching
- Caching and synchronization
- Error handling and retries

**Client State (Zustand)**
- Filter selections
- UI state
- Local data store

### Error Handling

Multiple layers of error boundaries:

1. **Root Error Boundary** (`app/error.tsx`)
   - Catches errors in the entire app
   - Provides fallback UI

2. **Page Error Boundary** (`app/(pages)/error.tsx`)
   - Catches errors in page components
   - Allows page-level recovery

3. **Component Error Boundary** (`components/shared/error-boundary.tsx`)
   - Catches errors in specific components
   - Prevents full app crash

4. **Query Error Component** (`components/shared/query-error.tsx`)
   - Handles React Query errors
   - Provides retry functionality

### Data Fetching Patterns

**Server Components (Default)**
```typescript
// Server component - fetches data directly
export default async function StatsBanner() {
  const data = await getAgentStatsAction();
  return <StatsBanner data={data} />;
}
```

**Client Components with React Query**
```typescript
// Client component - uses React Query
"use client";
export default function Stat({ defaultData }) {
  const { data, error } = useQuery({
    queryKey: ["stats"],
    queryFn: () => getAgentStatsAction(),
    initialData: defaultData,
  });
  // ...
}
```

## 🎨 Styling

The application uses Tailwind CSS with:
- Custom color scheme defined in `globals.css`
- Responsive breakpoints (mobile-first)
- Custom utility classes for common patterns
- Dark mode support (prepared but not fully implemented)

### Key Styling Patterns

- **Banners**: `.default-banner` class for consistent card styling
- **Charts**: Responsive containers with proper aspect ratios
- **Tables**: Clean, minimal styling with hover states
- **Forms**: Consistent input and button styling

## 🔧 Development

### Adding a New Component

1. Determine if it should be a server or client component
2. Place in appropriate directory:
   - Page-specific: `app/(pages)/(homepage)/components/`
   - Shared: `components/shared/`
   - UI primitive: `components/ui/`
3. Add TypeScript types
4. Add error handling if needed

### Adding a New API Call

1. Add function to `data-access/agents.ts` or `data-access/branches.ts`
2. Add error handling with try-catch
3. Create server action in `app/(pages)/(homepage)/actions/actions.ts`
4. Use in components via React Query or server components

### Adding a New Filter

1. Add filter UI component
2. Update `filter-store.ts` if needed
3. Update `getFilteredAction` to handle new filter
4. Update backend to process filter

## 🐛 Troubleshooting

### Common Issues

**API Connection Errors**
- Ensure backend is running on port 4000
- Check `NEXT_PUBLIC_API_URL` in `.env.local`
- Verify CORS settings in backend

**Build Errors**
- Clear `.next` directory: `rm -rf .next`
- Reinstall dependencies: `rm -rf node_modules && npm install`
- Check TypeScript errors: `npm run build`

**Chart Not Rendering**
- Ensure data is in correct format
- Check browser console for errors
- Verify Nivo chart props

**Filter Not Working**
- Check filter store state
- Verify filter is connected to store
- Check API endpoint receives filter params

## 📝 Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

## 🔍 Key Features

### Implemented

- ✅ Dashboard layout with sidebar and topbar
- ✅ Four KPI cards with trends
- ✅ Interactive charts (Line, Bar, Donut)
- ✅ Data tables with rankings
- ✅ Filter system (Agent, Branch, Date Range UI)
- ✅ Responsive design
- ✅ Error boundaries
- ✅ Loading states
- ✅ State management

### Partially Implemented

- ⚠️ Date range filter (UI done, needs store integration)
- ⚠️ Product filter (UI ready, needs data)
- ⚠️ Segment filter (UI ready, needs data)
- ⚠️ Campaign filter (not in UI yet)

## 🚀 Performance Considerations

- Server components used by default for better performance
- React Query caching reduces unnecessary API calls

## 📚 Additional Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [React Query Documentation](https://tanstack.com/query/latest)
- [Nivo Charts](https://nivo.rocks/)
- [Tailwind CSS](https://tailwindcss.com/)
- [Zustand](https://zustand-demo.pmnd.rs/)
