import { Controller, Get, Delete, Param, Query } from '@nestjs/common';

import { PrismaClient } from '@prisma/client';
import { ReservationsService } from './reservations.service';
const prisma = new PrismaClient();

@Controller('reservations')
export class ReservationsController {
    constructor(private readonly reservationsService: ReservationsService) { }

    @Get()
    async findAll() {
        const data = await this.reservationsService.getAll();
        console.log('NestJS: findAll zostało wywołane');
        return {
            message: 'To z nest',
            data,                // oryginalna lista rezerwacji
        };
    }


    @Delete(':id')
    async delete(@Param('id') id: string) {
        const DELETE_SUCCESS_MSG = 'Reservation deleted successfully!';
        await this.reservationsService.deleteReservation(id);
        return { message: DELETE_SUCCESS_MSG };
    }


    @Get('search')  // teraz GET /reservations/search?...
    async search(
        @Query('query') query?: string,
        @Query('date') date?: string,
        @Query('time') time?: string,
    ) {
        return this.reservationsService.search({ query, date, time });
    }

}
