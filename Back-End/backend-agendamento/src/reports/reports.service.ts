import { Injectable, Logger } from '@nestjs/common';
import * as fs from 'fs-extra';
import * as path from 'path';



@Injectable()
export class PdfService {
  private readonly logger = new Logger(PdfService.name);
  
  /**
   * Gera um arquivo PDF a partir de um array de dados de agendamentos.
   * @param data Array de objetos (Appointment) a serem incluídos.
   * @param fileName Nome do arquivo de saída (ex: 'relatorio.pdf').
   * @returns O caminho completo do arquivo PDF gerado.
  */
 async generatePdf(data: any[], fileName: string): Promise<string> {
   const folderPath = path.resolve('data', 'relatorios');
   
   // Garantir a extensão .pdf
   let finalFileName = fileName;
   if (!fileName.toLowerCase().endsWith('.pdf')) {
     finalFileName = path.parse(fileName).name + '.pdf';
    }
    
    const filePath = path.join(folderPath, finalFileName);
    
    await fs.ensureDir(folderPath);
    
    this.logger.log(`Iniciando geração do PDF: ${filePath} com ${data.length} linhas.`);
    
    // 🚨 CORREÇÃO 3: Estrutura da Promise para garantir que o 'finish' seja aguardado
    return new Promise<string>((resolve, reject) => {
      const PDFDocument = require('pdfkit'); 
      const doc = new PDFDocument({ margin: 50 });
      const stream = fs.createWriteStream(filePath);
      
      doc.pipe(stream);
      
      // --- Handlers de Sucesso e Erro ---
      stream.on('finish', () => {
        this.logger.log(`PDF gerado com sucesso: ${filePath}`);
        resolve(filePath);
      });
      
      stream.on('error', (error) => {
        this.logger.error(`Erro ao gerar PDF: ${error.message}`);
        reject(error);
      });
      
      // --- Adição de Conteúdo ---
      doc.fontSize(16).text('Relatório de Agendamentos', { align: 'center' }).moveDown();
      doc.fontSize(10).text(`Total de registros: ${data.length}`, { align: 'left' }).moveDown();
      
      // Chama a função da tabela
      this.addTableToPdf(doc, data); 

            // 5. Finaliza o documento (essencial para fechar o stream)
            doc.end();
        });
    }

    /**
     * Função auxiliar para desenhar a tabela formatada no PDF.
     */
    private addTableToPdf(doc, data: any[]) {
        // Define as colunas e as CHAVES que correspondem aos seus objetos mapeados
        const colunas = [
            { key: 'dataTime', header: 'DATA/HORA', width: 100 }, 
            { key: 'patientName', header: 'PACIENTE', width: 150 },
            { key: 'doctorName', header: 'MÉDICO', width: 150 },
            { key: 'status', header: 'STATUS', width: 100 }
        ];

        const startX = 50;
        let currentY = doc.y;
        const totalWidth = colunas.reduce((acc, c) => acc + c.width, 0);

        doc.fillColor('#444444').font('Helvetica-Bold').fontSize(10);
        let currentX = startX;

        colunas.forEach(col => {
            doc.text(col.header, currentX, currentY, {
                width: col.width,
                align: 'left'
            });
            currentX += col.width;
        });

        currentY += 15;
        doc.strokeColor('#aaaaaa').lineWidth(1).moveTo(startX, currentY).lineTo(startX + totalWidth, currentY).stroke();
        currentY += 5;

        // --- Desenhar as Linhas de Dados ---
        doc.fillColor('#000000').font('Helvetica').fontSize(9);

        data.forEach(row => {
            currentX = startX;
            

            const rowData = {
                dataTime: `${row.Data || ''}`,
                patientName: row.Paciente || 'N/A',
                doctorName: row.Medico || 'N/A',
                status: (row.Status || 'N/A').toUpperCase(), 
            };

            colunas.forEach((col) => {
                const value = rowData[col.key];
                
                doc.text(String(value), currentX, currentY, {
                    width: col.width,
                    align: 'left'
                });
                currentX += col.width;
            });

            currentY += 20; 
            
            if (currentY + 30 > doc.page.height - doc.page.margins.bottom) {
                doc.addPage();
                currentY = doc.page.margins.top + 20;
            }
        });
    }
}