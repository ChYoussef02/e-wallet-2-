import { ValidationPipe } from '@nestjs/common';
import { NestFactory, Reflector } from '@nestjs/core';
import { AppModule } from './app.module';
import { ThrottlerExceptionFilter } from './common/filters/throttler-exception.filter';
import { JwtGuard } from './auth/guard/jwt.guard';
import { NestExpressApplication } from '@nestjs/platform-express';
//import { RolesGuard } from './auth/guard/roles.guard';

async function bootstrap() {
  const app = await NestFactory.create<NestExpressApplication>(AppModule);
  app.useGlobalFilters(new ThrottlerExceptionFilter());
  const reflector = app.get(Reflector);

  // Use guards with DI
  app.useGlobalGuards(
    new JwtGuard(reflector),
  );
   app.set('trust proxy', true);





  app.enableCors({
    origin: 'http://localhost:3000',
    methods: 'GET,HEAD,PUT,PATCH,POST,DELETE,SSE',
    allowedHeaders: 'Content-Type,Authorization',
  });
   app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
    }),
  );
  await app.listen(5000);
}
bootstrap();