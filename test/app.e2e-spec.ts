import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication, HttpStatus } from '@nestjs/common';
import * as request from 'supertest';
import { AppModule } from './../src/app.module';
import { PrismaService } from '../prisma/prisma.service';
import { randomUUID } from 'crypto';

describe('ReservationsController (e2e)', () => {
  let app: INestApplication;
  let prisma: PrismaService;

  beforeAll(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();
    prisma = moduleFixture.get<PrismaService>(PrismaService);
    await app.init();
  });

  afterAll(async () => {
    // wyczyść testowe dane i zamknij aplikację
    await prisma.profile.deleteMany({
      where: {
        clerkId: {
          startsWith: 'test-', // lub inny wzorzec
        },
      },
    });
    // await prisma.reservation.deleteMany();
    await prisma.reservation.deleteMany({
      where: {
        profile: {
          clerkId: {
            startsWith: 'test-', // lub inny unikalny prefix
          },
        },
      },
    });
    await prisma.$disconnect();
    await app.close();
  });

  describe('DELETE /reservations/:id', () => {
    let reservationId: string;

    beforeEach(async () => {
      const clerkId = `test-${randomUUID()}`;
      const profile = await prisma.profile.create({
        data: {
          clerkId,
          firstName: 'E2E',
          lastName: 'Tester',
          username: 'e2e_tester',
          email: 'e2e@example.com',
          profileImage: 'https://example.com/image.png',
        },
      });

      const reservation = await prisma.reservation.create({
        data: {
          profileId: profile.clerkId,
          date: new Date(),
          time: '12:00',
        },
      });

      reservationId = reservation.id;
    });

    it('should delete an existing reservation', () => {
      return request(app.getHttpServer())
        .delete(`/reservations/${reservationId}`)
        .expect(HttpStatus.OK)
        .expect(({ body }) => {
          expect(body).toEqual({
            message: 'Reservation deleted successfully!',
          });
        });
    });

    it('should return 404 for non-existing reservation', () => {
      return request(app.getHttpServer())
        .delete(`/reservations/non-existent-id`)
        .expect(HttpStatus.NOT_FOUND)
        .expect(({ body }) => {
          expect(body.message).toContain(
            'Rezerwacja o ID non-existent-id nie istnieje.'
          );
        });
    });

    it('should return 404 for force-error test trigger', () => {
      return request(app.getHttpServer())
        .delete(`/reservations/force-error`)
        .expect(HttpStatus.NOT_FOUND)
        .expect(({ body }) => {
          expect(body.message).toContain(
            'Testowy błąd: rezerwacja o ID force-error nie istnieje.'
          );
        });
    });

    it('should return 500 for force-internal test trigger', () => {
      return request(app.getHttpServer())
        .delete(`/reservations/force-internal`)
        .expect(HttpStatus.INTERNAL_SERVER_ERROR)
        .expect(({ body }) => {
          expect(body.message).toContain(
            'Testowy błąd serwera przy usuwaniu force-internal.'
          );
        });
    });
  });
});