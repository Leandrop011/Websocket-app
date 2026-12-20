import { Module } from '@nestjs/common';

import { MesssagingWsService } from './messsaging-ws.service';
import { MesssagingWsGateway } from './messsaging-ws.gateway';
import { AuthModule } from '../auth/auth.module';

@Module({
  providers: [
    MesssagingWsGateway, 
    MesssagingWsService
  ],
  imports: [AuthModule] // * aqui ya se importa el jwtservice(module jwt)
})
export class MesssagingWsModule {}
