// import { Module } from '@nestjs/common';
// import { MongooseModule } from '@nestjs/mongoose';
// import { AuthController } from './auth.controller';
// import { AuthService } from './auth.service';
// import { Employee, EmployeeSchema } from '../employees/schemas/employee.schema'; // ✅ import Employee schema
// import { JwtStrategy } from './jwt.strategy';

// @Module({
//   imports: [
//     // ✅ Register Employee model here
//     MongooseModule.forFeature([{ name: Employee.name, schema: EmployeeSchema }]),
//   ],
//   controllers: [AuthController],
//   providers: [AuthService],
//   exports: [AuthService],
// })
// export class AuthModule {}

// src/auth/auth.module.ts
import { Module } from '@nestjs/common';
import { JwtModule } from '@nestjs/jwt';
import { MongooseModule } from '@nestjs/mongoose';
import { PassportModule } from '@nestjs/passport';       // <-- add
import { AuthService } from './auth.service';
import { AuthController } from './auth.controller';
import { Employee, EmployeeSchema } from '../employees/schemas/employee.schema';
import { JwtStrategy } from './jwt.strategy';            // <-- add

@Module({
  imports: [
    MongooseModule.forFeature([{ name: Employee.name, schema: EmployeeSchema }]),
    PassportModule.register({ defaultStrategy: 'jwt' }), // <-- add
    JwtModule.register({
      secret: process.env.JWT_SECRET || 'your_secret_key', // use env var in production
      signOptions: { expiresIn: '4h' },
    }),
  ],
  controllers: [AuthController],
  providers: [AuthService, JwtStrategy], // <-- ensure JwtStrategy is provided
  exports: [AuthService],
})
export class AuthModule {}



