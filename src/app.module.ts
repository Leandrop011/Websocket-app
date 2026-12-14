import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';

import { AuthModule } from './auth/auth.module';
import { MesssagingWsModule } from './messsaging-ws/messsaging-ws.module';

@Module({
  imports: [
    AuthModule,
    ConfigModule.forRoot(),

    // * CONFIGURACIONES DE LA CONEXION A LA BD CON TYPEORM
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: process.env.DB_HOST,
      port: +process.env.DB_PORT!,
      database: process.env.DB_NAME,
      username: process.env.DB_USERNAME,
      password: process.env.DB_PASSWORD,
      autoLoadEntities: true, // ? carga automatica de las entidades
      synchronize: true, // ? refresh en bd si cambia algo en dev
    }),

    MesssagingWsModule,

  ],
  controllers: [],
  providers: [],
})
export class AppModule {}
