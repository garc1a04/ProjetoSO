import { Processor, Process } from '@nestjs/bull';
import { PdfService } from '../reports/reports.service'
import type { Job } from 'bull';

@Processor('reports')
export class ReportsProcessor {
  constructor(private readonly csvService: PdfService) {}

  @Process('appointments-report')
  async handleAppointmentsReport(job: Job) {
    const { rows, outFile } = job.data;
    
    console.log(rows);
    const filePath = await this.csvService.generatePdf(rows, outFile);
    return { filePath, status: 'completed' };
  }
}