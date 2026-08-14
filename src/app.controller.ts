import { JobService } from './job/application/job.service';
import { Controller, Get, Post, Query } from '@nestjs/common';
import { AppService } from './app.service';
import { ITViecScraper } from './scraper/itviec/itviec.scraper';
import { Job } from './job/domain/job';
import { ScrapedJob } from './scraper/itviec/itviec.types';

@Controller()
export class AppController {
  constructor(
    private readonly appService: AppService,
    private readonly jobService: JobService,
    private readonly itviecScraper: ITViecScraper,
  ) {}

  @Get()
  getHello(): string {
    return this.appService.getHello();
  }

  @Post('insert')
  async insert(@Query('k') keyword: string) {
    const data = await this.itviecScraper.search(keyword);
    await this.jobService.createMany(this.toJobs(data));
    return data;
  }

  toJob(data: ScrapedJob): Job {
    return new Job(
      null,
      data.title,
      data.company,
      data.location,
      data.salary,
      data.url,
      data.source,
      data.skills,
      data.exp,
      data.postedAt,
    );
  }

  toJobs(data: ScrapedJob[]): Job[] {
    return data.map((item) => this.toJob(item));
  }
}
