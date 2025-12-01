import { Injectable, NotFoundException, Logger } from '@nestjs/common'; // <--- IMPORT CORRETO
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Patient } from './patient.entity';

@Injectable()
export class PatientsService {
  private readonly logger = new Logger(PatientsService.name);
  constructor(@InjectRepository(Patient) private repo: Repository<Patient>) {}

  findAll() {
    this.logger.log('Listando todos os pacientes');
    return this.repo.find();
  }

  findOne(id: number) {
    return this.repo.findOneBy({ id });
  }

  findByEmail(email: string) {
    return this.repo.findOneBy({ email });
  }

  create(data: Partial<Patient>) {
    this.logger.log(`Criando novo paciente: ${data.fullName} (${data.email})`);
    const p = this.repo.create(data);
    return this.repo.save(p);
  }

  async update(id: number, data: Partial<Patient>) {
    const patient = await this.repo.findOneBy({ id });
    
    if (!patient) {
      this.logger.warn(`Tentativa de atualizar paciente inexistente ID: ${id}`);
      throw new NotFoundException('Paciente não encontrado');
    }

    Object.assign(patient, data); 
    this.logger.log(`Paciente ID ${id} atualizado com sucesso`);
    return this.repo.save(patient);
  }

  async delete(id: number) {
    const patient = await this.repo.findOneBy({ id });
    
    if (!patient) {
      this.logger.warn(`Tentativa de deletar paciente inexistente ID: ${id}`);
      throw new NotFoundException('Paciente não encontrado');
    }

    await this.repo.delete(id);
    this.logger.log(`Paciente ID ${id} removido do sistema`);
    return { message: 'Paciente removido com sucesso' };
  }
}