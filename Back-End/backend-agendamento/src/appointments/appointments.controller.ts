import { Controller, Post, Body, Get, Param, Patch, Delete } from '@nestjs/common';
import { AppointmentsService } from './appointments.service';
import { CreateAppointmentDto } from '../common/dto/create-appointment.dto';
import { UpdateAppointmentDto } from 'src/common/dto/update-appointment.dto';

@Controller('appointments')
export class AppointmentsController {
  constructor(private svc: AppointmentsService) {}

  @Post()
  create(@Body() dto: CreateAppointmentDto) {
    return this.svc.create(dto);
  }

  @Get('all')
  findAll() {
    return this.svc.findAll();
  }

  @Get('all/:id')
  findAllByID(@Param('id') id: number) {
    return this.svc.findByIDAll(id);
  }

  @Get(':id')
  findOne(@Param('id') id: number) {
    return this.svc.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: number, @Body() dto: UpdateAppointmentDto) {
    return this.svc.update(id, dto);
  }

  @Delete(':id')
  remove(@Param('id') id: number) {
    return this.svc.remove(id);
  }
}
