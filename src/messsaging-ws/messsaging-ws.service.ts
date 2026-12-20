import { Injectable } from '@nestjs/common';

import { Socket } from 'socket.io';

import { ConnectedClients } from './interfaces/connected-clients.interface';
import { InjectRepository } from '@nestjs/typeorm';
import { User } from '../auth/entities/user.entity';
import { Repository } from 'typeorm';
@Injectable()
export class MesssagingWsService {

    constructor(
        @InjectRepository(User)
        private readonly userRepository: Repository<User>
    ){}

    // * OBJETO QUE GUARADA LOS CLIENTES QUE SE CONECTEN
    // * EJEMP: 'DJENNJDE': SOCKET
    private connectedClients: ConnectedClients = {}

    // * METODO QUE REGISTRA UN NUEVO CLIENTE CONECTADO AL OBJETO
    async registerClient(client: Socket, userId: string){

        // * buscar el user segun el id
        const user = await this.userRepository.findOneBy({id: userId});
        
        if ( !user ) throw new Error('User not founded')
        if ( !user.isActive ) throw new Error('User not active')
        
        // * desconectar o verificar que no haya mas conexiones con el mismo user
        this.checkUserConnection(user)

        // * creamos el nuevo client con el socket (client.id)
        // * se agrega a los demas
        this.connectedClients[client.id] = {
            socket: client,
            user: user,
        };
        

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

    // * METODO QUE OBTIENE EL FULL NAME DE UN USER SEGUN EL SOCKET ID
    getUserFullNameBySocketId(socketId: string){
        // ? buscamos en el map con ese socket id y devolvemos el fullname user
        return this.connectedClients[socketId].user.fullName;
    }

    // * METODO PARA VERIFICAR QUE SOLO 1 USER ESTE CONECTADO AL SERVIDOR

    // * PROCESO:
    // * - BARRE CADA UNA DE LAS CONEXIONES
    // * - ASIGNA A UNA CONST LA CONEXION DE 1 CLIENTE
    // * - SI LLEGA UNA NUEVA CONEXION DESCONECTA LA ANTERIOR
    private checkUserConnection( user: User ){
        // ? BARRERMOS LAS CONEXIONES
        for (const clientId of Object.keys(this.connectedClients)) {
            // ? TOMAMOS LA CONEXION ACTUAL CON ESE ID
            const connectedClient = this.connectedClients[clientId]

            // ? SI EL CONNECTEDCLIENT ES EL MISMO AL NUEVO QUE NOS ESTA DANDO
            // ? DESCONECTAMOS EL SOCKET ANTERIOR
            // * SI LLEGA UN NUEVO ID Y ES IGUAL A UNO YA EXISTENTE, DESCONECTA ESE SOCKET ANTIGUO
            if (connectedClient.user.id === user.id) {
                connectedClient.socket.disconnect();
                break;
            }
        }
    }

}
