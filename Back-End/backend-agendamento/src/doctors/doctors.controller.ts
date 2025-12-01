import { Controller, Get, Post, Body, Param, Delete, Put, Patch } from '@nestjs/common';
import { DoctorsService } from './doctors.service';
import { CreateDoctorDto } from '../common/dto/create-doctor.dto';

@Controller('doctors')
export class DoctorsController {
  constructor(private svc: DoctorsService) {}
  @Get() findAll() { return this.svc.findAll(); }
  @Get(':id') findOne(@Param('id') id: number) { return this.svc.findOne(+id); }
  @Post() create(@Body() dto: CreateDoctorDto) { return this.svc.create(dto); }
  @Patch(':id')
  update(@Param('id') id: string, @Body() dto: Partial<CreateDoctorDto>) {
    return this.svc.update(Number(id), dto);
  }


  @Delete(':id') delete(@Param('id') id: number) { return this.svc.delete(id); }
}