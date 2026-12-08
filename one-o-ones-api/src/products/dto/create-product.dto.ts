import { Type } from 'class-transformer';
import {
  IsInt,
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsString,
  Min,
} from 'class-validator';

export class CreateProductDto {
  @IsString()
  @IsNotEmpty({ message: 'Nama produk tidak boleh kosong' })
  name: string;

  @IsString()
  @IsNotEmpty({ message: 'Kategori produk wajib diisi' })
  category: string;

  @Type(() => Number)
  @IsNumber({}, { message: 'Harga harus berupa angka' })
  @Min(0.01, { message: 'Harga harus lebih dari 0' })
  price: number;

  @Type(() => Number)
  @IsInt({ message: 'Stok harus berupa bilangan bulat' })
  @Min(0, { message: 'Stok tidak boleh bernilai negatif' })
  stock: number;

  @IsOptional()
  @IsString()
  editionBadge?: string;

  @IsString()
  @IsNotEmpty({ message: 'Deskripsi produk wajib diisi' })
  description: string;

  @IsOptional()
  @IsString()
  icon?: string;

  @IsOptional()
  @IsString()
  themeColor?: string;
}

