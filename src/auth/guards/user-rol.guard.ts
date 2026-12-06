import {
  Injectable,
  CanActivate,
  ExecutionContext,
  ForbiddenException,
  InternalServerErrorException,
} from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { Observable } from 'rxjs';
import { META_ROLES } from '../decorators/role-protected.decorator';
import { User } from '../entities/user.entity';

// ! GUARD QUE VERIFICA EL ACCESO MEDIANTE LOS ROLES
// ! TRUE SI ES AUTHORIZADO, FALSE SI NO
@Injectable()
export class UserRolGuard implements CanActivate {
  constructor(private readonly reflector: Reflector) {}

  canActivate(
    context: ExecutionContext,
  ): boolean | Promise<boolean> | Observable<boolean> {
    // * ROLES RECIVIDOS
    const validRoles: string[] = this.reflector.get(
      META_ROLES,
      context.getHandler(),
    );

    // * VERIFICAR SI HAY ROLES O NO Y DEVUELVE TRUE
    // * PQ SIGNIFICA QUE ESA RUTA SOLO SE VA AUTHENTICAR Y NO POR AUTHORIZATION
    if (!validRoles || validRoles.length === 0) return true;

    // * OBTENER EL USER DE LA REQUEST
    const req = context.switchToHttp().getRequest();
    const user: User = req.user;

    // * SI NO EXISTE EL USER, SIGNIFICA INTERNAL SERVER 
    // * PQ LA STRATEGY YA LO DEVIO COLOCAR AHI
    if (!user) 
        throw new InternalServerErrorException('Error, user not founded in request, check logs');

    // * VERIFICAR SI DE LOS ROLES DEL USER EXISTE ALGUNO QUE HAGA MATCH
    // * CON LOS QUE NOS MANDA PARA AUTHORIZATION
    for (const rolUser of user.roles) {
      if (validRoles.includes(rolUser)) {
        return true;
      }
    }

    // * SI NO EXISTE NINGUN ROL MATCH, DEVUELVE ESTE ERROR
    throw new ForbiddenException(
      `Error, user: ${user.email}, no tiene los permisos necesarios para acceder `,
    );
  }
}
