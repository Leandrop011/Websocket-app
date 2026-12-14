import { Controller, Post, Body, Get } from '@nestjs/common';

import { AuthService } from './auth.service';
import { User } from './entities/user.entity';
import { Auth, GetUser } from './decorators/index';
import { RegisterUserAuthDTO, LoginUserAuthDTO } from './dto/index';
import { ValidRolesEnum } from './interfaces/index';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  // * ENDPOINT TO REGISTER A NEW USER
  @Post('register')
  registerUser(@Body() registerUserAuthDTO: RegisterUserAuthDTO) {
    return this.authService.registerUser(registerUserAuthDTO);
  }

  // * ENDPOINT TO LOGGING AN USER
  @Post('login')
  loginUser(@Body() loginUserAuthDTO: LoginUserAuthDTO) {
    return this.authService.loginUser(loginUserAuthDTO);
  }

  // * ENDPOINT QUE VEIRFICA Y RENUEVA UN JWT
  // * ( TIENE UN DECORADOR AUTH QUE PUEDE SOLO AUTHENTICAR UN USER
  // * O TAMBIEN IMPLEMENTAR AUTHORIZATION A ESTA RUTA CON ROLES QUE ENVIEMOS )
  @Get('check-status')
  @Auth(/*ValidRolesEnum.admin*/)
  checkAuthStatus(@GetUser() user: User) {
    return this.authService.checkAuthStatus(user);
  }
}
