import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, Like } from 'typeorm';
import { Product } from './products.entity';

@Injectable()
export class ProductsService {
  constructor(
    @InjectRepository(Product)
    private productsRepository: Repository<Product>,
  ) {}

  // Read: Get all (รองรับค้นหาด้วย ?q=)
  async findAll(q?: string): Promise<Product[]> {
    if (q) {
      return this.productsRepository.find({
        where: [
          { name: Like(`%${q}%`) },
          { brand: Like(`%${q}%`) },
        ],
        order: { id: 'DESC' },
      });
    }
    return this.productsRepository.find({ order: { id: 'DESC' } });
  }

  // Read: Get one
  async findOne(id: number): Promise<Product> {
    const prod = await this.productsRepository.findOneBy({ id });
    if (!prod) throw new NotFoundException(`Product ${id} not found`);
    return prod;
  }

  // Create
  async create(product: Product): Promise<Product> {
    return this.productsRepository.save(product);
  }

  // Update
  async update(id: number, product: Partial<Product>): Promise<Product> {
    const existing = await this.productsRepository.findOneBy({ id });
    if (!existing) throw new NotFoundException(`Product ${id} not found`);
    await this.productsRepository.update(id, product);
    const updated = await this.productsRepository.findOneBy({ id });
    if (!updated) throw new NotFoundException(`Product ${id} not found after update`);
    return updated;
  }

  // Delete
  async remove(id: number): Promise<void> {
    const existing = await this.productsRepository.findOneBy({ id });
    if (!existing) throw new NotFoundException(`Product ${id} not found`);
    await this.productsRepository.delete(id);
  }
}