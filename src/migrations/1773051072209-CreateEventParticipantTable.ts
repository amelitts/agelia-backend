import { MigrationInterface, QueryRunner } from 'typeorm';

export class CreateEventParticipantTable1737051072209 implements MigrationInterface {
  name = 'CreateEventParticipantTable1737051072209';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      CREATE TABLE event_participant (
        id INT NOT NULL AUTO_INCREMENT,
        userId INT NOT NULL,
        eventId INT NOT NULL,
        joinedAt DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
        PRIMARY KEY (id),
        UNIQUE KEY unique_user_event (userId, eventId),
        CONSTRAINT fk_eventparticipant_user
          FOREIGN KEY (userId)
          REFERENCES user(id)
          ON DELETE CASCADE,
        CONSTRAINT fk_eventparticipant_event
          FOREIGN KEY (eventId)
          REFERENCES event(id)
          ON DELETE CASCADE
      ) ENGINE=InnoDB;
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`DROP TABLE event_participant`);
  }
}
