import { Controller, Get } from '@nestjs/common';

@Controller()
export class AppController {
  @Get()
  getInfo() {
    return {
      app: "ONE 'O ONES Official Store - REST API",
      course: 'Bab 10 - Implementasi REST API + PostgreSQL + ORM (Prisma)',
      database: 'PostgreSQL + Prisma ORM',
      endpoints: {
        listAndFilter: 'GET /products?category=&search=&minPrice=&maxPrice=&lowStock=true',
        statistics: 'GET /products/stats',
        detail: 'GET /products/:id',
        create: 'POST /products',
        update: 'PATCH /products/:id (atau PUT /products/:id)',
        delete: 'DELETE /products/:id',
      },
    };
  }
}

