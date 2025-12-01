import { Controller, Post, Body, Get, Query, Param, Delete, Patch } from '@nestjs/common';
import { SchedulesService } from './schedules.service';
import { CreateScheduleDto } from '../common/dto/create-schedule.dto';

@Controller('schedules')
export class SchedulesController {
  constructor(private svc: SchedulesService) {}

  @Post() create(@Body() dto: CreateScheduleDto) { return this.svc.create(dto);}

  @Get()
  findByDoctorAndDate(@Query('doctorId') doctorId: number, @Query('date') date: string) {
    return this.svc.findByDoctorAndDate(+doctorId, date);
  }

  @Get('all')
  findAll() {
    return this.svc.findAll();
  }

  @Delete(':id')
  delete(@Param('id') id: string) {
    return this.svc.delete(Number(id));
  }

  @Patch(':id')
  update(@Param('id') id: string,@Body() dto: Partial<CreateScheduleDto>) {
    return this.svc.update(Number(id), dto);
  }

  @Get(':id') findOne(@Param('id') id: number) { 
    return this.svc.findOne(+id); 
  }
}