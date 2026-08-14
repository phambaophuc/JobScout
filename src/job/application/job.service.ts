import { Inject, Injectable } from '@nestjs/common';

import { Job } from '../domain/job';
import { JOB_REPOSITORY, type JobRepository } from '../domain/job.repository';

@Injectable()
export class JobService {
  constructor(
    @Inject(JOB_REPOSITORY)
    private readonly jobRepository: JobRepository,
  ) {}

  async create(job: Job): Promise<Job> {
    const existingJob = await this.jobRepository.findBySourceAndUrl(
      job.source,
      job.url,
    );

    if (existingJob) {
      return existingJob;
    }

    return this.jobRepository.save(job);
  }

  async findAll(): Promise<Job[]> {
    return this.jobRepository.findAll();
  }

  async createMany(jobs: Job[]): Promise<void> {
    if (jobs.length === 0) return;
    await this.jobRepository.createMany(jobs);
  }
}
