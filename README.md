# Storefront Backend API

A RESTful API for an online store built with Node.js, Express, TypeScript, and PostgreSQL.

## Technologies

- **Node.js** - Runtime environment
- **Express** - Web framework
- **TypeScript** - Programming language
- **PostgreSQL** - Database
- **JWT** - Authentication
- **Bcrypt** - Password hashing
- **Jasmine** - Testing framework
- **db-migrate** - Database migrations
- **Supertest** - API testing

## Setup Instructions

### Prerequisites

- Node.js (v14 or higher)
- PostgreSQL
- Docker (optional)

### Installation

1. Clone the repository:

```bash
git clone <repository-url>
cd Storefront-Backend
```

2. Install dependencies:

```bash
npm install
```

3. Set up environment variables:

```bash
cp .env.example .env
```

4. Update the `.env` file with your database credentials:

```env
POSTGRES_HOST=localhost
POSTGRES_DB=storefront_dev
POSTGRES_DB_TEST=storefront_test
POSTGRES_USER=postgres
POSTGRES_PASSWORD=postgres
BCRYPT_PASSWORD=your-pepper-here
SALT_ROUNDS=10
TOKEN_SECRET=your-secret-token-here
ENV=dev
PORT=3000
```

5. Create the databases:

```bash
# Connect to PostgreSQL and create databases
createdb storefront_dev
createdb storefront_test
```

6. Run database migrations:

```bash
db-migrate up
```

7. Build the TypeScript files:

```bash
npm run build
```

8. Start the server:

```bash
npm start
```

The server will run on `http://localhost:3000`

## API Endpoints

### Users

- `POST /users` - Create a new user
- `GET /users/:id` - Get user by id (authenticated)
- `GET /users` - Get all users (authenticated)
- `POST /users/authenticate` - Authenticate a user

### Products

- `GET /products` - Get all products
- `GET /products/:id` - Get product by id
- `POST /products` - Create a product (authenticated)
- `PUT /products/:id` - Update a product (authenticated)
- `DELETE /products/:id` - Delete a product (authenticated)

### Orders

- `GET /orders` - Get all orders (authenticated)
- `GET /orders/:id` - Get order by id (authenticated)
- `POST /orders` - Create an order (authenticated)
- `PUT /orders/:id` - Update an order (authenticated)
- `DELETE /orders/:id` - Delete an order (authenticated)

### Order Products

- `GET /order-products` - Get all order products (authenticated)
- `GET /order-products/:id` - Get order product by id (authenticated)
- `POST /order-products` - Create an order product (authenticated)
- `PUT /order-products/:id` - Update an order product (authenticated)
- `DELETE /order-products/:id` - Delete an order product (authenticated)

## Authentication

All authenticated routes require a JWT token in the Authorization header:

```
Authorization: Bearer <token>
```

To get a token:

1. Create a user via `POST /users`
2. Authenticate via `POST /users/authenticate`

Both endpoints return a token in the response.

## Database Schema

### users

- id: SERIAL PRIMARY KEY
- username: VARCHAR(100) UNIQUE NOT NULL
- first_name: VARCHAR(100) NOT NULL
- last_name: VARCHAR(100) NOT NULL
- password_digest: VARCHAR(255) NOT NULL

### products

- id: SERIAL PRIMARY KEY
- name: VARCHAR(100) NOT NULL
- price: DECIMAL(10, 2) NOT NULL
- category: VARCHAR(50)

### orders

- id: SERIAL PRIMARY KEY
- user_id: INTEGER REFERENCES users(id) ON DELETE CASCADE
- status: VARCHAR(20) NOT NULL
- created_at: TIMESTAMP DEFAULT CURRENT_TIMESTAMP
- updated_at: TIMESTAMP DEFAULT CURRENT_TIMESTAMP

### order_products

- id: SERIAL PRIMARY KEY
- order_id: INTEGER REFERENCES orders(id) ON DELETE CASCADE
- product_id: INTEGER REFERENCES products(id) ON DELETE CASCADE
- quantity: INTEGER NOT NULL

## Testing

Run all tests:

```bash
npm test
```

Tests are located in:

- Model tests: `src/models/*.spec.ts`
- Handler tests: `src/handlers/*_handler.spec.ts`

## Development

Run in development mode with hot reload:

```bash
npm run dev
```

Watch and rebuild on changes:

```bash
npm run build
```

## Database Migrations

Create a new migration:

```bash
db-migrate create <migration-name>
```

Run migrations:

```bash
db-migrate up
```

Rollback migrations:

```bash
db-migrate down
```

## Environment Variables

| Variable          | Description                 | Default         |
| ----------------- | --------------------------- | --------------- |
| POSTGRES_HOST     | PostgreSQL host             | localhost       |
| POSTGRES_DB       | Development database name   | storefront_dev  |
| POSTGRES_DB_TEST  | Test database name          | storefront_test |
| POSTGRES_USER     | PostgreSQL user             | postgres        |
| POSTGRES_PASSWORD | PostgreSQL password         | postgres        |
| BCRYPT_PASSWORD   | Pepper for password hashing | -               |
| SALT_ROUNDS       | Number of salt rounds       | 10              |
| TOKEN_SECRET      | Secret for JWT tokens       | -               |
| ENV               | Environment (dev/test/prod) | dev             |
| PORT              | Server port                 | 3000            |

## Scripts

- `npm run build` - Build TypeScript files
- `npm start` - Start the server
- `npm run dev` - Run in development mode
- `npm test` - Run tests
- `npm run test:watch` - Run tests in watch mode

## License

MIT
