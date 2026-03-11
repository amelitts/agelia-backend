import {
  Injectable,
  NotFoundException,
  ConflictException,
  BadRequestException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, MoreThanOrEqual, LessThanOrEqual } from 'typeorm';

import { Event } from './event.entity';
import { EventParticipant } from './event-participant.entity';
import { CreateEventDto } from './dto/create-event.dto';
import { UpdateEventDto } from './dto/update-event.dto';
import { EventResponseDto } from './dto/event-response.dto';
import { PaginationEventsDto } from './dto/pagination-events.dto';
import { ParticipantResponseDto } from './dto/participant-response.dto';

import { User } from '../users/user.entity';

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
  ): Promise<EventResponseDto> {
    const creator = await this.userRepository.findOne({
      where: { id: creatorId },
    });

    if (!creator) {
      throw new NotFoundException('Creator not found');
    }

    const event = this.eventRepository.create({
      ...createEventDto,
      creator,
    });

    const saved = await this.eventRepository.save(event);

    const fullEvent = await this.eventRepository.findOne({
      where: { id: saved.id },
      relations: ['creator'],
    });

    if (!fullEvent) {
      throw new NotFoundException('Event not found');
    }

    return EventResponseDto.fromEntity(fullEvent);
  }

  async findAll(
    paginationDto: PaginationEventsDto,
  ): Promise<EventResponseDto[]> {
    const { limit = 10, offset = 0, from, to } = paginationDto;

    const where: any = {};

    if (from) {
      where.eventDate = MoreThanOrEqual(new Date(from));
    }

    if (to) {
      where.eventDate = LessThanOrEqual(new Date(to));
    }

    const events = await this.eventRepository.find({
      where,
      relations: ['creator'],
      order: { eventDate: 'ASC' },
      take: Number(limit),
      skip: Number(offset),
    });

    return events.map((event) => EventResponseDto.fromEntity(event));
  }

  async findOne(id: number): Promise<EventResponseDto> {
    const event = await this.eventRepository.findOne({
      where: { id },
      relations: ['creator'],
    });

    if (!event) {
      throw new NotFoundException('Event not found');
    }

    return EventResponseDto.fromEntity(event);
  }

  async update(
    id: number,
    updateEventDto: UpdateEventDto,
  ): Promise<EventResponseDto> {
    const event = await this.eventRepository.findOne({
      where: { id },
      relations: ['creator'],
    });

    if (!event) {
      throw new NotFoundException('Event not found');
    }

    Object.assign(event, updateEventDto);

    await this.eventRepository.save(event);

    return EventResponseDto.fromEntity(event);
  }

  async remove(id: number): Promise<{ message: string }> {
    const event = await this.eventRepository.findOne({
      where: { id },
    });

    if (!event) {
      throw new NotFoundException('Event not found');
    }

    await this.eventRepository.remove(event);

    return { message: 'Event deleted' };
  }

  async joinEvent(eventId: number, userId: number): Promise<EventParticipant> {
    const event = await this.eventRepository.findOne({
      where: { id: eventId },
    });

    if (!event) {
      throw new NotFoundException('Event not found');
    }

    if (event.creatorId === userId) {
      throw new BadRequestException('Creator cannot join their own event');
    }

    const user = await this.userRepository.findOne({
      where: { id: userId },
    });

    if (!user) {
      throw new NotFoundException('User not found');
    }

    const existing = await this.participantRepository.findOne({
      where: { eventId, userId },
    });

    if (existing) {
      throw new ConflictException('User already joined this event');
    }

    const participant = this.participantRepository.create({
      eventId,
      userId,
      event,
      user,
    });

    return this.participantRepository.save(participant);
  }

  async getParticipants(eventId: number): Promise<ParticipantResponseDto[]> {
    const event = await this.eventRepository.findOne({
      where: { id: eventId },
    });

    if (!event) {
      throw new NotFoundException('Event not found');
    }

    const participants = await this.participantRepository.find({
      where: { eventId },
      relations: ['user'],
    });

    return participants.map((participant) =>
      ParticipantResponseDto.fromEntity(participant.user),
    );
  }
}
