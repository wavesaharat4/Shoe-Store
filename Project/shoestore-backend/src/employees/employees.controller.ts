import { Controller, Get, Post, Put, Delete, Param, Body } from '@nestjs/common';
import { EmployeesService } from './employees.service';
import { Employee } from './employees.entity';

@Controller('employees') // base URL: /employees
export class EmployeesController {
  constructor(private readonly employeesService: EmployeesService) {}

  @Get()
  findAll(): Promise<Employee[]> {
    return this.employeesService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string): Promise<Employee> {
    return this.employeesService.findOne(parseInt(id, 10));
  }

  @Post()
  create(@Body() employee: Employee): Promise<Employee> {
    return this.employeesService.create(employee);
  }

  @Put(':id')
  update(@Param('id') id: string, @Body() employee: Partial<Employee>): Promise<Employee> {
    return this.employeesService.update(parseInt(id, 10), employee);
  }

  @Delete(':id')
  remove(@Param('id') id: string): Promise<void> {
    return this.employeesService.remove(parseInt(id, 10));
  }
}
