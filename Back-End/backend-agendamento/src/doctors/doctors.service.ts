import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Doctor } from './doctor.entity';
import { CreateDoctorDto } from 'src/common/dto/create-doctor.dto';

@Injectable()
export class DoctorsService {
  constructor(@InjectRepository(Doctor) private repo: Repository<Doctor>) {}

  findAll() { return this.repo.find(); }
  findOne(id: number) { return this.repo.findOneBy({ id }); }
  create(data: Partial<Doctor>) {
    const d = this.repo.create(data);
    return this.repo.save(d);
  }

  async delete(id: number) {
    const doctor = await this.repo.findOneBy({ id });

    if (!doctor) {
      return { success: false, message: 'Doctor not found' };
    }

    await this.repo.remove(doctor);

    return { success: true, message: 'Doctor deleted successfully' };
  }

  async update(id: number, dto: Partial<CreateDoctorDto>) {
    const doctor = await this.repo.findOneBy({ id });

    if (!doctor) {
      throw new NotFoundException(`Doctor with id ${id} not found`);
    }

    Object.assign(doctor, dto); 

    return this.repo.save(doctor);
  }
}
