import { Controller, Get } from '@nestjs/common';
import { AppService } from './app.service';
// import { PrismaService } from './prisma.service';
// import { PrismaService } from './prisma.service';
import { PrismaService } from '../prisma/prisma.service';


@Controller()
export class AppController {
  // constructor(private readonly appService: AppService) { }
  constructor(private readonly prisma: PrismaService) { }

  @Get()
  getHello(): string {
    return 'alive yes from the helloers';
    // return this.appService.getHello();
  }

  @Get('events')
  getEvents() {
    return [
      { id: 1, name: 'SlotifyCal Launch Party' },
      { id: 2, name: 'Daniel’s Dev Session' },
    ];
  }
  @Get('test-db')
  async testDb() {
    return await this.prisma.reservation.findMany(); // lub inny model
  }
}
// @Get('test-db')
// async testDb() {
//   return await this.prisma.user.findMany(); // lub inny model
// }

