import { ReservationsService } from './reservations.service';
import { PrismaClient } from '@prisma/client';

// 1) Mockujemy cały moduł @prisma/client
jest.mock('@prisma/client', () => {
  const mReservation = {
    findMany: jest.fn(),
    delete: jest.fn(),
  };
  return {
    PrismaClient: jest.fn(() => ({ reservation: mReservation })),
  };
});

// 2) Tworzymy instancję serwisu
describe('ReservationsService', () => {
  let service: ReservationsService;
  let prisma: PrismaClient;

  const mockData = [
    { id: '1', date: '2025-08-12', time: '10:00', profile: { firstName: 'Jan', lastName: 'Kowalski' } },
    { id: '2', date: '2025-08-13', time: '11:00', profile: { firstName: 'Anna', lastName: 'Nowak' } },
  ];

  beforeAll(() => {
    // `ReservationsService` użyje zmockowanej wersji PrismaClient
    service = new ReservationsService();
    prisma = new PrismaClient();
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('getAll powinno wywołać prisma.reservation.findMany i zwrócić dane', async () => {
    // arrange
    (prisma.reservation.findMany as jest.Mock).mockResolvedValue(mockData);

    // act
    const result = await service.getAll();

    // assert
    expect(prisma.reservation.findMany).toHaveBeenCalledWith({
      select: {
        id: true,
        date: true,
        time: true,
        profile: { select: { firstName: true, lastName: true } },
      },
      orderBy: { date: 'desc' },
    });
    expect(result).toEqual(mockData);
  });

  it('deleteReservation powinno wywołać prisma.reservation.delete i zwrócić usunięty rekord', async () => {
    // arrange
    const deleted = { id: '1', date: '2025-08-12', time: '10:00', profile: { firstName: 'Jan', lastName: 'Kowalski' } };
    (prisma.reservation.delete as jest.Mock).mockResolvedValue(deleted);

    // act
    const result = await service.deleteReservation('1');

    // assert
    expect(prisma.reservation.delete).toHaveBeenCalledWith({ where: { id: '1' } });
    expect(result).toEqual(deleted);
  });
});