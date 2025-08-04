import { Injectable } from '@nestjs/common';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

@Injectable()
export class ReservationsService {
    async getAll() {
        return prisma.reservation.findMany({
            select: {
                id: true,
                date: true,
                time: true,
                profile: { select: { firstName: true, lastName: true } },
            },
            orderBy: { date: 'desc' },
        });
    }
    async deleteReservation(reservationId: string) {
        return prisma.reservation.delete({
            where: { id: reservationId },
        });
    }
}

