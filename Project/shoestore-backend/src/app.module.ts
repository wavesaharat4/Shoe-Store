import { Module } from '@nestjs/common';
import { UploadModule } from './uploads/upload.module'
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ConfigModule } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm'; 

import { Product } from './products/products.entity';
import { ProductsModule } from './products/products.module';

import { EmployeesModule } from './employees/employees.module';
import { Employee } from './employees/employees.entity';
@Module({
  imports: [
    ConfigModule.forRoot({
      envFilePath: '.env',
      isGlobal: true,
    }),
    TypeOrmModule.forRoot({
      type: 'mysql',
      host: process.env.DB_HOST ?? 'localhost',
      port: parseInt(process.env.DB_PORT ?? '3306', 10),
      username: process.env.DB_USERNAME ?? 'root',
      password: process.env.DB_PASSWORD ?? '12345678', 
      database: process.env.DB_NAME ?? 'shoe',
      entities: [Product,Employee],
      synchronize: false, 
}),
ProductsModule,
UploadModule,
EmployeesModule

],
controllers: [AppController],
  providers: [AppService], 
})
export class AppModule { }