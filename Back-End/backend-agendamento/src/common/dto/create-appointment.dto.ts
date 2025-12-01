import { IsNotEmpty, IsNumber, IsString } from 'class-validator';

export class CreateAppointmentDto {
  @IsNumber() @IsNotEmpty()
  doctorId: number;

  @IsNumber() @IsNotEmpty()
  patientId: number;

  @IsNumber() @IsNotEmpty()
  scheduleId: number;

  @IsString()
  reason?: string;

  @IsString()
  status?: string;
}