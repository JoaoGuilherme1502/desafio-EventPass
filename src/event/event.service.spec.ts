import { Test, TestingModule } from '@nestjs/testing';
import { EventService } from './event.service';
import { PrismaService } from '../prisma/prisma.service';
import { BadRequestException, NotFoundException } from '@nestjs/common';
import { EventStatus } from '@prisma/client';

describe('EventService', () => {
  let service: EventService;

  const prismaMock = {
    event: {
      findFirst: jest.fn(),
      findUnique: jest.fn(),
      findMany: jest.fn(),
      create: jest.fn(),
      update: jest.fn(),
    },
  };

  beforeEach(async () => {
    jest.clearAllMocks();

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        EventService,
        {
          provide: PrismaService,
          useValue: prismaMock,
        },
      ],
    }).compile();

    service = module.get<EventService>(EventService);
  });

  /*
   CREATE EVENT
  */

  it('deve criar um evento válido', async () => {
    prismaMock.event.findFirst.mockResolvedValue(null);
    prismaMock.event.create.mockResolvedValue({
      id: 1,
      status: EventStatus.SCHEDULED,
    });

    const start = new Date(Date.now() + 60_000);
    const end = new Date(Date.now() + 120_000);

    const result = await service.create(1, {
      title: 'Evento válido',
      description: 'Descrição',
      startDateTime: start,
      endDateTime: end,
    } as any);

    expect(result.status).toBe(EventStatus.SCHEDULED);
  });

  it('deve bloquear se endDateTime <= startDateTime', async () => {
    const start = new Date(Date.now() + 60_000);
    const end = new Date(Date.now() + 30_000);

    await expect(
      service.create(1, {
        title: 'Evento inválido',
        startDateTime: start,
        endDateTime: end,
      } as any),
    ).rejects.toThrow(BadRequestException);
  });

  it('deve bloquear criação de evento no passado', async () => {
    const past = new Date(Date.now() - 60_000);

    await expect(
      service.create(1, {
        title: 'Evento passado',
        startDateTime: past,
        endDateTime: new Date(Date.now() + 60_000),
      } as any),
    ).rejects.toThrow(BadRequestException);
  });

  it('deve bloquear conflito de horário (overlap)', async () => {
    prismaMock.event.findFirst.mockResolvedValue({
      id: 99,
      status: EventStatus.SCHEDULED,
    });

    const start = new Date(Date.now() + 60_000);
    const end = new Date(Date.now() + 120_000);

    await expect(
      service.create(1, {
        title: 'Evento conflitante',
        startDateTime: start,
        endDateTime: end,
      } as any),
    ).rejects.toThrow(BadRequestException);
  });

  /*
   FIND EVENTS
  */

  it('deve listar eventos do usuário ordenados', async () => {
    prismaMock.event.findMany.mockResolvedValue([
      { id: 1 },
      { id: 2 },
    ]);

    const result = await service.findAllByUser(1);

    expect(result.length).toBe(2);
    expect(prismaMock.event.findMany).toHaveBeenCalled();
  });

  /*
   CANCEL EVENT
  */

  it('deve cancelar um evento válido', async () => {
    prismaMock.event.findUnique.mockResolvedValue({
      id: 1,
      status: EventStatus.SCHEDULED,
    });

    prismaMock.event.update.mockResolvedValue({
      id: 1,
      status: EventStatus.CANCELED,
    });

    const result = await service.cancel(1);

    expect(result.status).toBe(EventStatus.CANCELED);
  });

  it('deve bloquear cancelamento de evento inexistente', async () => {
    prismaMock.event.findUnique.mockResolvedValue(null);

    await expect(service.cancel(999)).rejects.toThrow(NotFoundException);
  });

  it('deve bloquear cancelamento de evento já cancelado', async () => {
    prismaMock.event.findUnique.mockResolvedValue({
      id: 1,
      status: EventStatus.CANCELED,
    });

    await expect(service.cancel(1)).rejects.toThrow(BadRequestException);
  });

  it('deve bloquear cancelamento de evento finalizado', async () => {
    prismaMock.event.findUnique.mockResolvedValue({
      id: 1,
      status: EventStatus.COMPLETED,
    });

    await expect(service.cancel(1)).rejects.toThrow(BadRequestException);
  });
});
