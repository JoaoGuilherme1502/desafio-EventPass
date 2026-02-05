import { EventService } from './event.service';
import { CreateEventDto } from './dto/create-event.dto';
export declare class EventController {
    private readonly eventService;
    constructor(eventService: EventService);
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
    cancel(enventId: number): Promise<{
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
}
