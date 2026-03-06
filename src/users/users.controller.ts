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
import { ApiBearerAuth, ApiTags, ApiOperation } from '@nestjs/swagger';

import { UsersService } from './users.service';

import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { UserResponseDto } from './dto/user-response.dto';

import { Roles } from '../auth/decorators/roles.decorator';
import { Public } from '../auth/decorators/public.decorator';

@ApiTags('Users')
@ApiBearerAuth()
@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Public()
  @Post()
  @ApiOperation({ summary: 'Create a new user' })
  async create(@Body() createUserDto: CreateUserDto) {
    const user = await this.usersService.create(createUserDto);
    return UserResponseDto.fromEntity(user);
  }

  @Roles('ADMIN')
  @Get()
  @ApiOperation({ summary: 'Get all users with pagination' })
  async findAll(
    @Query('page') page?: string,
    @Query('pageSize') pageSize?: string,
  ) {
    const pageNumber = page ? parseInt(page, 10) : 1;
    const sizeNumber = Math.min(pageSize ? parseInt(pageSize, 10) : 10, 50);

    const result = await this.usersService.findAll(pageNumber, sizeNumber);

    return {
      total: result.total,
      page: result.page,
      pageSize: result.pageSize,
      data: result.data.map((user) => UserResponseDto.fromEntity(user)),
    };
  }

  @Roles('ADMIN')
  @Get(':id')
  @ApiOperation({ summary: 'Get user by id' })
  async findOne(@Param('id') id: string) {
    const user = await this.usersService.findOne(Number(id));
    return UserResponseDto.fromEntity(user);
  }

  @Roles('ADMIN')
  @Patch(':id')
  @ApiOperation({ summary: 'Update user' })
  async update(@Param('id') id: string, @Body() updateUserDto: UpdateUserDto) {
    const user = await this.usersService.update(Number(id), updateUserDto);
    return UserResponseDto.fromEntity(user);
  }

  @Roles('ADMIN')
  @Delete(':id')
  @ApiOperation({ summary: 'Delete user' })
  async remove(@Param('id') id: string) {
    await this.usersService.remove(Number(id));
    return { message: 'User deleted successfully' };
  }
}
