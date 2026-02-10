import {
    Controller, Get, Post, Put, Delete, Param, Body, Query,
} from '@nestjs/common';
import { ProductsService } from './products.service';
import { Product } from './products.entity';

@Controller('products') // Base URL: /products
export class ProductsController {
    constructor(private readonly productsService: ProductsService) { }

    @Get() // GET /products?q=air
    findAll(@Query('q') q?: string): Promise<Product[]> {
        return this.productsService.findAll(q);
    }

    @Get(':id') // GET /products/:id
    findOne(@Param('id') id: string): Promise<Product> {
        return this.productsService.findOne(parseInt(id));
    }

    @Post() // POST /products
    create(@Body() product: Product): Promise<Product> {
        return this.productsService.create(product);
    }

    @Put(':id') // PUT /products/:id
    update(@Param('id') id: string, @Body() product: Product): Promise<Product> {
        return this.productsService.update(parseInt(id), product);
    }

    @Delete(':id') // DELETE /products/:id
    remove(@Param('id') id: string): Promise<void> {
        return this.productsService.remove(parseInt(id));
    }
}