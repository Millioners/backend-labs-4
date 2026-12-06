import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Category } from './entities/category.entity';
import { Product } from '../products/entities/product.entity';
import { CreateCategoryDto } from './dto/create-category.dto';
import { UpdateCategoryDto } from './dto/update-category.dto';
import { PaginateQuery, paginate, Paginated } from 'nestjs-paginate';

@Injectable()
export class CategoriesService {
  constructor(
    @InjectRepository(Category) private readonly categoryRepo: Repository<Category>,
    @InjectRepository(Product) private readonly productRepo: Repository<Product>,
  ) {}

  findAll(query: PaginateQuery): Promise<Paginated<Category>> {
    return paginate(query, this.categoryRepo, {
      sortableColumns: ['id', 'name', 'created_at'],
      searchableColumns: ['name', 'description'],
      defaultSortBy: [['id', 'ASC']],
      relations: { products: true },
      maxLimit: 100,
    });
  }

  findProductsByCategory(categoryId: number, query: PaginateQuery): Promise<Paginated<Product>> {
    return paginate(query, this.productRepo, {
      sortableColumns: ['id', 'name', 'price'],
      searchableColumns: ['name', 'description'],
      defaultSortBy: [['id', 'ASC']],
      relations: { category: true },
      where: { category_id: categoryId },
    });
  }

  async findOne(id: number): Promise<Category> {
    const category = await this.categoryRepo.findOne({ where: { id }, relations: { products: true } });
    if (!category) throw new NotFoundException(`Category ${id} not found`);
    return category;
  }

  create(dto: CreateCategoryDto) {
    return this.categoryRepo.save(this.categoryRepo.create(dto));
  }

  async update(id: number, dto: UpdateCategoryDto) {
    const category = await this.findOne(id);
    Object.assign(category, dto);
    return this.categoryRepo.save(category);
  }

  async remove(id: number) {
    const category = await this.findOne(id);
    await this.categoryRepo.remove(category);
  }
}