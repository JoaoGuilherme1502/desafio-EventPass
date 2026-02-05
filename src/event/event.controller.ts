import { Controller, Post, Get, Patch, Body, Param, ParseIntPipe } from '@nestjs/common';
import { EventService } from './event.service';
import { CreateEventDto } from './dto/create-event.dto';
import { ApiEventTag, ApiCreateEvent, ApiGetEventsByUser, ApiCancelEvent } from './swagger/event.swagger';

@ApiEventTag()
@Controller('events')
export class EventController {
    constructor(private readonly eventService: EventService) {}

    // Criar evento
    @Post(':userId')
    @ApiCreateEvent()
    create(
        @Param('userId', ParseIntPipe) userId: number,
        @Body() dto: CreateEventDto
    ) {
        return this.eventService.create(userId, dto);
    }

    // Listar eventos
    @Get(':userId')
    @ApiGetEventsByUser()
    findAllByUser(
        @Param('userId', ParseIntPipe) userId: number
    ) {
        return this.eventService.findAllByUser(userId)
    }

    // Cancelar evento
    @Patch(':id/cancel')
    @ApiCancelEvent()
    cancel(
        @Param('id', ParseIntPipe) enventId: number
    ) {
        return this.eventService.cancel(enventId)
    }
}
