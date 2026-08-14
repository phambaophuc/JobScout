import { Controller, Get } from '@nestjs/common';
import { JobService } from './application/job.service';

@Controller('jobs')
export class JobController {
  constructor(private readonly jobService: JobService) {}

  @Get()
  async findAll() {
    return this.jobService.findAll();
  }
}
