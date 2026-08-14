export class Job {
  constructor(
    public readonly id: number | null,
    public readonly title: string,
    public readonly company: string,
    public readonly location: string | null,
    public readonly salary: string | null,
    public readonly url: string,
    public readonly source: string,
    public readonly skills: string[] = [],
    public readonly exp: string | null = null,
    public readonly postedAt: string | null = null,
    public readonly createdAt: Date | null = null,
  ) {}
}
