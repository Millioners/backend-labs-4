import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsOptional, IsUrl, MinLength, MaxLength } from 'class-validator';

export class CreateCategoryDto {
  @ApiProperty({ example: 'Electronics' })
  @IsString() @MinLength(2) @MaxLength(100)
  name: string;

  @ApiProperty({ example: 'Devices and gadgets', required: false })
  @IsOptional() @IsString()
  description?: string;

  @ApiProperty({ example: 'https://example.com/img/electronics.jpg', required: false })
  @IsOptional() @IsUrl()
  image?: string;
}