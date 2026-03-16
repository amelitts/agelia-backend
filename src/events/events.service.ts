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

    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
  ) {}

  async create(
    createEventDto: CreateEventDto,
    creatorId: number,
  ): Promise<Event> {
    const eventDate = new Date(createEventDto.eventDate);

    if (eventDate <= new Date()) {
      throw new BadRequestException('Event date must be in the future');
    }

    const event = this.eventRepository.create({
      ...createEventDto,
      creatorId,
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

  async update(id: number, updateEventDto: UpdateEventDto): Promise<Event> {
    const event = await this.findOne(id);

    if (updateEventDto.eventDate) {
      const newDate = new Date(updateEventDto.eventDate);

      if (newDate <= new Date()) {
        throw new BadRequestException('Event date must be in the future');
      }
    }

    Object.assign(event, updateEventDto);

    return this.eventRepository.save(event);
  }

  async remove(id: number, userId: number, role: UserRole): Promise<void> {
    const event = await this.findOne(id);

    const isCreator = event.creatorId === userId;
    const isAdmin = role === UserRole.ADMIN;

    if (!isCreator && !isAdmin) {
      throw new ForbiddenException('You cannot delete this event');
    }

    await this.eventRepository.remove(event);
  }

  async joinEvent(eventId: number, userId: number) {
    const event = await this.findOne(eventId);

    if (event.creatorId === userId) {
      throw new BadRequestException('Creator cannot join their own event');
    }

    if (event.eventDate <= new Date()) {
      throw new BadRequestException('Cannot join past events');
    }

    const user = await this.userRepository.findOne({
      where: { id: userId },
    });

    if (!user) {
      throw new NotFoundException('User not found');
    }

    const existingParticipant = await this.participantRepository.findOne({
      where: {
        event: { id: eventId },
        user: { id: userId },
      },
      relations: ['event', 'user'],
    });

    if (existingParticipant) {
      throw new BadRequestException('User already joined this event');
    }

    const participant = this.participantRepository.create({
      event,
      user,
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
