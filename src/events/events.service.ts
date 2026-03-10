import {
  Injectable,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';

import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { Event } from './event.entity';
import { EventParticipant } from './event-participant.entity';
import { CreateEventDto } from './dto/create-event.dto';
import { UpdateEventDto } from './dto/update-event.dto';

@Injectable()
export class EventsService {
  constructor(
    @InjectRepository(Event)
    private readonly eventRepository: Repository<Event>,

    @InjectRepository(EventParticipant)
    private readonly participantRepository: Repository<EventParticipant>,
  ) {}

  async create(createEventDto: CreateEventDto) {
    const event = this.eventRepository.create(createEventDto);
    return this.eventRepository.save(event);
  }

  async findAll(pageNumber = 1, limitNumber = 10) {
    const skip = (pageNumber - 1) * limitNumber;

    const events = await this.eventRepository.find({
      skip,
      take: limitNumber,
      order: {
        id: 'DESC',
      },
    });

    return events;
  }

  async findOne(id: number) {
    const event = await this.eventRepository.findOne({
      where: { id },
    });

    if (!event) {
      throw new NotFoundException('Event not found');
    }

    return event;
  }

  async update(id: number, updateEventDto: UpdateEventDto) {
    const event = await this.findOne(id);

    Object.assign(event, updateEventDto);

    return this.eventRepository.save(event);
  }

  async remove(id: number) {
    const event = await this.findOne(id);

    await this.eventRepository.remove(event);

    return { message: 'Event deleted' };
  }

  async joinEvent(eventId: number, userId: number) {
    const event = await this.eventRepository.findOne({
      where: { id: eventId },
    });

    if (!event) {
      throw new NotFoundException('Event not found');
    }

    const existing = await this.participantRepository.findOne({
      where: {
        event: { id: eventId },
        user: { id: userId },
      },
    });

    if (existing) {
      throw new BadRequestException('User already joined this event');
    }

    const participant = this.participantRepository.create({
      event: { id: eventId },
      user: { id: userId },
    });

    return this.participantRepository.save(participant);
  }

  async getParticipants(eventId: number) {
    return this.participantRepository.find({
      where: {
        event: { id: eventId },
      },
      relations: ['user'],
    });
  }
}
