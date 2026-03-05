import { Controller, Post, Body, UseGuards, Request } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { Request as ExpressRequest } from 'express';

import { EventsService } from './events.service';
import { CreateEventDto } from './dto/create-event.dto';

interface AuthRequest extends ExpressRequest {
  user: {
    id: number;
    email: string;
    role: string;
  };
}

@ApiTags('Events')
@Controller('events')
export class EventsController {
  constructor(private readonly eventsService: EventsService) {}

  @Post()
  @ApiBearerAuth()
  @UseGuards(AuthGuard('jwt'))
  async create(
    @Body() createEventDto: CreateEventDto,
    @Request() req: AuthRequest,
  ) {
    const userId = req.user.id;

    return this.eventsService.create(createEventDto, userId);
  }
}
