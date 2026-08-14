import { Injectable } from '@nestjs/common';
import { JobService } from './job.service';
import { ITViecScraper } from '../../scraper/itviec/itviec.scraper';
import { Job } from '../domain/job';

@Injectable()
export class CollectJobsService {
  constructor(
    private readonly jobService: JobService,
    private readonly itviecScraper: ITViecScraper,
  ) {}

  async execute(keyword: string): Promise<number> {
    const scrapedJobs = await this.itviecScraper.search(keyword);

    let created = 0;

    for (const scrapedJob of scrapedJobs) {
      const job = new Job(
        null,
        scrapedJob.title,
        scrapedJob.company,
        scrapedJob.location,
        scrapedJob.salary,
        scrapedJob.url,
        scrapedJob.source,
        scrapedJob.skills,
        scrapedJob.exp,
        scrapedJob.postedAt,
      );

      const savedJob = await this.jobService.create(job);

      if (savedJob.id === null) {
        continue;
      }

      created++;
    }

    return created;
  }
}
