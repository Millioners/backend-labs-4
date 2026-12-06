import { Controller, Get, Post, Body, Put, Param, Delete, ParseIntPipe, HttpCode, HttpStatus } from '@nestjs/common';
import { ProductsService } from './products.service';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { Paginate, type PaginateQuery } from 'nestjs-paginate';

@ApiTags('Products')
@Controller('products')
export class ProductsController {
  constructor(private readonly service: ProductsService) {}

  @ApiOperation({ summary: 'Get all products' })
  @Get()
  findAll(@Paginate() query: PaginateQuery) {
    return this.service.findAll(query);
  }

  @ApiOperation({ summary: 'Get a specific product' })
  @Get(':productId')
  findOne(@Param('productId', ParseIntPipe) id: number) {
    return this.service.findOne(id);
  }

  @ApiOperation({ summary: 'Create a new product' })
  @Post()
  create(@Body() dto: CreateProductDto) {
    return this.service.create(dto);
  }

  @ApiOperation({ summary: 'Update a specific product' })
  @Put(':productId')
  update(@Param('productId', ParseIntPipe) id: number, @Body() dto: UpdateProductDto) {
    return this.service.update(id, dto);
  }

  @ApiOperation({ summary: 'Delete a specific product' })
  @ApiResponse({ status: 204, description: 'Product deleted successfully' })
  @Delete(':productId')
  @HttpCode(HttpStatus.NO_CONTENT)
  async remove(@Param('productId', ParseIntPipe) id: number) {
    await this.service.remove(id);
  }
}