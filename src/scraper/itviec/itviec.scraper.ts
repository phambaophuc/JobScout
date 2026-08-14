import { Injectable } from '@nestjs/common';
import { ScrapedJob } from './itviec.types';
import axios from 'axios';
import { load } from 'cheerio';

@Injectable()
export class ITViecScraper {
  private readonly baseUrl = 'https://itviec.com';

  async search(keyword: string): Promise<ScrapedJob[]> {
    const url = this.buildSearchUrl(keyword);

    const response = await axios.get(url, {
      headers: {
        'User-Agent':
          'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/151 Safari/537.36',
      },
    });

    return this.parseJobs(response.data as string);
  }

  private buildSearchUrl(keyword: string): string {
    const encodedKeyword = encodeURIComponent(keyword);
    return `${this.baseUrl}/it-jobs/${encodedKeyword}`;
  }

  private parseJobs(html: string): ScrapedJob[] {
    const $ = load(html);

    const jobList = $('[data-search--pagination-target="jobList"]');

    const jobCards = jobList.find('[data-search--pagination-target="jobCard"]');

    const jobs: ScrapedJob[] = [];

    jobCards.each((_, element) => {
      const card = $(element);

      const title = this.cleanText(
        card.find('[data-search--job-selection-target="jobTitle"]').text(),
      );

      const company = this.cleanText(
        card.find('span.text-hover-underline a').first().text(),
      );

      const location = this.cleanText(
        card.find('.text-truncate.text-nowrap[title]').first().attr('title'),
      );

      const rawUrl = card
        .find('[data-search--job-selection-target="jobTitle"] a')
        .first()
        .attr('href');
      const url = this.normalizeUrl(rawUrl);

      const skills = card
        .find('[data-responsive-tag-list-target="tag"]')
        .map((_, element) => {
          return this.cleanText($(element).text());
        })
        .get()
        .filter((skill): skill is string => skill !== null);

      if (!title || !company || !url) {
        return;
      }

      jobs.push({
        title,
        company,
        location,
        salary: null,
        url,
        source: 'itviec',
        skills,
        exp: null,
        postedAt: null,
      });
    });

    return jobs;
  }

  private cleanText(value: string | undefined): string | null {
    if (!value) {
      return null;
    }

    const text = value.replace(/\s+/g, ' ').trim();

    return text || null;
  }

  private normalizeUrl(url: string | undefined): string | null {
    if (!url) {
      return null;
    }

    try {
      return new URL(url, 'https://itviec.com').toString();
    } catch {
      return null;
    }
  }
}
