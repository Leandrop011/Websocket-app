import { Module } from '@nestjs/common';
import { PassportModule } from '@nestjs/passport';
import { TypeOrmModule } from '@nestjs/typeorm';
import { JwtModule } from '@nestjs/jwt';
import { ConfigModule, ConfigService } from '@nestjs/config';


import { AuthService } from './auth.service';
import { AuthController } from './auth.controller';
import { User } from './entities/user.entity';
import { JwtStrategy } from './strategies/jwt.strategy';

@Module({
  controllers: [AuthController],
  providers: [AuthService, JwtStrategy], // ? el strategy para el uso de los guards
  imports: [
    ConfigModule,

    // * ENTIDADES PARA LA BD
    TypeOrmModule.forFeature([User]),

    // * CONFIGURACIONES DEL JWT
    PassportModule.register({
      defaultStrategy: 'jwt',
    }),

    // ? para decirle a nuestro servicio con que se van a firmar
    // ? los jwt y demas configuraciones ( aqui tambien importa el jwt service )
    JwtModule.registerAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => {
        return {
          secret: configService.get('JWT_SECRET'),
          signOptions: {
            expiresIn: configService.get('JWT_EXPIRES_IN'),
          },
        };
      },
    }),
  ],
  exports: [JwtModule, PassportModule, JwtStrategy, TypeOrmModule]
})
export class AuthModule {}
