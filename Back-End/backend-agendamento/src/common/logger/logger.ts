import * as winston from 'winston';
import 'winston-daily-rotate-file';
import * as path from 'path';

// Configuração do transporte (rotação diária de arquivos)
const dailyRotateTransport = new (winston.transports as any).DailyRotateFile({
  filename: path.join('data/logs', 'app-%DATE%.log'),
  datePattern: 'YYYY-MM-DD',
  zippedArchive: true, // Zipa logs antigos para economizar espaço
  maxSize: '20m',
  maxFiles: '14d',
  dirname: 'data/logs', // Garante que crie na pasta certa
});

// O Logger em si
export const winstonLogger = winston.createLogger({
  level: 'info',
  format: winston.format.combine(
    winston.format.timestamp({ format: 'YYYY-MM-DD HH:mm:ss' }),
    winston.format.errors({ stack: true }), // Loga stack trace de erros
    winston.format.json()
  ),
  transports: [
    dailyRotateTransport,
    new winston.transports.Console({
      format: winston.format.combine(
        winston.format.colorize(),
        winston.format.simple()
      ),
    }), 
  ],
});