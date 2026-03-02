import { Controller, Post, Body, Request } from '@nestjs/common';

import { EventsService } from './events.service';
import { CreateEventDto } from './dto/create-event.dto';

@Controller('events')
export class EventsController {
  constructor(private readonly eventsService: EventsService) {}

  @Post()
  async create(@Body() createEventDto: CreateEventDto, @Request() req) {
    const userId = req.user.id;
    return this.eventsService.create(createEventDto, userId);
  }
}
