import { Controller, Post, Get, Body, Param, Res, NotFoundException, BadRequestException } from '@nestjs/common';
import { InjectQueue } from '@nestjs/bull';
import type { Queue } from 'bull';
import * as fs from 'fs';
import * as path from 'path';
import type { Response } from 'express';

@Controller('reports')
export class ReportsController {
  constructor(@InjectQueue('reports') private reportQueue: Queue) {}

  @Post('appointments')
  async enqueueReport(@Body() body: any) {

    const rows = body.data || body.rows;

    if (!rows || !Array.isArray(rows)) {
      throw new BadRequestException('O corpo da requisição deve conter uma lista em "data" ou "rows"');
    }

    const fileName = body.outFile ?? `appointments-${Date.now()}.pdf`;

    const report = await this.reportQueue.add('appointments-report', {rows: rows,   outFile: fileName,});

    
    console.log(`✔ Job enviado para fila: ${fileName} (${rows.length} registros)`);

    return {
      message: 'Relatório enviado para processamento',
      fileName,
    };
  }

  @Get('download/:fileName')
  downloadReport(@Param('fileName') fileName: string, @Res() res: Response) {

    const filePath = path.resolve(process.cwd(), 'data/relatorios', fileName);

    if (!fs.existsSync(filePath)) {
      throw new NotFoundException('O relatório ainda não está pronto ou não existe.');
    }

    res.set({
      'Content-Type': 'text/csv',
      'Content-Disposition': `attachment; filename="${fileName}"`,
    });

    const stream = fs.createReadStream(filePath);
    return stream.pipe(res);
  }
}