import { Injectable } from '@nestjs/common';
import { JobRepository } from '../../domain/job.repository';
import { InjectRepository } from '@nestjs/typeorm';
import { JobEntity } from '../entities/job.entity';
import { Repository } from 'typeorm';
import { Job } from '../../domain/job';

@Injectable()
export class JobRepositoryImpl implements JobRepository {
  constructor(
    @InjectRepository(JobEntity)
    private readonly repo: Repository<JobEntity>,
  ) {}

  async save(job: Job): Promise<Job> {
    const entity = this.toEntity(job);
    const savedEntity = await this.repo.save(entity);
    return this.toDomain(savedEntity);
  }

  async findBySourceAndUrl(source: string, url: string): Promise<Job | null> {
    const entity = await this.repo.findOne({
      where: {
        source,
        url,
      },
    });

    if (!entity) {
      return null;
    }

    return this.toDomain(entity);
  }

  async findAll(): Promise<Job[]> {
    const entities = await this.repo.find({
      order: {
        createdAt: 'DESC',
      },
    });

    return entities.map((entity) => this.toDomain(entity));
  }

  async createMany(jobs: Job[]): Promise<void> {
    const entities = this.repo.create(jobs.map((job) => this.toEntity(job)));

    await this.repo
      .createQueryBuilder()
      .insert()
      .into(JobEntity)
      .values(entities)
      .orIgnore()
      .execute();
  }

  private toDomain(entity: JobEntity): Job {
    return new Job(
      entity.id,
      entity.title,
      entity.company,
      entity.location,
      entity.salary,
      entity.url,
      entity.source,
      entity.skills,
      entity.exp,
      entity.postedAt,
      entity.createdAt,
    );
  }

  private toEntity(job: Job): JobEntity {
    const entity = new JobEntity();

    if (job.id !== null) {
      entity.id = job.id;
    }

    entity.title = job.title;
    entity.company = job.company;
    entity.location = job.location;
    entity.salary = job.salary;
    entity.url = job.url;
    entity.source = job.source;
    entity.skills = job.skills;
    entity.exp = job.exp;
    entity.postedAt = job.postedAt;

    return entity;
  }
}
