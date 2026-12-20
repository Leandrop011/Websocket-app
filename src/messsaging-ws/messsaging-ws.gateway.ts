import {
  OnGatewayConnection,
  OnGatewayDisconnect,
  SubscribeMessage,
  WebSocketGateway,
  WebSocketServer,
} from '@nestjs/websockets';
import { MesssagingWsService } from './messsaging-ws.service';
import { Socket } from 'socket.io';
import { Server } from 'http';
import { NewMessageDTO } from './dtos/new-message.dto';
import { JwtService } from '@nestjs/jwt';
import { JwtPayloadInterface } from '../auth/interfaces';

// ! EL GATEWAY ES COMO EL CONTROLADOR DE UNA API REST

// ! EL CORS ES PARA QUE NUESTRO FRONT EN UN NAVEGADOR PUEDAN CONECTARSE
// ! AL SERVIDOR DE WEBSOCKETS

// ! EL NAMESPACE ES LA SALA A DONDE SE VAN A CONECTAR EL CLIENTE
// ! ES PARA MANEJAR A QUE CANAL SE VAN A CONECTAR EL CLIENTE, ASI SE SEPARA
// ! LA COMUNICACION POR AREAS
@WebSocketGateway({ cors: true })
export class MesssagingWsGateway
  implements OnGatewayConnection, OnGatewayDisconnect
{
  // * pripiedad server(nos ayuda a emitir valores o escuhar)
  @WebSocketServer() wss!: Server;

  constructor(
    private readonly messsagingWsService: MesssagingWsService,
    private readonly jwtService: JwtService,
  ) {}

  // * METODO QUE SE EJECUTA CUANDO UN CLIENTE SE CONECTA
  async handleConnection(client: Socket) {

    // * Obtener el token que viene en los headers(lo manda el client)
    const token = client.handshake.headers.authentication as string;
    // * variable que nos ayudara a guardar el payload
    let payload: JwtPayloadInterface;
    try {
      // ! USAMOS EL JWTSERVICE PARA VERIFICAR EL TOKEN QUE 
      // ! NOS MANDA EL CLIENT PARA SU CONEXION

      // * obtenemos el payload, con el metodo del jwt service 
      // * verify, que lo que hace es verificar un jwt, y devuelve 
      // * el payload o un error
      payload = this.jwtService.verify(token);
      // * REGISTRO DE UN NUEVO CLIENTE
      await this.messsagingWsService.registerClient(client, payload.id);

    } catch (error: any) {
      // * si llega a un error, lo que se hace es: 
      // * - se desconecta al usuario y sale de la conexion
      client.disconnect();
      return;
    }
    
    // * METODO QUE EMITE LA LIST DE LOS CLIENTES CONECTADOS (IDS)
    this.wss.emit('clients-updated', this.messsagingWsService.getConnectedClients())

  }
  
  // * METODO QUE SE EJECUTA CUANDO UN USER SE DESCONECTA
  handleDisconnect(client: Socket) {
    // * REMUEVE EL CLIENTE CUANDO SE DESCONECTA
    this.messsagingWsService.removeClient(client.id)
    // * METODO QUE EMITE LA LIST DE LOS CLIENTES CONECTADOS (IDS)
    this.wss.emit('clients-updated', this.messsagingWsService.getConnectedClients())
  }

  // * METODO QUE MANEJARA Y ESUCHARA LAS EMISIONES DE NUESTRO CLIENTE DE MESNAJES
  // *  DE NUESTRO EVENTO EMISOR LLAMADO 'message-from-client'
  @SubscribeMessage('message-from-client')
  handleMessageFromClient( client: Socket, payload: NewMessageDTO ){

    // ! esto emite unicamente al cliente(no a todos en la sala)
    // client.emit(
    //   'message-from-server', 
    //   { fullName: 'Soy yo', message: payload.message }
    // );
    // ! emitir a todos menos al cliente que emite el evento
    // client.broadcast.emit(
      //   'message-from-server', 
      //   { fullName: 'Soy yo', message: payload.message }
      // );
    // ! emitir a todos el evento 'message-from-server', con ese objeto
    // ! como content
    this.wss.emit(
      `message-from-server`, { 
        fullName: `${this.messsagingWsService.getUserFullNameBySocketId(client.id)}`, 
        message: payload.message 
      }
    );

  }

}
