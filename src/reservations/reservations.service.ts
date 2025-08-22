import { Injectable } from '@nestjs/common';
import { PrismaClient } from '@prisma/client';


import {
    NotFoundException,
    InternalServerErrorException,
} from '../exceptions/custom-exceptions';

const prisma = new PrismaClient();

interface SearchFilters {
    query?: string
    date?: string
    time?: string
}

@Injectable()
export class ReservationsService {

    async getAll() {
        return prisma.reservation.findMany({
            select: {
                id: true,
                profileId: true,
                createdAt: true,
                updatedAt: true,
                date: true,
                time: true,
                profile: {
                    select: {
                        id: true,
                        firstName: true,
                        lastName: true,
                    },
                },
            },
            orderBy: { date: 'desc' },
        });
    }



    async deleteReservation(reservationId: string) {
        // 1. Wymuszenie testowego błędu NotFound
        if (reservationId === 'force-error') {
            throw new NotFoundException(
                `Testowy błąd: rezerwacja o ID ${reservationId} nie istnieje.`,
            );
        }

        // 2. (Opcjonalnie) Wymuszenie testowego błędu 500
        if (reservationId === 'force-internal') {
            throw new InternalServerErrorException(
                `Testowy błąd serwera przy usuwaniu ${reservationId}.`,
            );
        }

        // 3. Standardowa logika usuwania
        try {
            return await prisma.reservation.delete({
                where: { id: reservationId },
            });
        } catch (error: any) {
            if (error.code === 'P2025') {
                throw new NotFoundException(
                    `Rezerwacja o ID ${reservationId} nie istnieje.`,
                );
            }
            throw new InternalServerErrorException(
                'Nie udało się usunąć rezerwacji, spróbuj ponownie.',
            );
        }
    }
    async search(filters: SearchFilters) {
        const { query, date, time } = filters

        // build a “where” object dynamically
        const where: any = {}

        if (query) {
            // match either firstName or lastName
            where.profile = {
                OR: [
                    { firstName: { contains: query, mode: 'insensitive' } },
                    { lastName: { contains: query, mode: 'insensitive' } },
                ],
            }
        }

        if (filters.date) {
            // Generujemy początek i koniec dnia w lokalnej strefie czasowej
            const dayStart = new Date(filters.date);
            dayStart.setHours(0, 0, 0, 0);

            const dayEnd = new Date(filters.date);
            dayEnd.setHours(23, 59, 59, 999);

            where.date = {
                gte: dayStart,
                lte: dayEnd,
            };
        }


        if (time) {
            where.time = time
        }

        return prisma.reservation.findMany({
            where,
            select: {
                id: true,
                profileId: true,
                createdAt: true,
                updatedAt: true,
                date: true,
                time: true,
                profile: {
                    select: {
                        id: true,
                        firstName: true,
                        lastName: true,
                    },
                },
            },
            orderBy: { date: 'desc' },
        })
    }
}

