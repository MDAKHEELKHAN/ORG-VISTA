// import { Controller, Get, Post, Delete, Body, Param ,Patch} from '@nestjs/common';

// import { EmployeesService } from './employees.service';

// @Controller('employees')
// export class EmployeesController {
//   constructor(private readonly employeesService: EmployeesService) {}

 
//   @Get()
//   findAll() {
//     return this.employeesService.findAll();
//   }

 
//   @Post()
//   create(@Body() createEmployeeDto: any) {
//     return this.employeesService.create(createEmployeeDto);
//   }

  
//   @Patch(':id/manager/:managerId')
//   updateManager(@Param('id') id: string, @Param('managerId') managerId: string) {
//     return this.employeesService.updateManager(id, managerId);
//   }

//   @Delete(':id')
// async deleteEmployee(@Param('id') id: string) {
//   return this.employeesService.delete(id);
// }





// }


import { Controller, Get, Post, Body, Param, Delete, Put, Patch } from '@nestjs/common';
import { EmployeesService } from './employees.service';
import { Employee } from './schemas/employee.schema';

@Controller('employees') // ✅ confirm this path
export class EmployeesController {
  constructor(private readonly employeesService: EmployeesService) {}

  @Get()
  findAll(): Promise<Employee[]> {
    return this.employeesService.findAll();
  }

  @Post()
  create(@Body() createEmployeeDto: any) {
    return this.employeesService.create(createEmployeeDto);
  }

  // @Put(':id/manager')
  // updateManager(@Param('id') id: string, @Body('managerId') managerId: string) {
  //   return this.employeesService.updateManager(id, managerId);
  // }

  @Patch(':id/manager/:managerId')
updateManager(@Param('id') id: string, @Param('managerId') managerId: string) {
  return this.employeesService.updateManager(id, managerId);
}

  @Delete(':id')
  delete(@Param('id') id: string) {
    return this.employeesService.delete(id);
  }
}
