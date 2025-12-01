import { Injectable, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { DataSource, Repository } from 'typeorm';
import { Appointment } from './appointment.entity';
import { CreateAppointmentDto } from '../common/dto/create-appointment.dto';
import { Schedule } from '../schedules/schedule.entity';
import { Patient } from '../patients/patient.entity';
import { Doctor } from '../doctors/doctor.entity';
import { UpdateAppointmentDto } from 'src/common/dto/update-appointment.dto';

@Injectable()
export class AppointmentsService {
  constructor(
    @InjectRepository(Appointment) private repo: Repository<Appointment>,
    private dataSource: DataSource
  ) {}

  async create(dto: CreateAppointmentDto) {
    const queryRunner = this.dataSource.createQueryRunner();
    await queryRunner.connect();
    await queryRunner.startTransaction();

    try {
      const scheduleRepo = queryRunner.manager.getRepository(Schedule);

      const schedule = await scheduleRepo.findOne({
        where: { id: dto.scheduleId },
        lock: { mode: 'pessimistic_write' },
      });


      if (!schedule) throw new BadRequestException('Schedule not found');
      if (schedule.isBooked) throw new BadRequestException('Schedule already booked');

      const doctor = await queryRunner.manager.getRepository(Doctor).findOne({
        where: { id: dto.doctorId }
      });

      if (!doctor) {
        throw new BadRequestException('Doctor not found');
      }

      schedule.isBooked = true;
      await scheduleRepo.save(schedule);
      const apptRepo = queryRunner.manager.getRepository(Appointment);

      const appt = apptRepo.create({
        patient: { id: dto.patientId } as Patient,
        doctor,
        schedule, 
        reason: dto.reason ?? null,
        status: 'SCHEDULED',
      });

      const saved = await apptRepo.save(appt);

      await queryRunner.commitTransaction();
      return saved;
    } catch (err) {
        await queryRunner.rollbackTransaction();
        throw err;
    } finally {
       await queryRunner.release();
    }
  }
  
  async findAll() { 
    return await this.repo.find(); 
  }

  async findByIDAll(id: number) { 
    const response = await this.repo.find({where:{patient:{id: id}}}); 
    console.log(response)
    return response
  }

  async update(id: number, dto: UpdateAppointmentDto) {
    const appt = await this.repo.findOne({
      where: { id },
      relations: ['schedule'],
    });

    if (!appt) {
      throw new BadRequestException('Appointment not found');
    }


    if (dto.scheduleId && dto.scheduleId !== appt.schedule.id) {
      const scheduleRepo = this.dataSource.getRepository(Schedule);

      const newSchedule = await scheduleRepo.findOne({
        where: { id: dto.scheduleId },
      });

      if (!newSchedule) throw new BadRequestException('New schedule not found');
      if (newSchedule.isBooked) throw new BadRequestException('New schedule already booked');

      appt.schedule.isBooked = false;
      await scheduleRepo.save(appt.schedule);
      newSchedule.isBooked = true;
      await scheduleRepo.save(newSchedule);

      appt.schedule = newSchedule;
    }

    if (dto.status) {appt.status = dto.status};
    if (dto.reason !== undefined) appt.reason = dto.reason;
    if (dto.doctorId) appt.doctor = { id: dto.doctorId } as Doctor;
    if (dto.patientId) appt.patient = { id: dto.patientId } as Patient;

    return await this.repo.save(appt);
  }

  async remove(id: number) {
    const appt = await this.repo.findOne({
      where: { id },
      relations: ['schedule'],
    });

    if (!appt) {
      throw new BadRequestException('Appointment not found');
    }

    const scheduleRepo = this.dataSource.getRepository(Schedule);

    if (appt.schedule) {
      appt.schedule.isBooked = false;
      await scheduleRepo.save(appt.schedule);
    }

    await this.repo.delete(id);

    return { message: 'Appointment removed successfully' };
  }


  
  findOne(id: number) { return this.repo.findOneBy({ id }); }
}