import { Injectable, Logger, OnModuleInit } from '@nestjs/common';
import * as os from 'os';

@Injectable()
export class InfraService implements OnModuleInit {
  private readonly logger = new Logger(InfraService.name);

  onModuleInit() {
    this.logger.log('Archon: Infrastructure layer initialized.');
  }

  getSystemStatus() {
    return {
      uptime: process.uptime(),
      memoryUsage: {
        ...process.memoryUsage(),
        free: os.freemem(),
        total: os.totalmem(),
      },
      cpu: {
        model: os.cpus()[0].model,
        count: os.cpus().length,
        loadAvg: os.loadavg(),
      },
      process: {
        pid: process.pid,
        arch: process.arch,
        platform: process.platform,
        version: process.version,
      },
      timestamp: new Date().toISOString(),
    };
  }
}
