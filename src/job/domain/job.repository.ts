import { Job } from './job';

export const JOB_REPOSITORY = Symbol('JOB_REPOSITORY');

export interface JobRepository {
  save(job: Job): Promise<Job>;

  findBySourceAndUrl(source: string, url: string): Promise<Job | null>;

  findAll(): Promise<Job[]>;

  createMany(jobs: Job[]): Promise<void>;
}
