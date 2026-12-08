import { Injectable, NotFoundException } from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import { CreateProductDto } from './dto/create-product.dto';
import { QueryProductDto } from './dto/query-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';

@Injectable()
export class ProductsService {
  constructor(private readonly prisma: PrismaService) {}

  private resolveThemeColor(category: string, themeColor?: string): string {
    if (themeColor && themeColor.trim()) {
      return themeColor.trim();
    }

    switch (category) {
      case 'Vinyl':
        return 'amber';
      case 'Cassette':
        return 'purple';
      case 'Apparel':
        return 'teal';
      case 'Collectible':
        return 'pink';
      default:
        return 'cyan';
    }
  }

  // CREATE: Simpan produk baru secara permanen ke PostgreSQL
  async create(createProductDto: CreateProductDto) {
    return this.prisma.product.create({
      data: {
        name: createProductDto.name.trim(),
        category: createProductDto.category.trim(),
        price: Number(createProductDto.price),
        stock: Number(createProductDto.stock),
        editionBadge:
          createProductDto.editionBadge?.trim() || 'Official Release',
        description: createProductDto.description.trim(),
        icon: createProductDto.icon?.trim() || 'disc',
        themeColor: this.resolveThemeColor(
          createProductDto.category,
          createProductDto.themeColor,
        ),
      },
    });
  }

  // READ ALL + FILTER (WHERE): Ambil daftar produk dengan query lanjutan
  async findAll(query?: QueryProductDto) {
    const where: Prisma.ProductWhereInput = {};

    if (query?.category && query.category !== 'Semua') {
      where.category = {
        equals: query.category.trim(),
        mode: 'insensitive',
      };
    }

    if (query?.search && query.search.trim()) {
      const keyword = query.search.trim();
      where.OR = [
        { name: { contains: keyword, mode: 'insensitive' } },
        { description: { contains: keyword, mode: 'insensitive' } },
        { editionBadge: { contains: keyword, mode: 'insensitive' } },
      ];
    }

    if (query?.minPrice !== undefined || query?.maxPrice !== undefined) {
      where.price = {};
      if (query.minPrice !== undefined) {
        where.price.gte = Number(query.minPrice);
      }
      if (query.maxPrice !== undefined) {
        where.price.lte = Number(query.maxPrice);
      }
    }

    if (query?.lowStock === 'true') {
      where.stock = { lt: 8 };
    }

    return this.prisma.product.findMany({
      where,
      orderBy: { id: 'desc' },
    });
  }

  // READ ONE: Ambil 1 produk berdasarkan ID
  async findOne(id: number) {
    const product = await this.prisma.product.findUnique({
      where: { id },
    });

    if (!product) {
      throw new NotFoundException(`Produk dengan ID #${id} tidak ditemukan`);
    }

    return product;
  }

  // UPDATE: Perbarui data produk di PostgreSQL
  async update(id: number, updateProductDto: UpdateProductDto) {
    const existing = await this.findOne(id);

    const nextCategory = updateProductDto.category?.trim() ?? existing.category;

    return this.prisma.product.update({
      where: { id },
      data: {
        ...(updateProductDto.name !== undefined && {
          name: updateProductDto.name.trim(),
        }),
        ...(updateProductDto.category !== undefined && {
          category: nextCategory,
        }),
        ...(updateProductDto.price !== undefined && {
          price: Number(updateProductDto.price),
        }),
        ...(updateProductDto.stock !== undefined && {
          stock: Number(updateProductDto.stock),
        }),
        ...(updateProductDto.editionBadge !== undefined && {
          editionBadge:
            updateProductDto.editionBadge.trim() || 'Official Release',
        }),
        ...(updateProductDto.description !== undefined && {
          description: updateProductDto.description.trim(),
        }),
        ...(updateProductDto.icon !== undefined && {
          icon: updateProductDto.icon.trim() || 'disc',
        }),
        ...(updateProductDto.themeColor !== undefined
          ? { themeColor: updateProductDto.themeColor.trim() }
          : updateProductDto.category !== undefined
            ? { themeColor: this.resolveThemeColor(nextCategory) }
            : {}),
      },
    });
  }

  // DELETE: Hapus produk dari PostgreSQL
  async remove(id: number) {
    await this.findOne(id);

    const deleted = await this.prisma.product.delete({
      where: { id },
    });

    return {
      message: `Produk "${deleted.name}" (ID #${id}) berhasil dihapus`,
      data: deleted,
    };
  }

  // QUERY LANJUTAN (OPSIONAL / NILAI TAMBAH): Statistik katalog menggunakan count, aggregate, dan groupBy
  async getStats() {
    const [
      totalProducts,
      lowStockCount,
      outOfStockCount,
      aggregates,
      groupedByCategory,
    ] = await Promise.all([
      this.prisma.product.count(),
      this.prisma.product.count({ where: { stock: { lt: 8 } } }),
      this.prisma.product.count({ where: { stock: 0 } }),
      this.prisma.product.aggregate({
        _sum: { stock: true },
        _avg: { price: true },
        _min: { price: true },
        _max: { price: true },
      }),
      this.prisma.product.groupBy({
        by: ['category'],
        _count: { id: true },
        _sum: { stock: true },
        _avg: { price: true },
        orderBy: { category: 'asc' },
      }),
    ]);

    return {
      totalProducts,
      totalStock: aggregates._sum.stock ?? 0,
      averagePrice: Number((aggregates._avg.price ?? 0).toFixed(2)),
      minPrice: Number((aggregates._min.price ?? 0).toFixed(2)),
      maxPrice: Number((aggregates._max.price ?? 0).toFixed(2)),
      categoriesCount: groupedByCategory.length,
      lowStockCount,
      outOfStockCount,
      byCategory: groupedByCategory.map((group) => ({
        category: group.category,
        totalProducts: group._count.id,
        totalStock: group._sum.stock ?? 0,
        averagePrice: Number((group._avg.price ?? 0).toFixed(2)),
      })),
    };
  }
}

