// import { Module } from '@nestjs/common';
// import { MongooseModule } from '@nestjs/mongoose';
// import { AuthModule } from './auth/auth.module';
// import { EmployeesModule } from './employees/employees.module';

// @Module({
//   imports: [
//     MongooseModule.forRoot('mongodb://localhost:27017/orgvista'),
//     AuthModule,
//     EmployeesModule,
//   ],
// })
// export class AppModule {}


import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { AuthModule } from './auth/auth.module';   // ✅ correct folder
import { EmployeesModule } from './employees/employees.module'; // ✅ if you have it

@Module({
  imports: [
    MongooseModule.forRoot('mongodb://127.0.0.1:27017/orgvista'),
    AuthModule,
    EmployeesModule,
  ],
})
export class AppModule {}

