import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  Query,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';

import { EventsService } from './events.service';
import { CreateEventDto } from './dto/create-event.dto';
import { UpdateEventDto } from './dto/update-event.dto';
import { EventResponseDto } from './dto/event-response.dto';

@ApiTags('Events')
@ApiBearerAuth()
@Controller('events')
export class EventsController {
  constructor(private readonly eventsService: EventsService) {}

  @Post()
  @ApiOperation({ summary: 'Create event' })
  async create(@Body() createEventDto: CreateEventDto) {
    const event = await this.eventsService.create(createEventDto, 1);
    return EventResponseDto.fromEntity(event);
  }

  @Get()
  @ApiOperation({ summary: 'Get all events with pagination' })
  async findAll(@Query('page') page?: string, @Query('limit') limit?: string) {
    const pageNumber = page ? parseInt(page, 10) : 1;
    const limitNumber = limit ? parseInt(limit, 10) : 10;

    const events = await this.eventsService.findAll(pageNumber, limitNumber);

    return events.map((event) => EventResponseDto.fromEntity(event));
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get event by id' })
  async findOne(@Param('id') id: string) {
    const event = await this.eventsService.findOne(Number(id));
    return EventResponseDto.fromEntity(event);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update event' })
  async update(
    @Param('id') id: string,
    @Body() updateEventDto: UpdateEventDto,
  ) {
    const event = await this.eventsService.update(Number(id), updateEventDto);
    return EventResponseDto.fromEntity(event);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete event' })
  async remove(@Param('id') id: string) {
    await this.eventsService.remove(Number(id));
    return { message: 'Event deleted successfully' };
  }
}
