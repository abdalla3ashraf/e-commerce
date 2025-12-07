import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { HttpExceptionFilter, LoggingInterceptor, TransformInterceptor, ErrorsInterceptor } from '@common/index';
import { ValidationPipe } from '@nestjs/common';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.useGlobalInterceptors( new LoggingInterceptor(), new TransformInterceptor())
  // app.useGlobalFilters(new HttpExceptionFilter())
  app.useGlobalPipes(  
    new ValidationPipe({
      transform: true,
      whitelist: true,
    })
  );

  await app.listen(process.env.PORT ?? 3000);
  console.log({ Date: new Date(),})
}
console.log("DB_URL ===>",process.env.DB_URL)
bootstrap();

