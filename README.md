# OneStore - E-Commerce Application

OneStore is an e-commerce web application inspired by modern online shopping platforms. Customers can browse products, search the catalogue, manage a cart and wishlist, maintain delivery addresses and place and manage orders. Administrators have dedicated tools for managing products, categories, inventory and orders.

The project is built with **React and Vite** on the frontend and **Java 17, Spring Boot, Spring Security, JWT, and MySQL** on the backend.

## Table of Contents

- [Screenshots](#screenshots)
- [Features](#features)
- [Technology Stack](#technology-stack)
- [Application Architecture](#application-architecture)
- [Project Structure](#project-structure)
- [Prerequisites](#prerequisites)
- [Getting Started](#getting-started)
  - [1. Clone the Repository](#1-clone-the-repository)
  - [2. Configure the Database and Backend](#2-configure-the-database-and-backend)
  - [3. Configure and Run the Frontend](#3-configure-and-run-the-frontend)
- [Demo Accounts](#demo-accounts)
- [API Reference](#api-reference)
- [Authentication and Authorization](#authentication-and-authorization)
- [Build and Test](#build-and-test)

---

## Screenshots

### Customer Experience

| Home Page |

|---|---|

| ![OneStore home page](screenshots/home-page.png) |

| Product Listing |
|---|---|
| ![Product listing page](screenshots/products-page.png) |

| Product Details |
|---|---|
| ![Product details page](screenshots/product-details.png) |

| Shopping Cart |
|---|---|
| ![Shopping cart page](screenshots/cart-page.png) |

| Login / Registration |
|---|---|
| ![Authentication page](screenshots/auth-page.png) |

---

## Features

### Customer

- Register and log in.
- Browse the product catalogue and categories.
- Search for products and view product details.
- Add products to and remove products from the shopping cart.
- Update cart item quantities.
- Save and remove wishlist items.
- Manage delivery addresses.
- Proceed through checkout and place orders.
- View order history and order details.
- Cancel eligible orders.
- View and manage account profile information.

### Administrator

- Access role-protected admin pages.
- View dashboard statistics.
- Create, update, and delete products.
- Manage product categories.
- View customer orders.
- Update order statuses.

### Backend

- REST API built with Spring Boot.
- JWT-based authentication.
- Role-based authorization using Spring Security.
- Persistence through Spring Data JPA and Hibernate.
- MySQL database integration.
- Request validation and centralized exception handling.
- Initial roles, demo users, categories, and sample products seeded at startup when the relevant tables are empty.

---

## Technology Stack

### Frontend

| Technology | Purpose |
|---|---|
| React 19 | User interface |
| Vite | Development server and production build |
| Tailwind CSS 4 | Styling |
| React Router 7 | Client-side routing |
| Axios | HTTP communication |
| JavaScript (ES modules) | Application logic |
| Oxlint | Code linting |

### Backend

| Technology | Purpose |
|---|---|
| Java 17 | Programming language |
| Spring Boot 4.2.0 | Application framework |
| Spring Web MVC | REST endpoints |
| Spring Security | Authentication and authorization |
| JSON Web Token (JJWT 0.12.6) | Token-based authentication |
| Spring Data JPA | Data access |
| Hibernate | ORM |
| Jakarta Validation | Request validation |
| MySQL Connector/J | MySQL connectivity |
| Lombok | Boilerplate reduction |
| Maven | Build and dependency management |

### Database

- MySQL 8.0 or later
- Hibernate-managed schema updates (`spring.jpa.hibernate.ddl-auto=update`)

---

## Application Architecture

OneStore uses a frontend–backend architecture. The React application sends HTTP requests to the Spring Boot REST API. The backend applies security rules and business logic, then uses Spring Data JPA to read from and write to MySQL.

```text
┌─────────────────────────────┐
│         Customer / Admin    │
└──────────────┬──────────────┘
               │
               ▼
┌─────────────────────────────┐
│       React + Vite SPA      │
│  React Router · Tailwind    │
│           Axios             │
└──────────────┬──────────────┘
               │ HTTP / REST (/api)
               ▼
┌─────────────────────────────┐
│       Spring Boot API       │
│ Controllers                 │
│ Services                    │
│ Repositories                │
│ Spring Security + JWT       │
└──────────────┬──────────────┘
               │ Spring Data JPA
               ▼
┌─────────────────────────────┐
│          MySQL              │
│ Users · Products · Orders   │
│ Cart · Wishlist · Addresses│
└─────────────────────────────┘
```

### Backend layers

- **Controllers:** Define REST endpoints and handle HTTP requests.
- **Services:** Implement application and business operations.
- **Repositories:** Provide database access through Spring Data JPA.
- **Entities:** Represent persisted domain data.
- **DTOs:** Define request and response data structures.
- **Security:** Configure access rules and JWT authentication.
- **Exception handling:** Return consistent API error responses.

---

## Project Structure

```text
onestore/
├── onestore-backend/
│   ├── src/
│   │   ├── main/
│   │   │   ├── java/com/onestore/
│   │   │   │   ├── config/
│   │   │   │   ├── controller/
│   │   │   │   ├── dto/
│   │   │   │   │   ├── request/
│   │   │   │   │   └── response/
│   │   │   │   ├── entity/
│   │   │   │   │   └── enums/
│   │   │   │   ├── exception/
│   │   │   │   ├── mapper/
│   │   │   │   ├── repository/
│   │   │   │   ├── security/
│   │   │   │   ├── service/
│   │   │   │   │   └── impl/
│   │   │   │   └── OneStoreApplication.java
│   │   │   └── resources/
│   │   │       ├── application.properties.example
│   │   │       └── schema-init.sql
│   │   └── test/
│   ├── .mvn/
│   ├── mvnw
│   ├── mvnw.cmd
│   └── pom.xml
│
├── onestore-frontend/
│   ├── public/
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   ├── context/
│   │   ├── data/
│   │   ├── layouts/
│   │   ├── pages/
│   │   │   └── admin/
│   │   ├── routes/
│   │   ├── services/
│   │   ├── utils/
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── .env.example
│   ├── package.json
│   └── vite.config.js
│
├── screenshots/                 # Add application screenshots here
├── .gitignore
└── README.md
```

---

## Prerequisites

Install the following before running the project:

| Software | Version |
|---|---|
| Java JDK | 17 or later |
| Node.js | 20 or later |
| npm | Included with Node.js |
| MySQL | 8.0 or later |
| Git | Recommended |
| Maven | Optional; Maven Wrapper is included |

Check your installations:

```bash
java -version
node --version
npm --version
mysql --version
```

---

## Getting Started

### 1. Clone the Repository

```bash
git clone https://github.com/YOUR_USERNAME/onestore.git
cd onestore
```

Replace `YOUR_USERNAME` with your GitHub username and adjust the repository URL if your repository has a different name.

### 2. Configure the Database and Backend

Start your MySQL server and create the database:

```sql
CREATE DATABASE onestore_db;
```

Go to the backend directory:

```bash
cd onestore-backend
```

Create your local configuration file by copying the example:

**Windows (Command Prompt):**

```bat
copy src\main\resources\application.properties.example src\main\resources\application.properties
```

**Linux / macOS:**

```bash
cp src/main/resources/application.properties.example src/main/resources/application.properties
```

Open `src/main/resources/application.properties` and set your MySQL username, password, and a secure JWT secret.

The example configuration uses these properties:

```properties
server.port=8080

spring.datasource.url=jdbc:mysql://localhost:3306/onestore_db?createDatabaseIfNotExist=true&useSSL=false&allowPublicKeyRetrieval=true&serverTimezone=UTC
spring.datasource.username=YOUR_MYSQL_USERNAME
spring.datasource.password=YOUR_MYSQL_PASSWORD

spring.jpa.hibernate.ddl-auto=update

jwt.secret=CHANGE_THIS_TO_A_LONG_RANDOM_SECRET_KEY_AT_LEAST_256_BITS
jwt.expiration-ms=86400000
```

Run the backend from the `onestore-backend` directory:

**Windows:**

```bat
mvnw.cmd spring-boot:run
```

**Linux / macOS:**

```bash
./mvnw spring-boot:run
```

Alternatively, if Maven is installed:

```bash
mvn spring-boot:run
```

The backend runs at:

- API base URL: `http://localhost:8080/api`
- Health check: `http://localhost:8080/api/health`

### 3. Configure and Run the Frontend

Open a second terminal and navigate to the frontend directory from the repository root:

```bash
cd onestore-frontend
```

Install dependencies:

```bash
npm install
```

Create a local environment file from the example if needed:

**Windows (Command Prompt):**

```bat
copy .env.example .env
```

**Linux / macOS:**

```bash
cp .env.example .env
```

The supplied `.env.example` leaves `VITE_API_BASE_URL` empty so that local `/api` requests use the Vite proxy. The proxy forwards requests to `http://localhost:8080`.

Start the frontend:

```bash
npm run dev
```

Open the application at:

```text
http://localhost:5173
```

Keep the backend and frontend running in separate terminals while using the application.

---

## Demo Accounts

The backend `DataSeeder` creates the following demo accounts when the user table is empty:

| Role | Email | Password |
|---|---|---|
| Customer | `customer@onestore.com` | `password123` |
| Admin | `admin@onestore.com` | `admin123` |

The seeder also creates the customer/admin roles, sample categories, and sample products when the corresponding tables are empty.

> These credentials are for local development and demonstration only. Do not use them in a production deployment.

---

## API Reference

The API endpoints below are based on the controller mappings in the backend source. Endpoints that require authentication or administrator access are subject to the application's Spring Security configuration.

### Health

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/health` | Backend health check |

### Authentication

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/register` | Register a user |
| POST | `/api/auth/login` | Log in |
| GET | `/api/auth/me` | Get the current authenticated user |

### Products

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/products` | Get products |
| GET | `/api/products/{id}` | Get a product by ID |
| GET | `/api/products/category/{categoryId}` | Get products in a category |
| GET | `/api/products/search` | Search products |

### Categories

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/categories` | Get categories |
| GET | `/api/categories/{id}` | Get a category by ID |

### Cart

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/cart` | Get the cart |
| POST | `/api/cart/items` | Add an item |
| PUT | `/api/cart/items/{itemId}` | Update a cart item |
| DELETE | `/api/cart/items/{itemId}` | Remove a cart item |
| DELETE | `/api/cart` | Clear the cart |

### Wishlist

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/wishlist` | Get the wishlist |
| POST | `/api/wishlist/items/{productId}` | Add a product |
| DELETE | `/api/wishlist/items/{productId}` | Remove a product |

### Addresses

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/addresses` | Get addresses |
| POST | `/api/addresses` | Create an address |
| PUT | `/api/addresses/{id}` | Update an address |
| DELETE | `/api/addresses/{id}` | Delete an address |

### Orders

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/orders` | Place an order |
| GET | `/api/orders` | Get the current user's orders |
| GET | `/api/orders/{orderId}` | Get an order by ID |
| PATCH | `/api/orders/{orderId}/cancel` | Cancel an order |

### Admin

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/admin/dashboard` | Get dashboard statistics |
| GET | `/api/admin/products` | Get products for administration |
| POST | `/api/admin/products` | Create a product |
| PUT | `/api/admin/products/{id}` | Update a product |
| DELETE | `/api/admin/products/{id}` | Delete a product |
| GET | `/api/admin/categories` | Get categories for administration |
| POST | `/api/admin/categories` | Create a category |
| PUT | `/api/admin/categories/{id}` | Update a category |
| DELETE | `/api/admin/categories/{id}` | Delete a category |
| GET | `/api/admin/orders` | Get orders for administration |
| PATCH | `/api/admin/orders/{orderId}/status` | Update an order status |

---

## Authentication and Authorization

The backend uses Spring Security and JSON Web Tokens (JWT).

At a high level:

1. A user submits registration or login details.
2. The backend processes the authentication request.
3. On successful login, the backend returns an authentication response containing a token.
4. The frontend uses the token when making authenticated API requests.
5. Spring Security and the backend authorization rules protect restricted operations.

The application defines customer and administrator roles. Frontend protected routes improve navigation and user experience, while backend security is responsible for enforcing access control.

---

## Build and Test

### Backend

From `onestore-backend`:

Run the test suite:

```bash
./mvnw test
```

On Windows:

```bat
mvnw.cmd test
```

Package the application:

```bash
./mvnw clean package
```

### Frontend

From `onestore-frontend`:

Run the linter:

```bash
npm run lint
```

Create a production build:

```bash
npm run build
```

Preview the production build locally:

```bash
npm run preview
```

---