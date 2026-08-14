export interface ScrapedJob {
  title: string;
  company: string;
  location: string | null;
  salary: string | null;
  url: string;
  source: string;
  skills: string[];
  exp: string | null;
  postedAt: string | null;
}
