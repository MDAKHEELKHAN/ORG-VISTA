// import { NestFactory } from '@nestjs/core';
// import { AppModule } from './app.module';

// async function bootstrap() {
//   const app = await NestFactory.create(AppModule);


//   app.enableCors({
//     origin: 'http://localhost:4200',
//     methods: 'GET,HEAD,PUT,PATCH,POST,DELETE,OPTIONS',
//     credentials: true,
//   });

//   await app.listen(3000);
//   console.log('🚀 Backend running on http://localhost:3000');
// }
// bootstrap();



// import { NestFactory } from '@nestjs/core';
// import { AppModule } from './app.module';
// import cookieParser from 'cookie-parser'; // ✅ correct import

// async function bootstrap() {
//   const app = await NestFactory.create(AppModule);

//   app.use(cookieParser()); // ✅ no error now

//   app.enableCors({
//     origin: 'http://localhost:4200',
//     methods: 'GET,HEAD,PUT,PATCH,POST,DELETE,OPTIONS',
//     credentials: true,
//   });

//   await app.listen(3000);
//   console.log('🚀 Backend running on http://localhost:3000');
// }

// bootstrap();

// src/main.ts


import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import cookieParser from 'cookie-parser';




async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // ✅ Enable cookie parsing so backend can read cookies
  app.use(cookieParser());

  // ✅ Allow frontend (Angular) to send cookies
  app.enableCors({
    origin: 'http://localhost:4200',
    credentials: true,
  });

  await app.listen(3000);
}
bootstrap();


