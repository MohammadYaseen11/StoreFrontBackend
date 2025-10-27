# API Requirements

## API Endpoints

### Users

- `POST /users` - Create a new user
- `GET /users/:id` - Get user by id
- `GET /users` - Get all users (authenticated)
- `POST /users/:id` - Authenticate a user

### Products

- `GET /products` - Get all products
- `GET /products/:id` - Get product by id
- `POST /products` - Create a product (authenticated)

### Orders

- `GET /orders` - Get all orders (authenticated)
- `GET /orders/:id` - Get order by id (authenticated)
- `POST /orders` - Create an order (authenticated)
- `POST /orders/:id/products` - Add product to order (authenticated)

### Order Products

- `GET /order-products` - Get all order products (authenticated)
- `GET /order-products/:id` - Get order product by id (authenticated)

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

## Authentication

All authenticated routes require a JWT token in the Authorization header as:
`Bearer <token>`
