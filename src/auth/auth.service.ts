import {
  BadRequestException,
  HttpException,
  Injectable,
  InternalServerErrorException,
  Logger,
  NotFoundException,
  UnauthorizedException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { JwtService } from '@nestjs/jwt';

import { Repository } from 'typeorm';
import * as bcrypt from 'bcrypt';

import { RegisterUserAuthDTO, LoginUserAuthDTO } from './dto/index';
import { User } from './entities/user.entity';
import { JwtPayloadInterface } from './interfaces/jwt-payload.interface';

@Injectable()
export class AuthService {
  
  // * PROPIEDAD LOGGER
  private readonly logger: Logger = new Logger();
  
  constructor(
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
    
    private readonly jwtService: JwtService
  ) {}
  
  // * METODO PARA REGISTRAR UN NUEVO USER
  async registerUser(registerUserAuthDTO: RegisterUserAuthDTO) {
    try {
      // ? desestructurar la password y demas data (para encriptarla la password)
      const { password, ...userData } = registerUserAuthDTO;
      
      // ? crear una instancia de user
      const user = this.userRepository.create({
        ...userData,
        password: this.encryptPassword(password, 10), // ? encriptarla
      });
      
      // ? guardar la instancia en la db
      await this.userRepository.save(user);
      
      return {
        id: user.id,
        email: user.email,
        fullName: user.fullName,
        isActiver: user.isActive,
        roles: user.roles,
        jwt: this.getJWTByPayload({id: user.id})
      };
    } catch (error: any) {
      this.handleExceptions(error);
    }
  }
  
  // * METODO PARA LOGGEAR UN USER
  async loginUser(loginUserAuthDTO: LoginUserAuthDTO) {
    try {
      // ? desestructuracion de password y email( para verificar la password )
      const { password, email } = loginUserAuthDTO;
      
      // ? buscar el user segun el email
      const user = await this.userRepository.findOne({
        where: { email },
        select: { id: true, email: true, fullName: true, password: true },
      });
      
      // ? si no existe el user
      if (!user) {
        throw new NotFoundException(
          `Error, user with email: ${email} not founded`,
        );
      }
      
      // ? verificar la password con el hash guardado
      this.checkPassword(password, user.password);
      
      return {
        id: user.id,
        email: user.email,
        fullName: user.fullName,
        jwt: this.getJWTByPayload({id: user.id})
      };
    } catch (error: any) {
      this.handleExceptions(error);
    }
  }

  // * METODO QUE RENUEVA UN JWT Y DEVUELVE INFO DE UN USER AUTHENTICADO
  async checkAuthStatus(user: User) {
    return {
      id: user.id,
      email: user.email,
      fullName: user.fullName,
      roles: user.roles,
      jwt: this.getJWTByPayload({id: user.id})
    }
  }
  
  // * METODO PARA GENERAR UN JWT BY PAYLOAD (USANDO EL SERVICIO DEL JWT)
  private getJWTByPayload( payload: JwtPayloadInterface ){
    return this.jwtService.sign( payload );
  }
  
  // * METODO PARA VERIFICAR QUE UNA PASSWORD PLANA, SEA CORRECTA CON EL HASH QUE ESTA GUARDADO
  private checkPassword(newPassword: string, hashPassword: string) {
    if (!bcrypt.compareSync(newPassword, hashPassword)) {
      throw new UnauthorizedException(
        'Error, incorrect credentials (password)',
      );
    }
  }

  // * METODO PARA ENCRIPTACION DE PASSWORDS
  private encryptPassword(password: string, numIterations: number) {
    return bcrypt.hashSync(password, numIterations);
  }

  // * METODO PARA MANEJAR LAS EXCEPCIONES
  private handleExceptions(error: any) {
    // console.log(error);

    if (error.code === '23505') {
      throw new BadRequestException(`Error: ${error}`);
    }

    // * errores propios de nest
    if (error as HttpException) throw error;

    this.logger.log(error);

    throw new InternalServerErrorException(
      'Unexpected error, please check your logs',
    );
  }
}
