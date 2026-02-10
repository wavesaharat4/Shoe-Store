import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Employee } from './employees.entity';

@Injectable()
export class EmployeesService {
  constructor(
    @InjectRepository(Employee)
    private readonly employeesRepo: Repository<Employee>,
  ) {}

  // ดึงทั้งหมด
  findAll(): Promise<Employee[]> {
    return this.employeesRepo.find();
  }

  // ดึงรายเดียว
  async findOne(id: number): Promise<Employee> {
    const emp = await this.employeesRepo.findOneBy({ id });
    if (!emp) throw new NotFoundException(`Employee with ID ${id} not found`);
    return emp;
  }

  // เพิ่มข้อมูล
  create(data: Employee): Promise<Employee> {
    return this.employeesRepo.save(data);
  }

  // แก้ไข
  async update(id: number, data: Partial<Employee>): Promise<Employee> {
    const existing = await this.employeesRepo.findOneBy({ id });
    if (!existing) throw new NotFoundException(`Employee ${id} not found`);
    await this.employeesRepo.update(id, data);
    const updated = await this.employeesRepo.findOneBy({ id });
    if (!updated) throw new NotFoundException(`Employee ${id} not found after update`);
    return updated;
  }

  // ลบ
  async remove(id: number): Promise<void> {
    const existing = await this.employeesRepo.findOneBy({ id });
    if (!existing) throw new NotFoundException(`Employee ${id} not found`);
    await this.employeesRepo.delete(id);
  }
}
