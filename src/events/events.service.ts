import {
  Injectable,
  NotFoundException,
  BadRequestException,
  ForbiddenException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { Event } from './event.entity';
import { EventParticipant } from './event-participant.entity';
import { User } from '../users/user.entity';
import { UserRole } from '../users/enums/user-role.enum';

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

  async create(
    createEventDto: CreateEventDto,
    user: { id: number; role: UserRole },
  ): Promise<Event> {
    const eventDate = new Date(createEventDto.eventDate);

    if (eventDate <= new Date()) {
      throw new BadRequestException('Event date must be in the future');
    }

    const event = this.eventRepository.create({
      ...createEventDto,
      creatorId: user.id,
    });

    return this.eventRepository.save(event);
  }

  async findAll(
    page: number,
    pageSize: number,
  ): Promise<{
    data: Event[];
    total: number;
    page: number;
    pageSize: number;
  }> {
    if (page < 1 || pageSize < 1) {
      throw new BadRequestException('Invalid pagination values');
    }

    const safePageSize = Math.min(pageSize, 50);
    const skip = (page - 1) * safePageSize;

    const [events, total] = await this.eventRepository.findAndCount({
      relations: ['creator'],
      take: safePageSize,
      skip,
      order: { eventDate: 'ASC' },
    });

    return {
      data: events,
      total,
      page,
      pageSize: safePageSize,
    };
  }

  async findOne(id: number): Promise<Event> {
    const event = await this.eventRepository.findOne({
      where: { id },
      relations: ['creator'],
    });

    if (!event) {
      throw new NotFoundException('Event not found');
    }

    return event;
  }

  async update(
    id: number,
    updateEventDto: UpdateEventDto,
    user: { id: number; role: UserRole },
  ): Promise<Event> {
    const event = await this.findOne(id);

    const isCreator = event.creatorId === user.id;
    const isAdmin = user.role === UserRole.ADMIN;

    if (!isCreator && !isAdmin) {
      throw new ForbiddenException('You cannot update this event');
    }

    if (updateEventDto.eventDate) {
      const newDate = new Date(updateEventDto.eventDate);

      if (newDate <= new Date()) {
        throw new BadRequestException('Event date must be in the future');
      }
    }

    Object.assign(event, updateEventDto);

    return this.eventRepository.save(event);
  }

  async remove(
    id: number,
    user: { id: number; role: UserRole },
  ): Promise<void> {
    const event = await this.findOne(id);

    const isCreator = event.creatorId === user.id;
    const isAdmin = user.role === UserRole.ADMIN;

    if (!isCreator && !isAdmin) {
      throw new ForbiddenException('You cannot delete this event');
    }

    await this.eventRepository.remove(event);
  }

  async joinEvent(
    eventId: number,
    user: { id: number; role: UserRole },
  ): Promise<EventParticipant> {
    const event = await this.findOne(eventId);

    if (event.creatorId === user.id) {
      throw new BadRequestException('Creator cannot join their own event');
    }

    if (event.eventDate <= new Date()) {
      throw new BadRequestException('Cannot join past events');
    }

    const existingParticipant = await this.participantRepository.findOne({
      where: {
        event: { id: eventId },
        user: { id: user.id },
      },
    });

    if (existingParticipant) {
      throw new BadRequestException('User already joined this event');
    }

    const participant = this.participantRepository.create({
      event,
      user: { id: user.id } as User,
    });

    return this.participantRepository.save(participant);
  }

  async getParticipants(eventId: number): Promise<User[]> {
    await this.findOne(eventId);

    const participants = await this.participantRepository.find({
      where: {
        event: { id: eventId },
      },
      relations: ['user'],
    });

    return participants.map((p) => p.user);
  }
}
