import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
// import { PrismaModule } from './prisma/prisma.module';
import { PrismaModule } from '../prisma/prisma.module'; // Adjusted import path

import { ConfigModule } from '@nestjs/config';
import { ReservationsModule } from './reservations/reservations.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      envFilePath: ['../.env'], // ścieżka z server/ do głównego katalogu
      isGlobal: true,

    }),
    // …inne moduły
    PrismaModule,
    ReservationsModule,

  ],
  controllers: [AppController],
  providers: [AppService],
})



export class AppModule { }
