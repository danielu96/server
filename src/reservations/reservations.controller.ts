import { Controller, Get } from '@nestjs/common';
import { Delete, Param } from '@nestjs/common';

import { ReservationsService } from './reservations.service';


@Controller('reservations')
export class ReservationsController {
    constructor(private readonly reservationsService: ReservationsService) { }

    @Get()
    async findAll() {
        return this.reservationsService.getAll();
    }
    // @Delete(':id')
    // async delete(@Param('id') id: string) {
    //     return this.reservationsService.deleteReservation(id);
    // }
    @Delete(':id')
    async delete(@Param('id') id: string) {
        await this.reservationsService.deleteReservation(id);
        return { message: 'Usunięto pomyślnie' };
    }
}
