import {
  IsEmail,
  IsNotEmpty,
  IsString,
  Matches,
  MaxLength,
  MinLength,
} from 'class-validator';

// ! DTO PARA REGISTRAR UN NUEVO USER
export class RegisterUserAuthDTO {
       
    // * CAMPO EMAIL
    @IsEmail()
    @IsString()
    @IsNotEmpty()
    public email!: string;
    
    // * CAMPO PASSWORD (CON EXPRESION REGULAR)
    @IsString()
    @MinLength(6)
    @MaxLength(50)
    @Matches(
        // ? expresion regular que se debe de cumplir
        /^(?![.\n])(?=.*\d)(?=.*[A-Z])(?=.*[a-z])(?=.*[\W_]).*$/,
        {
            message:
            'The password must have a Uppercase, lowercase letter, special character and a number',
        },
    )
    public password!: string;
    
    // * CAMPO FULLANME)
    @IsString()
    @IsNotEmpty()
    @MinLength(1)
    @MaxLength(50)
    public fullName!: string;
}
