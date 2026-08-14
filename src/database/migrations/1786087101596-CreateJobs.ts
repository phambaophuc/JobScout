import { MigrationInterface, QueryRunner } from 'typeorm';

export class CreateJobs1786087101596 implements MigrationInterface {
  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      CREATE TABLE "jobs" (
        "id" SERIAL NOT NULL,
        "title" VARCHAR(255) NOT NULL,
        "company" VARCHAR(255) NOT NULL,
        "location" VARCHAR(255),
        "salary" VARCHAR(255),
        "url" TEXT NOT NULL,
        "source" VARCHAR(100) NOT NULL,
        "skills" TEXT[] NOT NULL DEFAULT '{}',
        "created_at" TIMESTAMP NOT NULL DEFAULT now(),
        "exp" VARCHAR(100),
        "posted_at" VARCHAR(100),

        CONSTRAINT "PK_jobs_id"
          PRIMARY KEY ("id"),

        CONSTRAINT "UQ_jobs_source_url"
          UNIQUE ("source", "url")
      )
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      DROP TABLE jobs;
    `);
  }
}
