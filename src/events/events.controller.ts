import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  ParseIntPipe,
  Req,
  Query,
  BadRequestException,
  HttpCode,
  HttpStatus,
} from '@nestjs/common';
import { Request } from 'express';
import { ApiBearerAuth, ApiOperation } from '@nestjs/swagger';

import { EventsService } from './events.service';
import { CreateEventDto } from './dto/create-event.dto';
import { UpdateEventDto } from './dto/update-event.dto';
import { EventResponseDto } from './dto/event-response.dto';

import { UserRole } from '../users/enums/user-role.enum';

interface AuthRequest extends Request {
  user: {
    id: number;
    role: UserRole;
  };
}

@ApiBearerAuth()
@Controller('events')
export class EventsController {
  constructor(private readonly eventsService: EventsService) {}

  @Post()
  @ApiOperation({ summary: 'Create a new event' })
  async create(
    @Body() createEventDto: CreateEventDto,
    @Req() req: AuthRequest,
  ): Promise<EventResponseDto> {
    const user = req.user;

    const event = await this.eventsService.create(createEventDto, user.id);

    return EventResponseDto.fromEntity(event);
  }

  @Get()
  @ApiOperation({ summary: 'Get events with pagination' })
  async findAll(
    @Query('page') page?: string,
    @Query('pageSize') pageSize?: string,
  ) {
    const pageNumber = page ? Number(page) : 1;
    const sizeNumber = pageSize ? Number(pageSize) : 10;

    if (Number.isNaN(pageNumber) || pageNumber < 1) {
      throw new BadRequestException('Page must be a positive number');
    }

    if (Number.isNaN(sizeNumber) || sizeNumber < 1) {
      throw new BadRequestException('Page size must be a positive number');
    }

    const limit = Math.min(sizeNumber, 50);

    const result = await this.eventsService.findAll(pageNumber, limit);

    return {
      total: result.total,
      page: result.page,
      pageSize: result.pageSize,
      data: result.data.map((event) => EventResponseDto.fromEntity(event)),
    };
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get event by id' })
  async findOne(
    @Param('id', ParseIntPipe) id: number,
  ): Promise<EventResponseDto> {
    const event = await this.eventsService.findOne(id);

    return EventResponseDto.fromEntity(event);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update event' })
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateEventDto: UpdateEventDto,
  ): Promise<EventResponseDto> {
    const event = await this.eventsService.update(id, updateEventDto);

    return EventResponseDto.fromEntity(event);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({ summary: 'Delete event' })
  async remove(
    @Param('id', ParseIntPipe) id: number,
    @Req() req: AuthRequest,
  ): Promise<void> {
    const user = req.user;

    await this.eventsService.remove(id, user.id, user.role);
  }

  @Post(':id/participants')
  @ApiOperation({ summary: 'Join an event' })
  async joinEvent(
    @Param('id', ParseIntPipe) id: number,
    @Req() req: AuthRequest,
  ) {
    const user = req.user;

    return this.eventsService.joinEvent(id, user.id);
  }

  @Get(':id/participants')
  @ApiOperation({ summary: 'Get event participants' })
  async getParticipants(@Param('id', ParseIntPipe) id: number) {
    return this.eventsService.getParticipants(id);
  }
}
