import { IsEmail, IsNotEmpty, IsOptional, IsString } from 'class-validator';
export class UserDTO {
    @IsString()
    @IsNotEmpty()
    name: string;
    @IsEmail()
    email: string;
    @IsString()
    @IsNotEmpty()
    password: string;
    @IsString()
    @IsOptional()
    role?: string;
    @IsString()
    @IsNotEmpty()
    phone: string;
}