import { Module } from '@nestjs/common';
import { BullModule } from '@nestjs/bull';
import { ReportsController } from './reports.controller';
import { ReportsProcessor } from '../queue/reports.processor';
import { PdfService } from './reports.service';

@Module({
  imports: [
    BullModule.registerQueue({
      name: 'reports',
    }),
  ],
  controllers: [ReportsController],
  providers: [
    ReportsProcessor, 
    PdfService
  ],
})

export class ReportsModule {}