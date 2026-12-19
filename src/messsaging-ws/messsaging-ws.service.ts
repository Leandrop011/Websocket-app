import { Injectable } from '@nestjs/common';

import { Socket } from 'socket.io';

import { ConnectedClients } from './interfaces/connected-clients.interface';
@Injectable()
export class MesssagingWsService {

    // * OBJETO QUE GUARADA LOS CLIENTES QUE SE CONECTEN
    // * EJEMP: 'DJENNJDE': SOCKET
    private connectedClients: ConnectedClients = {}

    // * METODO QUE REGISTRA UN NUEVO CLIENTE CONECTADO AL OBJETO
    registerClient(client: Socket){
        // * apuntamos al socket con esa key (client.id)
        // * si es nuevo, lo crea
        this.connectedClients[client.id] = client;
    }

    // * METODO QUE REMUEVE UN CLIENTE SEGUN SU ID
    removeClient(clientId: string){
        // * REMOVEMOS ESE CLIENTE DEL OBJETO
        delete this.connectedClients[clientId];
    }

    // * OBTENER EL TOTAL DE CLIENTES CONECTADOS
    getConnectedClients(): string[] {
        return Object.keys(this.connectedClients)
    }

}
