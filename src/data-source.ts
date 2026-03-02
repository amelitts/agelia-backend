import 'dotenv/config';
import { DataSource } from 'typeorm';
import { User } from './users/user.entity';
import { Event } from './events/event.entity';

export const AppDataSource = new DataSource({
  type: 'mysql',
  host: 'localhost',
  port: 3306,
  username: 'root',
  password: 'justmE97.',
  database: 'agelia_backend',
  entities: [User, Event],
  migrations: ['src/migrations/*.ts'],
});
