import {
  Column,
  CreateDateColumn,
  Entity,
  PrimaryGeneratedColumn,
  Unique,
} from 'typeorm';

@Entity('jobs')
@Unique(['source', 'url'])
export class JobEntity {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column()
  title!: string;

  @Column()
  company!: string;

  @Column({ nullable: true })
  location!: string | null;

  @Column({ nullable: true })
  salary!: string | null;

  @Column()
  url!: string;

  @Column()
  source!: string;

  @Column('text', { array: true, default: '{}' })
  skills!: string[];

  @Column({ type: 'varchar', length: 100, nullable: true })
  exp!: string | null;

  @Column({ name: 'posted_at', type: 'varchar', length: 100, nullable: true })
  postedAt!: string | null;

  @CreateDateColumn({
    name: 'created_at',
  })
  createdAt!: Date;
}
