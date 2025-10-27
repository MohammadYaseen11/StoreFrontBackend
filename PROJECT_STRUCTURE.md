# Storefront Backend - Project Structure

## Directory Structure

```
Storefront-Backend/
├── src/
│   ├── database.ts              # Database connection module
│   ├── server.ts                # Express server setup and routes
│   ├── middleware/
│   │   └── auth.ts              # JWT authentication middleware
│   ├── models/                  # Database models
│   │   ├── user.ts
│   │   ├── user.spec.ts
│   │   ├── product.ts
│   │   ├── product.spec.ts
│   │   ├── order.ts
│   │   ├── order.spec.ts
│   │   ├── order-product.ts
│   │   └── order-product.spec.ts
│   ├── handlers/                # Request handlers
│   │   ├── users.ts
│   │   ├── user_handler.spec.ts
│   │   ├── products.ts
│   │   ├── product_handler.spec.ts
│   │   ├── orders.ts
│   │   ├── order_handler.spec.ts
│   │   ├── order-products.ts
│   │   └── order-product_handler.spec.ts
│   └── routes/                  # Route definitions
│       ├── users.ts
│       ├── products.ts
│       ├── orders.ts
│       └── order-products.ts
├── migrations/                  # Database migrations
│   ├── 20240101000001-create-users.js
│   ├── 20240101000002-create-products.js
│   ├── 20240101000003-create-orders.js
│   └── 20240101000004-create-order-products.js
├── dist/                        # Compiled JavaScript files
├── node_modules/                # Dependencies
├── .env                         # Environment variables (not in git)
├── .env.example                 # Example environment variables
├── .gitignore                   # Git ignore rules
├── docker-compose.yml           # Docker setup for PostgreSQL
├── database.json                # Database configuration for migrations
├── jasmine.json                 # Jasmine test configuration
├── package.json                 # Node.js dependencies and scripts
├── tsconfig.json                # TypeScript configuration
├── README.md                    # Project documentation
└── REQUIREMENTS.md              # API requirements and schema
```

## File Descriptions

### Core Files

- **src/server.ts**: Main entry point for the Express application
- **src/database.ts**: PostgreSQL connection pool configuration
- **src/middleware/auth.ts**: JWT authentication and token generation

### Models

Each model file (in `src/models/`) contains:

- Interface definition for the data type
- CRUD operations (create, read, update, delete)
- Database queries specific to that model

### Handlers

Each handler file (in `src/handlers/`) contains:

- Request/Response handling logic
- Integration with models
- Error handling

### Routes

Each route file (in `src/routes/`) contains:

- Endpoint definitions
- Middleware application (authentication)
- Route handler mapping

### Tests

Test files are co-located with their source files:

- Model tests: `*.spec.ts` files in `src/models/`
- Handler tests: `*_handler.spec.ts` files in `src/handlers/`

### Migrations

Migration files in `migrations/` create and manage database schema:

- Up migration: Creates tables and relationships
- Down migration: Removes tables (for rollback)

## Naming Conventions

- **Files**: kebab-case for routes and handlers, camelCase for models
- **Classes**: PascalCase
- **Functions/Variables**: camelCase
- **Database Tables**: snake_case
- **Constants**: UPPER_SNAKE_CASE

## Key Design Patterns

1. **MVC Architecture**: Models, Handlers (Controllers), Routes (Views)
2. **Middleware Pattern**: Authentication, error handling
3. **Repository Pattern**: Models abstract database operations
4. **Dependency Injection**: Models and handlers are instantiated in routes
