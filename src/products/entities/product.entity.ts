import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn, CreateDateColumn, UpdateDateColumn } from 'typeorm';
import { Category } from '../../categories/entities/category.entity';
import { ApiProperty } from '@nestjs/swagger';

@Entity('products')
export class Product {
  @ApiProperty({ example: 1 })
  @PrimaryGeneratedColumn()
  id: number;

  @ApiProperty({ example: 'iPhone 15' })
  @Column()
  name: string;

  @ApiProperty({ example: 'Latest 【entity-Apple¦canonical_name=Apple】 smartphone' })
  @Column({ nullable: true })
  description: string;

  @ApiProperty({ example: 999.99 })
  @Column('decimal', { precision: 10, scale: 2 })
  price: number;

  @ApiProperty({ example: 'https://example.com/img/iphone.jpg' })
  @Column({ nullable: true })
  image: string;

  @ApiProperty({ example: 1 })
  @Column()
  category_id: number;

  @ApiProperty()
  @CreateDateColumn()
  created_at: Date;

  @ApiProperty()
  @UpdateDateColumn()
  updated_at: Date;

  @ManyToOne(() => Category, (category) => category.products, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'category_id' })
  category: Category;
}