import {
  createParamDecorator,
  ExecutionContext,
  InternalServerErrorException,
} from '@nestjs/common';
import { User } from '../entities/user.entity';

// ! DECORADOR PERSONALIZADO PARA USARLO EN PARAMETROS
export const GetUser = createParamDecorator(
  // * data es lo que se envia en parametros del decorador
  // * context, es el contexto de la req en la que esta ese endpoint
  (data, context: ExecutionContext) => {

    // ? obtener la req y posteriormente el user
    const req = context.switchToHttp().getRequest();
    const user: User = req.user;
    
    // ? si no existe el user en la req es error del servidor
    if (!user)
      throw new InternalServerErrorException(
    'Error, user not founded in request.',
  );
  
    // ? si viene data en los parametros
    if (data) {
        return user[data];
    }

    // ? retornar
    return user;
  },
);
