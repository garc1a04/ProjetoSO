import { IsString, IsNotEmpty, IsDateString, IsInt } from 'class-validator';

export class CreateScheduleDto {
  @IsInt()
  @IsNotEmpty()
  doctorId: number;

  @IsDateString()
  date: string; 

  @IsString() @IsNotEmpty()
  startTime: string; 

  @IsString() @IsNotEmpty()
  endTime: string;
}