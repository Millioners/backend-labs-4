import { Controller, Get, Post, Body, Put, Param, Delete, ParseIntPipe, HttpCode, HttpStatus } from '@nestjs/common';
import { CategoriesService } from './categories.service';
import { CreateCategoryDto } from './dto/create-category.dto';
import { UpdateCategoryDto } from './dto/update-category.dto';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { Paginate, type PaginateQuery } from 'nestjs-paginate';

@ApiTags('Categories')
@Controller('categories')
export class CategoriesController {
  constructor(private readonly service: CategoriesService) {}

  @ApiOperation({ summary: 'Get all categories' })
  @Get()
  findAll(@Paginate() query: PaginateQuery) {
    return this.service.findAll(query);
  }

  @ApiOperation({ summary: 'Get all products for a specific category' })
  @Get(':categoryId/products')
  findProducts(@Param('categoryId', ParseIntPipe) categoryId: number, @Paginate() query: PaginateQuery) {
    return this.service.findProductsByCategory(categoryId, query);
  }

  @ApiOperation({ summary: 'Get a specific category' })
  @Get(':categoryId')
  findOne(@Param('categoryId', ParseIntPipe) id: number) {
    return this.service.findOne(id);
  }

  @ApiOperation({ summary: 'Create a new category' })
  @Post()
  create(@Body() dto: CreateCategoryDto) {
    return this.service.create(dto);
  }

  @ApiOperation({ summary: 'Update a specific category' })
  @Put(':categoryId')
  update(@Param('categoryId', ParseIntPipe) id: number, @Body() dto: UpdateCategoryDto) {
    return this.service.update(id, dto);
  }

  @ApiOperation({ summary: 'Delete a specific category' })
  @ApiResponse({ status: 204, description: 'Category deleted successfully' })
  @Delete(':categoryId')
  @HttpCode(HttpStatus.NO_CONTENT)
  async remove(@Param('categoryId', ParseIntPipe) id: number) {
    await this.service.remove(id);
  }
}