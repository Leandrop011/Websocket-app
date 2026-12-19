<p align="center">
  <a href="https://nestjs.com/" target="_blank"><img src="https://nestjs.com/img/logo-small.svg" width="120" alt="NestJS Logo" /></a>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/NestJS-E0234E?style=for-the-badge&logo=nestjs&logoColor=white" alt="NestJS" />
  <img src="https://img.shields.io/badge/Socket.io-010101?style=for-the-badge&logo=socketdotio&logoColor=white" alt="Socket.IO" />
  <img src="https://img.shields.io/badge/WebSockets-4A4A55?style=for-the-badge&logoColor=white" alt="WebSockets" />
  <img src="https://img.shields.io/badge/JWT-000000?style=for-the-badge&logo=jsonwebtokens&logoColor=white" alt="JWT" />
  <img src="https://img.shields.io/badge/PostgreSQL-4169E1?style=for-the-badge&logo=postgresql&logoColor=white" alt="PostgreSQL" />
  <img src="https://img.shields.io/badge/Docker-2496ED?style=for-the-badge&logo=docker&logoColor=white" alt="Docker" />
</p>

# WebSocket App Server

A Node.js application built with **NestJS** whose goal is to show how **WebSockets** are used in a real backend. It includes a real-time WebSocket server built with **Socket.IO** and a secure user authentication layer based on **JSON Web Tokens (JWT)**.

> 🔗 **Client repository:** [WebSocket Client](https://github.com/Leandrop011/ws-client), a Vite + TypeScript app to test this server.

## How it works

The application currently handles:

- **Real-time communication** with WebSockets through a NestJS gateway.
- **User authentication** and **role-based authorization** with JWT.

### WebSockets

The server exposes a WebSocket gateway with Socket.IO. The gateway works like a REST controller, but instead of HTTP routes it listens for events sent by the clients.

- **Connected clients:** every time a client connects or disconnects, the server updates its list of connected clients and sends it to everyone.
- **Messages:** when a client sends a message, the server receives it and emits it to the connected clients.

#### Events the server listens to

| Event | Payload | Description |
| --- | --- | --- |
| `connection` | | A client connects. It is added to the list of connected clients |
| `disconnect` | | A client disconnects. It is removed from the list of connected clients |
| `message-from-client` | `{ id: string, message: string }` | A client sends a message to the server |

#### Events the server emits

| Event | Payload | Description |
| --- | --- | --- |
| `clients-updated` | `string[]` | Updated list of connected clients' ids |
| `message-from-server` | `{ fullName: string, message: string }` | Message sent to the connected clients |

#### Connecting from a client

```typescript
import { Manager } from 'socket.io-client';

const manager = new Manager('http://localhost:3000/socket.io/socket.io.js');
const socket = manager.socket('/');

socket.on('clients-updated', (clients: string[]) => {
  console.log(clients);
});

socket.emit('message-from-client', { id: 'YO!', message: 'Hello' });
```

### Authentication and authorization

- **Register**: saves a new user in the database and returns a JWT.
- **Login**: checks the user's email and password and returns a new JWT.
- **Check status**: verifies the JWT sent as a Bearer token and returns the user's data along with a renewed JWT.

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
- [Socket.IO](https://socket.io/) for WebSockets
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

## WebSocket server

URL: `http://localhost:3000`, Socket.IO client path: `/socket.io/socket.io.js`

## Roadmap

- Authenticate WebSocket connections with JWT
- Show the user's full name in messages instead of the socket id

## Author

**Leandro Pozo**, [GitHub @Leandrop011](https://github.com/Leandrop011)