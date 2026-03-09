import {
  Entity,
  PrimaryGeneratedColumn,
  ManyToOne,
  CreateDateColumn,
  Index,
} from 'typeorm';

import { User } from '../users/user.entity';
import { Event } from '../events/event.entity';

@Entity()
@Index(['user', 'event'], { unique: true })
export class EventParticipant {
  @PrimaryGeneratedColumn()
  id: number;

  @ManyToOne(() => User)
  user: User;

  @ManyToOne(() => Event)
  event: Event;

  @CreateDateColumn()
  joinedAt: Date;
}
