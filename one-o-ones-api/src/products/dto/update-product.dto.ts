import { Type } from 'class-transformer';
import {
  IsInt,
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsString,
  Min,
} from 'class-validator';

export class UpdateProductDto {
  @IsOptional()
  @IsString()
  @IsNotEmpty({ message: 'Nama produk tidak boleh kosong' })
  name?: string;

  @IsOptional()
  @IsString()
  @IsNotEmpty({ message: 'Kategori produk tidak boleh kosong' })
  category?: string;

  @IsOptional()
  @Type(() => Number)
  @IsNumber({}, { message: 'Harga harus berupa angka' })
  @Min(0.01, { message: 'Harga harus lebih dari 0' })
  price?: number;

  @IsOptional()
  @Type(() => Number)
  @IsInt({ message: 'Stok harus berupa bilangan bulat' })
  @Min(0, { message: 'Stok tidak boleh bernilai negatif' })
  stock?: number;

  @IsOptional()
  @IsString()
  editionBadge?: string;

  @IsOptional()
  @IsString()
  @IsNotEmpty({ message: 'Deskripsi produk tidak boleh kosong' })
  description?: string;

  @IsOptional()
  @IsString()
  icon?: string;

  @IsOptional()
  @IsString()
  themeColor?: string;
}

