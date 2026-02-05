import { Injectable, BadRequestException, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateEventDto } from './dto/create-event.dto';
import { EventStatus } from '@prisma/client';

@Injectable()
export class EventService {
    constructor(private readonly prisma: PrismaService) {}

    /* 
        Criação de evento
    */
    async create(userId: number, dto: CreateEventDto) {
        await this.ensureUserExists(userId);

        const { startDateTime, endDateTime } = dto;
        const now = new Date();

        // Restrições de tempo
        if (endDateTime <= startDateTime) {
            throw new BadRequestException('A data de fim deve ser maior que a data de início.');
        }

        if (startDateTime < now) {
            throw new BadRequestException('Não é permitido criar eventos no passado.');
        }
        
        // Conflito da agenda
        const conflict  = await this.prisma.event.findFirst({
            where: {
                userId,
                status: EventStatus.SCHEDULED,
                AND: [
                    { startDateTime: { lt: endDateTime } },
                    { endDateTime: { gt: startDateTime } },
                ],
            },
        });

        if (conflict) {
            throw new BadRequestException('Já existe um evento agendado nesse intervalo');
        }

        return this.prisma.event.create({
            data: {
                title: dto.title,
                description: dto.description,
                startDateTime,
                endDateTime,
                status: EventStatus.SCHEDULED,
                userId,
            },
        });
    }

    /*
        Listar eventos do usuário
    */
    async findAllByUser(userId: number) {
        await this.ensureUserExists(userId)
        
        return this.prisma.event.findMany({
            where: { userId },
            orderBy: {
                startDateTime: 'asc',
            },
        });
    }

    /*
        Cancelar evento
    */
    async cancel(eventId: number) {
        const event = await this.prisma.event.findUnique({
            where: { id: eventId },
        });

        if (!event) {
            throw new NotFoundException('Evento não encontrado.');
        }

        if (event.status === EventStatus.COMPLETED) {
            throw new BadRequestException('Eventos finalizados não podem ser cancelados');
        }

        if (event.status === EventStatus.CANCELED) {
            throw new BadRequestException('Evento já cancelado');
        }

        return this.prisma.event.update({
            where: { id: eventId },
            data: {
                status: EventStatus.CANCELED
            }
        })
    }

    private async ensureUserExists(userId: number) {
        const user = await this.prisma.user.findUnique({
            where: {id: userId}
        });

        if (!user) {
            throw new NotFoundException('Usuário não encontrado')
        }
    }
}
