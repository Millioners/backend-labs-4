import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Product } from './entities/product.entity';
import { Category } from '../categories/entities/category.entity';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';
import { paginate, type PaginateQuery, type Paginated } from 'nestjs-paginate';

@Injectable()
export class ProductsService {
  constructor(
    @InjectRepository(Product) private readonly productRepo: Repository<Product>,
    @InjectRepository(Category) private readonly categoryRepo: Repository<Category>,
  ) {}

  findAll(query: PaginateQuery): Promise<Paginated<Product>> {
  return paginate(query, this.productRepo, {
    sortableColumns: ['id', 'name', 'price', 'created_at'],
    searchableColumns: ['name', 'description'],
    defaultSortBy: [['id', 'ASC']],
    relations: { category: true },
  });
}

  async findOne(id: number) {
    const product = await this.productRepo.findOne({ where: { id }, relations: { category: true } });
    if (!product) throw new NotFoundException(`Product ${id} not found`);
    return product;
  }

  async create(dto: CreateProductDto) {
    const category = await this.categoryRepo.findOne({ where: { id: dto.category_id } });
    if (!category) throw new NotFoundException(`Category ${dto.category_id} not found`);
    return this.productRepo.save(this.productRepo.create(dto));
  }

  async update(id: number, dto: UpdateProductDto) {
    if (dto.category_id) {
      const category = await this.categoryRepo.findOne({ where: { id: dto.category_id } });
      if (!category) throw new NotFoundException(`Category ${dto.category_id} not found`);
    }
    const product = await this.findOne(id);
    Object.assign(product, dto);
    return this.productRepo.save(product);
  }

  async remove(id: number) {
    const product = await this.findOne(id);
    await this.productRepo.remove(product);
  }
}