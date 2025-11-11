// import { Injectable, ConflictException, InternalServerErrorException } from '@nestjs/common';
// import { InjectModel } from '@nestjs/mongoose';
// import { Model } from 'mongoose';
// import { Employee, EmployeeDocument } from './schemas/employee.schema';
// import * as bcrypt from 'bcrypt';
// import { JwtService } from '@nestjs/jwt';


// @Injectable()
// export class EmployeesService {
//   constructor(@InjectModel(Employee.name) private employeeModel: Model<EmployeeDocument>) {}

   

  
//   async findAll(): Promise<Employee[]> {
//     return this.employeeModel.find().exec();
//   }

  
//   async create(createEmployeeDto: any): Promise<any> {
//     const { name, email, role, managerId } = createEmployeeDto;

   
//     const existing = await this.employeeModel.findOne({ email }).exec();
//     if (existing) {
//       throw new ConflictException('Email already exists');
//     }

//     try {
      
//       const defaultPassword = '123';
//       const hashedPassword = await bcrypt.hash(defaultPassword, 10);

//       const newEmployee = new this.employeeModel({
//         name,
//         email,
//         password: hashedPassword,
//         role,
//         managerId: managerId ?? null, 
//       });

//       const saved: any = await newEmployee.save(); 

    
//       let parentName: string | null = null;
//       if (saved.managerId) {
//         const parent = await this.employeeModel
//           .findById(saved.managerId)
//           .select('name')
//           .lean()
//           .exec();
//         parentName = parent ? parent.name : null;
//       }

      
//       const createdAt = saved?.createdAt ?? null;
//       const updatedAt = saved?.updatedAt ?? null;

     
//       const result = {
//         _id: saved._id,
//         name: saved.name,
//         email: saved.email,
//         role: saved.role,
//         managerId: saved.managerId,
//         parentName,
//         createdAt,
//         updatedAt,
//       };

//       return result;
//     } catch (err) {
//       console.error('❌ Create employee error:', err);
//       throw new InternalServerErrorException('Failed to create employee');
//     }
//   }

//   async updateManager(id: string, managerId: string): Promise<Employee | null> {
//     return this.employeeModel
//       .findByIdAndUpdate(id, { managerId }, { new: true })
//       .exec();
//   }


// async delete(id: string): Promise<Employee | null> {
//   console.log('🗑️ Deleting employee with ID:', id);
//   const deleted = await this.employeeModel.findByIdAndDelete(id).exec();
//   if (!deleted) {
//     console.warn('⚠️ No employee found to delete with ID:', id);
//   }
//   return deleted;
// }



// }


import { Injectable, ConflictException, InternalServerErrorException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Employee, EmployeeDocument } from './schemas/employee.schema';
import * as bcrypt from 'bcrypt';
import { JwtService } from '@nestjs/jwt';

@Injectable()
export class EmployeesService {
  constructor(
    @InjectModel(Employee.name) private employeeModel: Model<EmployeeDocument>,
    private readonly jwtService: JwtService, // ✅ NEWLY added
  ) {}

  async findAll(): Promise<Employee[]> {
    return this.employeeModel.find().exec();
  }

  // async create(createEmployeeDto: any): Promise<any> {
  //   const { name, email, role, managerId } = createEmployeeDto;

  //   const existing = await this.employeeModel.findOne({ email }).exec();
  //   if (existing) {
  //     throw new ConflictException('Email already exists');
  //   }

  //   try {
  //     const defaultPassword = '123';
  //     const hashedPassword = await bcrypt.hash(defaultPassword, 10);

  //     const newEmployee = new this.employeeModel({
  //       name,
  //       email,
  //       password: hashedPassword,
  //       role,
  //       managerId: managerId ?? null,
  //     });

  //     const saved: any = await newEmployee.save();

  //     // 🔹 NEW — Generate JWT token for the newly created employee
  //     const payload = {
  //       _id: saved._id.toString(),
  //       email: saved.email,
  //       name: saved.name,
  //       role: saved.role,
  //     };
  //     const token = this.jwtService.sign(payload);

  //     // Get parent name if any
  //     let parentName: string | null = null;
  //     if (saved.managerId) {
  //       const parent = await this.employeeModel
  //         .findById(saved.managerId)
  //         .select('name')
  //         .lean()
  //         .exec();
  //       parentName = parent ? parent.name : null;
  //     }

  //     const createdAt = saved?.createdAt ?? null;
  //     const updatedAt = saved?.updatedAt ?? null;

  //     // 🔹 Return token also, without touching the old structure
  //     return {
  //       _id: saved._id,
  //       name: saved.name,
  //       email: saved.email,
  //       role: saved.role,
  //       managerId: saved.managerId,
  //       parentName,
  //       createdAt,
  //       updatedAt,
  //       token, // ✅ New addition
  //     };
  //   } catch (err) {
  //     console.error('❌ Create employee error:', err);
  //     throw new InternalServerErrorException('Failed to create employee');
  //   }
  // }


    async create(createEmployeeDto: any): Promise<any> {
  const { name, email, role, managerId } = createEmployeeDto;

  // ✅ ADD EMAIL VALIDATION (only this line added)
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    throw new ConflictException('Invalid email format');
  }

  const existing = await this.employeeModel.findOne({ email }).exec();
  if (existing) {
    throw new ConflictException('Email already exists');
  }

  try {
    const defaultPassword = '123';
    const hashedPassword = await bcrypt.hash(defaultPassword, 10);

    const newEmployee = new this.employeeModel({
      name,
      email,
      password: hashedPassword,
      role,
      managerId: managerId ?? null,
    });

    const saved: any = await newEmployee.save();

    // 🔹 NEW — Generate JWT token for the newly created employee
    const payload = {
      _id: saved._id.toString(),
      email: saved.email,
      name: saved.name,
      role: saved.role,
    };
    const token = this.jwtService.sign(payload);

    // Get parent name if any
    let parentName: string | null = null;
    if (saved.managerId) {
      const parent = await this.employeeModel
        .findById(saved.managerId)
        .select('name')
        .lean()
        .exec();
      parentName = parent ? parent.name : null;
    }

    const createdAt = saved?.createdAt ?? null;
    const updatedAt = saved?.updatedAt ?? null;

    // 🔹 Return token also, without touching the old structure
    return {
      _id: saved._id,
      name: saved.name,
      email: saved.email,
      role: saved.role,
      managerId: saved.managerId,
      parentName,
      createdAt,
      updatedAt,
      token, // ✅ New addition
    };
  } catch (err) {
    console.error('❌ Create employee error:', err);
    throw new InternalServerErrorException('Failed to create employee');
  }
}


  async updateManager(id: string, managerId: string): Promise<Employee | null> {
    return this.employeeModel
      .findByIdAndUpdate(id, { managerId }, { new: true })
      .exec();
  }

  async delete(id: string): Promise<Employee | null> {
    console.log('🗑️ Deleting employee with ID:', id);
    const deleted = await this.employeeModel.findByIdAndDelete(id).exec();
    if (!deleted) {
      console.warn('⚠️ No employee found to delete with ID:', id);
    }
    return deleted;
  }
}
