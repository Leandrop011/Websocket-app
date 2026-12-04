import { IsEmail, IsNotEmpty, IsString } from 'class-validator';

// ! DTO PARA LOGGEAR UN USER
export class LoginUserAuthDTO {

    // * CAMPO EMAIL 
    @IsEmail()
    @IsString()
    public email!: string;
    
    // * CAMPO PASSWORD 
    @IsNotEmpty()
    public password!: string;
}
