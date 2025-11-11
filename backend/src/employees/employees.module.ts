import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { EmployeesController } from './employees.controller';
import { EmployeesService } from './employees.service';
import { Employee, EmployeeSchema } from './schemas/employee.schema';
import { JwtModule } from '@nestjs/jwt';

@Module({
  imports: [
    MongooseModule.forFeature([{ name: Employee.name, schema: EmployeeSchema }]),
    JwtModule.register({
      secret: 'supersecretkey', // ⚠️ move to env later
      signOptions: { expiresIn: '4h' },
    }),
  ],
  controllers: [EmployeesController], // ✅ FIXED
  providers: [EmployeesService],      // ✅ FIXED
  exports: [EmployeesService],        // optional but good if used elsewhere
})
export class EmployeesModule {}        // ✅ FIXED name



