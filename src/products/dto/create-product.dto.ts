import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsOptional, IsUrl, IsNumber, IsInt, Min, MinLength } from 'class-validator';
import { Type } from 'class-transformer';

export class CreateProductDto {
  @ApiProperty({ example: 'iPhone 15' })
  @IsString() @MinLength(2)
  name: string;

  @ApiProperty({ required: false })
  @IsOptional() @IsString()
  description?: string;

  @ApiProperty({ example: 999.99 })
  @IsNumber() @Min(0) @Type(() => Number)
  price: number;

  @ApiProperty({ required: false })
  @IsOptional() @IsUrl()
  image?: string;

  @ApiProperty({ example: 1 })
  @IsInt() @Type(() => Number)
  category_id: number;
}