import { Controller, Get, Post, Body, Param, NotFoundException, BadRequestException, Patch, Delete } from '@nestjs/common';
import { PatientsService } from './patients.service';
import { CreatePatientDto } from '../common/dto/create-patient.dto';

@Controller('patients')
export class PatientsController {
  constructor(private svc: PatientsService) {}

  @Get()
  findAll() {
    return this.svc.findAll();
  }

  @Get(':id')
  async findOne(@Param('id') id: string) {
    const user = await this.svc.findOne(Number(id));
    if (!user) throw new NotFoundException('Paciente não encontrado');
    return user;
  }

  @Post()
  create(@Body() dto: CreatePatientDto) {
    return this.svc.create(dto);
  }

  @Post('login')
  async login(@Body() body: { email: string; password: string }) {
    const { email, password } = body;

    const user = await this.svc.findByEmail(email);
    if (!user) {
      throw new NotFoundException('E-mail não encontrado');
    }

    if (user.password !== password) {
      throw new BadRequestException('Senha incorreta');
    }

    return {
      message: 'Login realizado com sucesso',
      user: {
        id: user.id,
        fullName: user.fullName,
        email: user.email,
        phone: user.phone,
      },
    };
  }

  @Patch(':id')
  async update(@Param('id') id: string, @Body() dto: Partial<CreatePatientDto>) {
    return this.svc.update(Number(id), dto);
  }

  @Delete(':id')
  async delete(@Param('id') id: string) {
    return this.svc.delete(Number(id));
  }
}
