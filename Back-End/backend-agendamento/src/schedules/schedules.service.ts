import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Schedule } from './schedule.entity';
import { CreateScheduleDto } from '../common/dto/create-schedule.dto';
import { Doctor } from '../doctors/doctor.entity';

@Injectable()
export class SchedulesService {
  constructor(@InjectRepository(Schedule) private repo: Repository<Schedule>) {}

  create(dto: CreateScheduleDto) {
    const s = this.repo.create({
      doctor: { id: dto.doctorId } as Doctor,
      date: dto.date,
      startTime: dto.startTime,
      endTime: dto.endTime,
      isBooked: false,
    });

    return this.repo.save(s);
  }

  findByDoctorAndDate(doctorId: number, date: string) {
    return this.repo.find({ where: { doctor: { id: doctorId }, date }});
  }
  async findAll() {
    const response = await this.repo.find({
      relations: ['doctor'], 
    });

    console.log(response);
    return response;
  }

  async delete(id: number) {
    const schedule = await this.repo.findOne({ where: { id } });

    if (!schedule) {
      throw new NotFoundException(`Schedule with id ${id} not found`);
    }

    await this.repo.remove(schedule);

    return { message: 'Schedule deleted successfully' };
  }

    async update(id: number, dto: Partial<CreateScheduleDto>) {
      const schedule = await this.repo.findOne({ where: { id } });

      if (!schedule) {
        throw new NotFoundException(`Schedule with id ${id} not found`);
      }

      // // Atualização do doctor (opcional)
      // if ((dto as any).doctorId) {
      //   const doctor = await this.doctorsRepo.findOne({
      //     where: { id: (dto as any).doctorId },
      //   });
      //   if (!doctor) throw new NotFoundException('Doctor not found');
      //   schedule.doctor = doctor;
      // }

      Object.assign(schedule, dto);

      return this.repo.save(schedule);
    }

  async findOne(id: number) {
    return await this.repo.findOne({
      where: { id },
      relations: ['doctor']
    });
  }
}
