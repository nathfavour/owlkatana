import { NestFactory } from '@nestjs/core';
import { ValidationPipe, Logger } from '@nestjs/common';
import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger';
import { AppModule } from './app.module';
import { InjectiveTransformInterceptor } from './modules/common/interceptors/injective-transform.interceptor';
import { InjectiveExceptionFilter } from './modules/common/filters/injective-exception.filter';

async function bootstrap() {
  const logger = new Logger('Bootstrap');
  const app = await NestFactory.create(AppModule);

  // Global prefix
  app.setGlobalPrefix('api/v1');

  // Global Interceptors
  app.useGlobalInterceptors(new InjectiveTransformInterceptor());

  // Global Filters
  app.useGlobalFilters(new InjectiveExceptionFilter());

  // Global pipes
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      transform: true,
      forbidNonWhitelisted: true,
    }),
  );

  // Swagger Configuration
  const config = new DocumentBuilder()
    .setTitle('OwlKatana API')
    .setDescription('The OwlKatana high-performance API infrastructure')
    .setVersion('1.0')
    .addTag('owlkatana')
    .build();
  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('docs', app, document);

  const port = process.env.PORT || 3000;
  await app.listen(port);
  logger.log(`Application is running on: http://localhost:${port}/api/v1`);
  logger.log(
    `Swagger documentation available at: http://localhost:${port}/docs`,
  );
}
void bootstrap();
