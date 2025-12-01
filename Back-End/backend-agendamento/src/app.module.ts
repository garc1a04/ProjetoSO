import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { BullModule } from '@nestjs/bull';

import { PatientsModule } from "./patients/patients.module";
import { DoctorsModule } from "./doctors/doctors.module";
import { SchedulesModule } from "./schedules/schedules.module";
import { AppointmentsModule } from "./appointments/appointments.module";
import { ReportsModule } from './reports/reports.module';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true, envFilePath: '.env' }),
    BullModule.forRoot({
      redis: {
        host:'127.0.0.1',
        port: 6379,
      },
    }),
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: process.env.DB_HOST ?? 'localhost',
      port: parseInt(process.env.DB_PORT ?? '5432'),
      username: process.env.DB_USER ?? 'postgres',
      password: String(process.env.DB_PASSWORD ?? ''),
      database: process.env.DB_NAME ?? 'agendamento',
      autoLoadEntities: true,
      synchronize: true
    }),
    PatientsModule,
    DoctorsModule,
    SchedulesModule,
    AppointmentsModule,
    ReportsModule,
  ],
})


export class AppModule {}