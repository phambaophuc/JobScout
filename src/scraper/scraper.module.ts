import { Module } from '@nestjs/common';
import { ITViecScraper } from './itviec/itviec.scraper';

@Module({
  providers: [ITViecScraper],
  exports: [ITViecScraper],
  controllers: [],
})
export class ScraperModule {}
