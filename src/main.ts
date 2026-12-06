import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';

import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  app.setGlobalPrefix('api')

  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true, // * remueve lo inecesario
      forbidNonWhitelisted: true, // * manda error si no esta lo que necesita del dto
    })
  )

  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();
