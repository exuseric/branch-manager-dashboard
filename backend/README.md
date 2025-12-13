# Backend - Branch Manager Dashboard API

Hono-based REST API server for the Branch Manager Dashboard.

## 🚀 Quick Start

### Prerequisites

- Node.js 20 or higher
- npm, yarn, pnpm, or bun

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

The server will start on `http://localhost:4000` with hot reload enabled.

### Build for Production

```bash
npm run build
npm start
```

## 📦 Tech Stack

- **Hono 4** - Fast web framework
- **TypeScript** - Type safety
- **Node.js** - Runtime
- **@hono/node-server** - Node.js server adapter
- **tsx** - TypeScript execution (development)

## 📁 Project Structure

```
backend/
├── src/
│   ├── index.ts                 # Application entry point
│   │
│   ├── routes/                  # API route handlers
│   │   └── dashboard.ts        # Dashboard API routes
│   │
│   ├── services/                # Business logic layer
│   │   ├── agent-service/      # Agent domain service
│   │   │   ├── agent-service.ts
│   │   │   ├── agent-repository.ts
│   │   │   └── utils/
│   │   ├── branch-service/     # Branch domain service
│   │   │   ├── branch-service.ts
│   │   │   ├── branch-repository.ts
│   │   │   └── utils/
│   │   ├── leads-service/      # Leads domain service
│   │   │   ├── leads-service.ts
│   │   │   └── leads-repository.ts
│   │   ├── dashboard-service/  # Facade service
│   │   │   └── dashboard-service.ts
│   │   └── base-state-manager.ts
│   │
│   ├── data/                    # Mock data (JSON files)
│   │   ├── agents.json
│   │   ├── branches.json
│   │   ├── leads.json
│   │   ├── products.json
│   │   └── index.ts            # Data access module
│   │
│   ├── types/                   # TypeScript type definitions
│   │   ├── types.ts            # Core types
│   │   ├── agent-types.ts
│   │   └── branch-types.ts
│   │
│   └── utils/                   # Utility functions
│       ├── aggregators.ts      # Data aggregation utilities
│       └── filters.ts          # Filtering utilities
│
└── tsconfig.json                # TypeScript configuration
```

## 🏗 Architecture

### Service-Oriented Architecture

The backend follows a service-oriented architecture with clear separation of concerns:

1. **Routes Layer** (`routes/`)
   - HTTP request/response handling
   - Parameter extraction
   - Response formatting

2. **Service Layer** (`services/`)
   - Business logic
   - Data aggregation
   - Domain-specific operations

3. **Repository Layer** (`services/*/repository.ts`)
   - Data access abstraction
   - Query building
   - Data transformation

4. **Data Layer** (`data/`)
   - Mock JSON data
   - Data access module

### Design Patterns

**Facade Pattern**
- `dashboard-service` acts as a facade
- Simplifies complex interactions between services
- Provides unified interface

**Repository Pattern**
- Data access abstracted through repositories
- Separates business logic from data access
- Makes testing easier

**Service Layer Pattern**
- Business logic in service classes
- Reusable across different routes
- Clear domain boundaries

## 🔌 API Endpoints

### Dashboard Endpoints

#### `GET /api/dashboard`
Main dashboard data endpoint with optional filters.

**Query Parameters:**
- `agentId` (number, optional) - Filter by agent ID
- `branchId` (number, optional) - Filter by branch ID
- `productId` (number, optional) - Filter by product ID
- `segment` (string, optional) - Filter by segment
- `campaign` (string, optional) - Filter by campaign
- `startDate` (string, optional) - Filter start date (ISO format)
- `endDate` (string, optional) - Filter end date (ISO format)

**Response:**
```json
{
  "data": [
    {
      "agent": { ... },
      "branch": { ... },
      "leads": [ ... ],
      "products": [ ... ]
    }
  ]
}
```

#### `GET /api/dashboard/agents`
Get all agents.

**Response:**
```json
{
  "data": [
    {
      "agent": {
        "id": 1,
        "name": "John Doe",
        "branchId": 1,
        "stats": { ... }
      }
    }
  ]
}
```

#### `GET /api/dashboard/agents/:agentId`
Get specific agent details.

**Response:**
```json
{
  "data": {
    "agent": { ... },
    "branch": { ... },
    "leads": [ ... ],
    "products": [ ... ]
  }
}
```

#### `GET /api/dashboard/agents/:agentId/leads`
Get leads for specific agent.

**Response:**
```json
{
  "data": {
    "agent": { ... },
    "leads": [ ... ]
  }
}
```

#### `GET /api/dashboard/branches`
Get all branches.

**Response:**
```json
{
  "data": [
    {
      "branch": {
        "id": 1,
        "name": "Branch A"
      }
    }
  ]
}
```

#### `GET /api/dashboard/branches/:branchId`
Get specific branch details.

**Response:**
```json
{
  "data": {
    "branch": { ... },
    "agents": [ ... ],
    "leads": [ ... ],
    "products": [ ... ]
  }
}
```

#### `GET /api/dashboard/branches/:branchId/leads`
Get leads for specific branch.

**Response:**
```json
{
  "data": {
    "branch": { ... },
    "leads": [ ... ]
  }
}
```

#### `GET /api/dashboard/branches/:branchId/agents`
Get agents for specific branch.

**Response:**
```json
{
  "data": {
    "branch": { ... },
    "agents": [ ... ]
  }
}
```

#### `GET /api/dashboard/branches/:branchId/products`
Get products for specific branch.

**Response:**
```json
{
  "data": {
    "branch": { ... },
    "products": [ ... ]
  }
}
```

## 📊 Data Model

### Agent
```typescript
{
  id: number;
  name: string;
  branchId: number;
  stats: {
    totalLeads: number;
    contactedLeads: number;
    conversionRate: number;
    turnaroundDays: number;
  }
}
```

### Branch
```typescript
{
  id: number;
  name: string;
}
```

### Lead
```typescript
{
  id: number;
  agentId: number;
  productId: number;
  customerName: string;
  status: string;
  createdAt: string;
  lastUpdated: string;
  notes: string;
  revenue: number;
  contactedAt?: string;
  convertedAt?: string;
  campaign?: string;
  contacted: boolean;
}
```

### Product
```typescript
{
  id: number;
  name: string;
  category: string;
  segment: string;
  avgProcessingTimeDays: number;
  revenuePerConversion: number;
}
```

## 🔧 Development

### Adding a New Endpoint

1. **Define Route Handler** in `routes/dashboard.ts`:
```typescript
dashboard.get("/new-endpoint", async (c) => {
  const params = c.req.query();
  // Handle request
  return c.json({ data: result }, 200);
});
```

2. **Add Service Method** if needed:
```typescript
// In appropriate service file
async newMethod(params) {
  // Business logic
  return result;
}
```

3. **Add Types** in `types/` if needed

### Adding Filter Logic

1. **Update `DashboardFilters` type** in `types/types.ts`
2. **Update filter utilities** in `utils/filters.ts`
3. **Update service methods** to handle new filters
4. **Update route handler** to extract filter params

### Data Aggregation

Aggregation utilities are in `utils/aggregators.ts`:
- `turnaroundDays()` - Calculate average turnaround time
- `conversionRate()` - Calculate conversion rate
- `contacedtLeads()` - Count contacted leads

## 🐛 Error Handling

The API uses standard HTTP status codes:
- `200` - Success
- `400` - Bad Request
- `404` - Not Found
- `500` - Internal Server Error

Error responses follow this format:
```json
{
  "error": "Error message",
  "status": 500
}
```

## 🔒 CORS Configuration

CORS is configured to allow requests from `http://localhost:3000` (frontend).

To change the allowed origin, update `src/index.ts`:
```typescript
app.use("*", cors({ origin: "http://your-frontend-url" }));
```

## 📝 Scripts

- `npm run dev` - Start development server with hot reload
- `npm run build` - Compile TypeScript to JavaScript
- `npm start` - Run production build

## 🗄️ Data Source

Currently uses JSON files as mock data:
- `src/data/agents.json`
- `src/data/branches.json`
- `src/data/leads.json`
- `src/data/products.json`

Data is loaded at startup and kept in memory. Changes are not persisted.

## 🚧 Current Limitations

1. **Filter Implementation**
   - Only `agentId` and `branchId` filters fully implemented
   - Date range, product, segment, and campaign filters need implementation

2. **Comprehensive Endpoint**
   - `/api/dashboard` doesn't return complete dashboard data structure
   - Returns filtered results instead of aggregated dashboard view

3. **Data Persistence**
   - No database - data resets on server restart
   - No data validation
   - No data mutations (read-only)

## 🔮 Future Improvements

1. **Complete Filter Implementation**
   - Add date range filtering
   - Add product, segment, and campaign filtering
   - Optimize filter queries

2. **Comprehensive Dashboard Endpoint**
   - Return complete dashboard data in single response
   - Include KPIs, chart data, and table data
   - Optimize data aggregation

3. **Database Integration**
   - Replace JSON files with real database
   - Add data persistence
   - Add data validation

4. **Error Handling**
   - Add structured error responses
   - Add error logging
   - Add request validation

5. **Performance**
   - Add caching layer
   - Optimize data queries
   - Add pagination

6. **Testing**
   - Add unit tests for services
   - Add integration tests for routes

## 📚 Additional Resources

- [Hono Documentation](https://hono.dev/)
- [TypeScript Documentation](https://www.typescriptlang.org/docs/)
- [Node.js Documentation](https://nodejs.org/docs/)
