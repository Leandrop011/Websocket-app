import { Socket } from "socket.io";

// * INTERFAZ QUE AGREGARA TIPADO A UN OBJETO QUE GUARDARA SOCKETS/CLIENTS
export interface ConnectedClients{
    [id: string]: Socket;
}