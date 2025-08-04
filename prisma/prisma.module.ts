// import { PrismaService } from './prisma/prisma.service';
import { Module } from '@nestjs/common';
import { PrismaService } from "./prisma.service";

@Module({
    providers: [PrismaService],
    exports: [PrismaService],
})
export class PrismaModule { }
