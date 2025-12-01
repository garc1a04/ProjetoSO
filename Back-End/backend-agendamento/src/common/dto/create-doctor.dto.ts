import { IsString, IsNotEmpty } from 'class-validator';

export class CreateDoctorDto {
  @IsString() @IsNotEmpty()
  fullName: string;

  @IsString() @IsNotEmpty()
  specialty: string;
}