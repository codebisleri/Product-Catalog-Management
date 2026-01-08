# Product Catalog Management API

A RESTful API built with Node.js, Express, and MongoDB for managing a product catalog.

## Features

- **Search**: Search products by name or description using regex.
- **Filter**: Filter products by category.
- **Pagination**: Return paginated results with metadata.
- **Aggregation**: Uses MongoDB aggregation pipeline for efficient querying.
- **Security**:
  - JWT Authentication for management operations (POST, PUT, DELETE).
  - Role-based authorization (Admin only).
  - Password hashing with Bcrypt.
  - Security headers with Helmet.
  - Input validation with Express-Validator.

## Setup

1. **Install Dependencies**:
   ```bash
   npm install
   ```

2. **Environment Variables**:
   Create a `.env` file in the root directory (one has been created for you).
   ```env
   PORT=5000
   MONGODB_URI=mongodb://localhost:27017/product_catalog
   JWT_SECRET=your_super_secret_key
   NODE_ENV=development
   ```

3. **Seed Database**:
   ```bash
   # Import sample products
   node seeder.js -i

   # Delete all data
   node seeder.js -d
   ```

4. **Run Server**:
   ```bash
   npm run dev
   ```

## API Endpoints

### Auth
- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login and get JWT token

### Products
- `GET /api/products` - Get all products (supports search, category, pagination)
  - Query Params: `search`, `category`, `page`, `limit`, `sortBy`, `order`
- `GET /api/products/:id` - Get a single product
- `POST /api/products` - Create a product (Admin only)
- `PUT /api/products/:id` - Update a product (Admin only)
- `DELETE /api/products/:id` - Delete a product (Admin only)

## Example Query
`GET /api/products?search=iphone&category=Electronics&page=1&limit=5`
