import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { JobEntity } from './infrastructure/entities/job.entity';
import { JobService } from './application/job.service';
import { JOB_REPOSITORY } from './domain/job.repository';
import { JobRepositoryImpl } from './infrastructure/repositories/job.repository';
import { JobController } from './job.controller';

@Module({
  imports: [TypeOrmModule.forFeature([JobEntity])],

  providers: [
    JobService,

    {
      provide: JOB_REPOSITORY,
      useClass: JobRepositoryImpl,
    },
  ],

  exports: [JobService],
  controllers: [JobController],
})
export class JobModule {}
