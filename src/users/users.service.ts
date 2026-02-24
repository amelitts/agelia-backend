import {
  Injectable,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { User } from './user.entity';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { UserResponseDto } from './dto/user-response.dto';
import { UserRole } from './enums/user-role.enum';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User)
    private readonly usersRepository: Repository<User>,
  ) {}

  async create(createUserDto: CreateUserDto): Promise<UserResponseDto> {
    const user = this.usersRepository.create({
      ...createUserDto,
      role: UserRole.USER,
    });

    const savedUser = await this.usersRepository.save(user);

    return UserResponseDto.fromEntity(savedUser);
  }

  async findAll(limit = 10, offset = 0): Promise<UserResponseDto[]> {
    if (limit < 0 || offset < 0) {
      throw new BadRequestException('limit y offset no pueden ser negativos');
    }

    const safeLimit = Math.min(limit, 50);

    const users = await this.usersRepository.find({
      take: safeLimit,
      skip: offset,
      order: { id: 'ASC' },
    });

    return users.map((user) => UserResponseDto.fromEntity(user));
  }

  async findOne(id: number): Promise<UserResponseDto> {
    const user = await this.usersRepository.findOne({
      where: { id },
    });

    if (!user) {
      throw new NotFoundException('Usuario no encontrado');
    }

    return UserResponseDto.fromEntity(user);
  }

  async update(
    id: number,
    updateData: UpdateUserDto,
  ): Promise<UserResponseDto> {
    const user = await this.usersRepository.findOne({
      where: { id },
    });

    if (!user) {
      throw new NotFoundException('Usuario no encontrado');
    }

    Object.assign(user, updateData);

    const updatedUser = await this.usersRepository.save(user);

    return UserResponseDto.fromEntity(updatedUser);
  }

  async remove(id: number): Promise<void> {
    const user = await this.usersRepository.findOne({
      where: { id },
    });

    if (!user) {
      throw new NotFoundException('Usuario no encontrado');
    }

    await this.usersRepository.remove(user);
  }
}
