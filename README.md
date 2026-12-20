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
- **Authenticated WebSocket connections**: each socket is linked to the user its JWT belongs to.
- **Single active connection per user**: a new connection replaces the previous one.
- **User authentication** and **role-based authorization** with JWT.

### WebSockets

The server exposes a WebSocket gateway with Socket.IO. The gateway works like a REST controller, but instead of HTTP routes it listens for events sent by the clients.

- **Authenticated connections:** the client sends its JWT when connecting, and the server uses it to find the user the connection belongs to.
- **Single connection per user:** if the user already has an active connection, the server disconnects it before registering the new one.
- **Connected clients:** every time a client connects or disconnects, the server updates its list of connected clients and sends it to everyone.
- **Messages:** when a client sends a message, the server gets the full name of the user linked to that socket and emits it with the message to the connected clients.

#### Connection flow

The client does not connect as soon as the page loads. The connection starts only when the user provides a JWT:

1. The user enters the JWT in an input on the client and presses the connect button.
2. The client opens the connection and sends the JWT.
3. The server validates the JWT. If it is not valid, the connection is not registered.
4. The server finds the user the JWT belongs to and validates it.
5. The server checks if that user already has an active connection. If so, it disconnects the old one.
6. The new connection is registered with its socket and its user.
7. The updated list of connected clients is sent to everyone.

Each connected client is stored in memory by its socket id:

```typescript
export interface ConnectedClients {
  [id: string]: {
    socket: Socket;
    user: User;
  };
}
```

#### Events the server listens to

| Event | Payload | Description |
| --- | --- | --- |
| `connection` | JWT sent in the handshake | A client connects. Its JWT is validated, any previous connection of the same user is closed, and it is added to the list of connected clients |
| `disconnect` | | A client disconnects. It is removed from the list of connected clients |
| `message-from-client` | `{ id: string, message: string }` | A client sends a message to the server |

#### Events the server emits

| Event | Payload | Description |
| --- | --- | --- |
| `clients-updated` | `string[]` | Updated list of connected clients' ids |
| `message-from-server` | `{ fullName: string, message: string }` | Message sent to the connected clients, with the full name of the user who sent it |

#### Connecting from a client

A valid JWT is required. Get one from the register or login endpoint.

```typescript
import { Manager, Socket } from 'socket.io-client';

// Global, so every function always uses the current socket
let socket: Socket;

const connectToServer = (token: string) => {
  const manager = new Manager('http://localhost:3000/socket.io/socket.io.js', {
    extraHeaders: {
      authentication: token, // JWT from register or login
    },
  });

  // Remove the listeners of the previous socket, if there is one
  socket?.removeAllListeners();

  socket = manager.socket('/');
  addListeners();
};

const addListeners = () => {
  socket.on('clients-updated', (clients: string[]) => {
    console.log(clients);
  });

  socket.on('connect', () => {
    socket.emit('message-from-client', { id: 'YO!', message: 'Hello' });
  });
};

// Connect only when the user enters the JWT and presses the button
const jwtInput = document.querySelector<HTMLInputElement>('#jwt-token')!;
const connectButton = document.querySelector<HTMLButtonElement>('#btn-connect')!;

connectButton.addEventListener('click', () => {
  const token = jwtInput.value.trim();
  if (!token) return;

  connectToServer(token);
});
```

### Authentication and authorization

The same JWT is used for the protected REST routes and for the WebSocket connections.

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
- JSON Web Tokens (JWT) for REST and WebSocket authentication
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

URL: `http://localhost:3000`, Socket.IO client path: `/socket.io/socket.io.js`, Auth: JWT sent when connecting

## Author

**Leandro Pozo**, [GitHub @Leandrop011](https://github.com/Leandrop011)