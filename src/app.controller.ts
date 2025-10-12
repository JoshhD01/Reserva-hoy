import { Controller, Get, HttpStatus } from '@nestjs/common';
import { InjectDataSource } from '@nestjs/typeorm';
import { DataSource } from 'typeorm';
import { AppService } from './app.service';
import { LibraryApplicationBaseResponse } from './common/dto/base-common-response.dto';

@Controller()
export class AppController {
  constructor(
    private readonly appService: AppService,
    @InjectDataSource() private dataSource: DataSource,
  ) {}

  @Get()
  getHello(): string {
    return this.appService.getHello();
  }

  @Get('health/db')
  async checkDatabase(): Promise<LibraryApplicationBaseResponse<any>> {
    try {
      const result = await this.dataSource.query('SELECT NOW() as current_time');
      return {
        statusCode: HttpStatus.OK,
        message: 'Successfully connected to Neon Database',
        data: {
          status: 'ok',
          database: 'connected',
          timestamp: result[0].current_time,
        },
      };
    } catch (error) {
      return {
        statusCode: HttpStatus.INTERNAL_SERVER_ERROR,
        message: 'Database connection failed',
        data: {
          status: 'error',
          database: 'disconnected',
          error: error.message,
        },
      };
    }
  }
}
