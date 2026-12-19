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

  constructor(private readonly messsagingWsService: MesssagingWsService) {}

  // * METODO QUE SE EJECUTA CUANDO UN CLIENTE SE CONECTA
  handleConnection(client: Socket) {
    // * REGISTRO DE UN NUEVO CLIENTE
    this.messsagingWsService.registerClient(client);
    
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
      'message-from-server', 
      { fullName: 'Soy yo', message: payload.message }
    );

  }

}
