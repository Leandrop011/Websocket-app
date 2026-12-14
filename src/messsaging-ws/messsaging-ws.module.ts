import { Module } from '@nestjs/common';

import { MesssagingWsService } from './messsaging-ws.service';
import { MesssagingWsGateway } from './messsaging-ws.gateway';

@Module({
  providers: [MesssagingWsGateway, MesssagingWsService],
})
export class MesssagingWsModule {}
