import { applyDecorators, UseGuards } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';

import { ValidRolesEnum } from '../interfaces/index';
import { RoleProtected } from './index';
import { UserRolGuard } from '../guards/user-rol.guard';

// ! DECORADOR PERSONALIZADO PARA USARLO A NIVEL METODO QUE RECIVE UN ARRAY CON ROLES DE USER
// ! ESTE DECORADOR AUTHENTICA Y AUTHORIZA A UN USER
export function Auth(...roles: ValidRolesEnum[]) {
  return applyDecorators(
    RoleProtected(...roles), // ? establecer los roles en metadata
    UseGuards(AuthGuard(), UserRolGuard), // ? authenticar y authorizar a un user
  );
}
