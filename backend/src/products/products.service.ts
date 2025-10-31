import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';
import { Product } from '@prisma/client';

@Injectable()
export class ProductsService {
  constructor(private prisma: PrismaService) {}

  async create(createProductDto: CreateProductDto): Promise<Product> {
    return this.prisma.product.create({
      data: {
        nombre: createProductDto.nombre,
        descripcion: createProductDto.descripcion,
        precio: createProductDto.precio,
        categoria: createProductDto.categoria,
      },
    });
  }

  async findAll(): Promise<Product[]> {
    return this.prisma.product.findMany({
      orderBy: {
        createdAt: 'desc',
      },
    });
  }

  async findOne(id: string): Promise<Product> {
    const productId = parseInt(id, 10);
    if (isNaN(productId)) {
      throw new NotFoundException(`Producto con ID ${id} no encontrado`);
    }

    const product = await this.prisma.product.findUnique({
      where: { id: productId },
    });

    if (!product) {
      throw new NotFoundException(`Producto con ID ${id} no encontrado`);
    }

    return product;
  }

  async update(
    id: string,
    updateProductDto: UpdateProductDto,
  ): Promise<Product> {
    const productId = parseInt(id, 10);
    if (isNaN(productId)) {
      throw new NotFoundException(`Producto con ID ${id} no encontrado`);
    }

    const updateData: Partial<{
      nombre: string;
      descripcion: string | null;
      precio: number;
      categoria: string | null;
    }> = {};

    if (updateProductDto.nombre !== undefined) {
      updateData.nombre = updateProductDto.nombre;
    }
    if (updateProductDto.descripcion !== undefined) {
      updateData.descripcion = updateProductDto.descripcion || null;
    }
    if (updateProductDto.precio !== undefined) {
      updateData.precio = updateProductDto.precio;
    }
    if (updateProductDto.categoria !== undefined) {
      updateData.categoria = updateProductDto.categoria || null;
    }

    try {
      return await this.prisma.product.update({
        where: { id: productId },
        data: updateData,
      });
    } catch (error) {
      throw new NotFoundException(`Producto con ID ${id} no encontrado`);
    }
  }

  async remove(id: string): Promise<void> {
    const productId = parseInt(id, 10);
    if (isNaN(productId)) {
      throw new NotFoundException(`Producto con ID ${id} no encontrado`);
    }

    try {
      await this.prisma.product.delete({
        where: { id: productId },
      });
    } catch (error) {
      throw new NotFoundException(`Producto con ID ${id} no encontrado`);
    }
  }
}
