// import { Injectable, UnauthorizedException } from '@nestjs/common';
// import { InjectModel } from '@nestjs/mongoose';
// import { Model } from 'mongoose';
// import * as bcrypt from 'bcrypt';
// import { Employee, EmployeeDocument } from '../employees/schemas/employee.schema';

// @Injectable()
// export class AuthService {
//   constructor(
//     @InjectModel(Employee.name)
//     private readonly employeeModel: Model<EmployeeDocument>,
//   ) {}

 
//   async signup(name: string, email: string, password: string, role: string) {
//     const existing = await this.employeeModel.findOne({ email });
//     if (existing) {
//       throw new UnauthorizedException('Employee already exists');
//     }

//     const hashedPassword = await bcrypt.hash(password, 10);
//     const employee = new this.employeeModel({
//       name,
//       email,
//       password: hashedPassword,
//       role,
//     });

//     await employee.save();
//     return { message: 'Employee registered successfully', employee };
//   }

  
//   async validateUser(email: string, password: string) {
//     const employee = await this.employeeModel.findOne({ email });
//     if (!employee) return null;

//     const isMatch = await bcrypt.compare(password, employee.password);
//     if (!isMatch) return null;

//     return employee;
//   }
// }



import { JwtService } from '@nestjs/jwt';
import { Injectable } from '@nestjs/common';
import * as bcrypt from 'bcrypt';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Employee, EmployeeDocument } from '../employees/schemas/employee.schema';


@Injectable()
export class AuthService {
  constructor(
    @InjectModel(Employee.name) private employeeModel: Model<Employee>,
    private jwtService: JwtService,
  ) {}

  async validateUser(email: string, password: string) {
    const user = await this.employeeModel.findOne({ email });
    if (!user) return null;

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return null;

    return user;
  }

  async signup(name: string, email: string, password: string, role: string) {
    const hashedPassword = await bcrypt.hash(password, 10);
    const newUser = new this.employeeModel({
      name,
      email,
      password: hashedPassword,
      role,
    });
    return newUser.save();
  }

  // ✅ Add this function — fixes the error
  async getJwtForUser(user: any) {
    const payload = {
      email: user.email,
      name: user.name,
      role: user.role,
    };
    return this.jwtService.sign(payload);
  }
}
