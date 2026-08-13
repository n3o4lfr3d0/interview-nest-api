import { Injectable, NotFoundException } from '@nestjs/common';
import type { Product } from './interfaces/product.interface';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';

@Injectable()
export class ProductsService {
  private readonly products: Product[] = [
    {
      id: 1,
      name: 'Laptop Lenovo ThinkPad',
      price: 4500,
      stock: 10,
    },
    {
      id: 2,
      name: 'Monitor LG',
      price: 1200,
      stock: 15,
    },
    {
      id: 3,
      name: 'Mouse Logitech',
      price: 150,
      stock: 30,
    },
  ];

  private nextId = 4;

  findAll(): Product[] {
    return this.products;
  }

  findOne(id: number): Product {
    const product = this.products.find((product) => product.id === id);

    if (!product) {
      throw new NotFoundException(`Product with id ${id} not found`);
    }

    return product;
  }

  create(createProductDto: CreateProductDto): Product {
    const newProduct: Product = {
      id: this.nextId++,
      ...createProductDto,
    };

    this.products.push(newProduct);

    return newProduct;
  }

  update(id: number, updateProductDto: UpdateProductDto): Product {
    const product = this.findOne(id);

    Object.assign(product, updateProductDto);

    return product;
  }

  remove(id: number): void {
    const product = this.findOne(id);

    const index = this.products.indexOf(product);

    this.products.splice(index, 1);
  }

  search(query = ''): Product[] {
    const normalizedQuery = query.trim().toLowerCase();

    if (!normalizedQuery) {
      return this.products;
    }

    return this.products.filter((product) =>
      product.name.toLowerCase().includes(normalizedQuery),
    );
  }
}
