import 'dotenv/config';
import { ValidationPipe } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // Izinkan koneksi dari frontend React (Vite dev server)
  app.enableCors({
    origin: true,
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
    credentials: true,
  });

  // Validasi dan transformasi payload DTO otomatis
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      transform: true,
      transformOptions: {
        enableImplicitConversion: true,
      },
    }),
  );

  const port = process.env.PORT ?? 3000;
  await app.listen(port);
  console.log(`🚀 ONE 'O ONES REST API berjalan di http://localhost:${port}`);
  console.log(`📦 Endpoint Produk : http://localhost:${port}/products`);
  console.log(`📊 Endpoint Stats  : http://localhost:${port}/products/stats`);
}

bootstrap();

