import {
  ForbiddenException,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { InjectRepository } from '@nestjs/typeorm';
import { ConfigService } from '@nestjs/config';

import { Repository } from 'typeorm';
import { ExtractJwt, Strategy } from 'passport-jwt';

import { User } from '../entities/user.entity';
import { JwtPayloadInterface } from '../interfaces/jwt-payload.interface';

// ! STRATEGY QUE USAREMOS PARA DEPENDER DE LA INFO QUE NOS MANDE EN EL
// ! PAYLOAD AUTHENTICAR AL USER
@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor(
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,

    configService: ConfigService,
  ) {
    super({
      secretOrKey: configService.get('JWT_SECRET')!,
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
    });
  }

  // * METODO VALIDATE QUE NOS DEVUELVE UN USER O NO
  async validate(payload: JwtPayloadInterface): Promise<User> {
    // ? verificacion si viene al payload info( aun que ya se hace esto antes del validate )
    if (!payload.id) throw new UnauthorizedException('Token not valid');

    // ? buscar el user en la db
    const user = await this.userRepository.findOneBy({ id: payload.id });

    // ? si no existe el user
    if (!user) {
      throw new UnauthorizedException('Token not valid');
    }

    // ? si no esta active el user
    if (!user.isActive) {
      throw new ForbiddenException('User is not active, talk with admin');
    }

    // ? retornarlo
    return user;
  }
}
