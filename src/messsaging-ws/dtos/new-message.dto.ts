import { IsString, MinLength } from "class-validator";

export class NewMessageDTO {

    // @IsNotEmpty()
    // @IsString()
    // public id!: string

    @IsString()
    @MinLength(1)
    public message!: string

}