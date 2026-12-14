import {
  OnGatewayConnection,
  OnGatewayDisconnect,
  WebSocketGateway,
} from '@nestjs/websockets';
import { MesssagingWsService } from './messsaging-ws.service';
import { Socket } from 'socket.io';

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
  constructor(private readonly messsagingWsService: MesssagingWsService) {}

  // * INTERFACES QUE SE EIMPLEMENTARAN PARA:

  // * METODO QUE SE EJECUTA CUANDO UN USER SE CONECTA
  handleConnection(client: Socket) {
    console.log(`Cliente conectado: ${client.id}`);
  }

  // * METODO QUE SE EJECUTA CUANDO UN USER SE DESCONECTA
  handleDisconnect(client: Socket) {
    console.log(`Cliente desconectado: ${client.id}`);
  }
}
