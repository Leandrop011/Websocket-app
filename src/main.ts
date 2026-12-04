import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';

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
