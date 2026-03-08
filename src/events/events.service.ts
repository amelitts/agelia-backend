import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { Event } from './event.entity';
import { User } from '../users/user.entity';

import { CreateEventDto } from './dto/create-event.dto';
import { UpdateEventDto } from './dto/update-event.dto';

@Injectable()
export class EventsService {
  constructor(
    @InjectRepository(Event)
    private readonly eventsRepository: Repository<Event>,

    @InjectRepository(User)
    private readonly usersRepository: Repository<User>,
  ) {}

  async create(createEventDto: CreateEventDto, userId: number): Promise<Event> {
    const user = await this.usersRepository.findOne({
      where: { id: userId },
    });

    if (!user) {
      throw new NotFoundException('User not found');
    }

    const event = this.eventsRepository.create({
      ...createEventDto,
      creator: user,
    });

    const savedEvent = await this.eventsRepository.save(event);

    const result = await this.eventsRepository.findOne({
      where: { id: savedEvent.id },
      relations: ['creator'],
    });

    if (!result) {
      throw new NotFoundException('Event not found after creation');
    }

    return result;
  }

  async findAll(page: number, limit: number): Promise<Event[]> {
    const skip = (page - 1) * limit;

    return this.eventsRepository.find({
      relations: ['creator'],
      order: { createdAt: 'DESC' },
      skip,
      take: limit,
    });
  }

  async findOne(id: number): Promise<Event> {
    const event = await this.eventsRepository.findOne({
      where: { id },
      relations: ['creator'],
    });

    if (!event) {
      throw new NotFoundException(`Event with id ${id} not found`);
    }

    return event;
  }

  async update(id: number, updateEventDto: UpdateEventDto): Promise<Event> {
    const event = await this.findOne(id);

    await this.eventsRepository.update(event.id, updateEventDto);

    return this.findOne(id);
  }

  async remove(id: number): Promise<{ message: string }> {
    const event = await this.findOne(id);

    await this.eventsRepository.remove(event);

    return { message: 'Event deleted' };
  }
}
