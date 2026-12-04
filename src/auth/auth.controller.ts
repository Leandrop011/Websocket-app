import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { AuthService } from './auth.service';
import { RegisterUserAuthDTO, LoginUserAuthDTO } from './dto/index';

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

}
