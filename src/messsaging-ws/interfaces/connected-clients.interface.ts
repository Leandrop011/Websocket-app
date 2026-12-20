import { Socket } from "socket.io";
import { User } from "../../auth/entities/user.entity";

// * INTERFAZ QUE AGREGARA TIPADO A UN OBJETO QUE GUARDARA SOCKETS/CLIENTS
// * Y EL USUARIO, ASI ENLAZAMOS EL SOCKET A UN USUARIO
export interface ConnectedClients{
    // ? es un diccionari/mapa
    [id: string]: {
        socket: Socket,
        user: User
    };
}