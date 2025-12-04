import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // Habilitar CORS para permitir acesso do frontend
  app.enableCors();

  // Ativar validação global dos DTOs
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,               // remove propriedades desconhecidas
      transform: true,               // converte tipos automaticamente
      forbidNonWhitelisted: true,    // evita dados inesperados
    })
  );

  await app.listen(3000);
  console.log('🚀 Servidor a correr em http://localhost:3000');
}

bootstrap();
