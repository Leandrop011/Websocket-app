<p align="center">
  <a href="https://nestjs.com/" target="_blank"><img src="https://nestjs.com/img/logo-small.svg" width="120" alt="NestJS Logo" /></a>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/NestJS-E0234E?style=for-the-badge&logo=nestjs&logoColor=white" alt="NestJS" />
  <img src="https://img.shields.io/badge/JWT-000000?style=for-the-badge&logo=jsonwebtokens&logoColor=white" alt="JWT" />
  <img src="https://img.shields.io/badge/WebSockets-010101?style=for-the-badge&logoColor=white" alt="WebSockets" />
  <img src="https://img.shields.io/badge/PostgreSQL-4169E1?style=for-the-badge&logo=postgresql&logoColor=white" alt="PostgreSQL" />
  <img src="https://img.shields.io/badge/Docker-2496ED?style=for-the-badge&logo=docker&logoColor=white" alt="Docker" />
</p>

# WebSocket App

A Node.js application built with **NestJS** whose goal is to show how **WebSockets** are used in a real backend. It includes a secure user authentication layer based on **JSON Web Tokens (JWT)**.

## How it works

The application currently handles **user authentication** and **role-based authorization** with JWT:

- **Register**: saves a new user in the database and returns a JWT.
- **Login**: checks the user's email and password and returns a new JWT.
- **Check status**: verifies the JWT sent as a Bearer token and returns the user's data along with a renewed JWT.

### Authentication and authorization

Protected routes use a custom decorator that can work in two ways:

- **Without roles**: it only authenticates the user by validating the JWT.
- **With roles**: after authenticating the user, it checks that the user has at least one of the roles the route requires. If not, the request is rejected.

### User entity

Users are stored in PostgreSQL with the following fields:

| Field      | Description                 |
|------------|-----------------------------|
| `id`       | Unique identifier           |
| `email`    | User's email, used to log in |
| `password` | User's password             |
| `fullName` | User's full name            |
| `roles`    | Roles assigned to the user  |

## Tech stack

- [NestJS](https://nestjs.com/) with TypeScript
- [PostgreSQL](https://www.postgresql.org/) as the database
- [Docker Compose](https://docs.docker.com/compose/) to run the database
- JSON Web Tokens (JWT) for authentication
- [Yarn](https://yarnpkg.com/) as the package manager

## Getting started

### 1. Clone the repository and install the dependencies

```bash
git clone https://github.com/Leandrop011/websocket-app.git
cd websocket-app
yarn install
```

### 2. Set up the environment variables

Copy the `.env.template` file, rename the copy to `.env` and fill it in by following the instructions inside the template. It contains the database settings and the JWT secret.

```bash
cp .env.template .env
```

| Variable         | Description                              |
|------------------|------------------------------------------|
| `DB_PASSWORD`    | PostgreSQL password                      |
| `DB_NAME`        | Database name                            |
| `DB_HOST`        | Database host (`localhost` by default)   |
| `DB_PORT`        | Database port                            |
| `DB_USERNAME`    | PostgreSQL user                          |
| `PORT`           | Port where the app runs (`3000`)         |
| `JWT_SECRET`     | Secret used to sign the JWT              |
| `JWT_EXPIRES_IN` | JWT expiration time (for example `2h`)   |

To generate a secure `JWT_SECRET`:

```bash
node -e "console.log(require('crypto').randomBytes(64).toString('hex'))"
```

### 3. Start the database

The project includes a `docker-compose.yaml` file that runs PostgreSQL:

```bash
docker compose up -d
```

### 4. Run the app

```bash
# development
yarn start:dev

# production
yarn build
yarn start:prod
```

## API endpoints

Base URL: `http://localhost:3000/api`

| Method | Endpoint             | Description                        | Auth |
|--------|----------------------|------------------------------------|------|
| POST   | `/api/auth/register` | Register a new user, returns a JWT | No   |
| POST   | `/api/auth/login`    | Log in, returns a new JWT          | No   |
| GET    | `/api/auth/check-status` | Verifies the JWT and returns the user's data with a renewed JWT | Bearer token |

## Author

**Leandro Pozo**, [GitHub @Leandrop011](https://github.com/Leandrop011)