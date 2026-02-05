import { PrismaService } from '../prisma/prisma.service';
import { CreateEventDto } from './dto/create-event.dto';
export declare class EventService {
    private readonly prisma;
    constructor(prisma: PrismaService);
    create(userId: number, dto: CreateEventDto): Promise<{
        description: string | null;
        title: string;
        startDateTime: Date;
        endDateTime: Date;
        id: number;
        status: import("@prisma/client").$Enums.EventStatus;
        userId: number;
        createdAt: Date;
        updatedAt: Date;
    }>;
    findAllByUser(userId: number): Promise<{
        description: string | null;
        title: string;
        startDateTime: Date;
        endDateTime: Date;
        id: number;
        status: import("@prisma/client").$Enums.EventStatus;
        userId: number;
        createdAt: Date;
        updatedAt: Date;
    }[]>;
    cancel(eventId: number): Promise<{
        description: string | null;
        title: string;
        startDateTime: Date;
        endDateTime: Date;
        id: number;
        status: import("@prisma/client").$Enums.EventStatus;
        userId: number;
        createdAt: Date;
        updatedAt: Date;
    }>;
    private ensureUserExists;
}
