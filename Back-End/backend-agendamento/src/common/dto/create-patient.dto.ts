import { IsString, IsEmail, IsNotEmpty, IsDateString } from 'class-validator';

export class CreatePatientDto {
  @IsString() 
  fullName: string;

  @IsEmail() @IsNotEmpty()
  email: string;

  @IsString() @IsNotEmpty()
  password: string;

  @IsString() 
  phone: string;

  @IsDateString() 
  birthdate: string;
}