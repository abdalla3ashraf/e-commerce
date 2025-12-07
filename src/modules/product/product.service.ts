import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { UpdateProductDto } from './dto/update-product.dto';
import { Product } from './entities/product.entity';
import { ProductRepository } from '@models/index';
import { MESSAGE, mergeUnique } from '@common/index';
import { Types } from 'mongoose';

@Injectable()
export class ProductService {
  constructor(private readonly productRepository: ProductRepository) {}

  async create(product: Product, user: any) {
    const productExist = await this.productRepository.getOne({
      slug: product.slug,
      $or: [{ createdBy: user._id }, { updatedBy: user._id }],
    });
    if (productExist) return await this.update(productExist._id, product, user);

    return await this.productRepository.create(product);
  }

  async findAll(query: any) {
    const products = await this.productRepository.getMany(
      {},
      {},
      { limit: query.limit, skip: (query.page - 1) * query.limit },
    );
    const total = await this.productRepository.countDocuments({});

    if (total === 0) throw new NotFoundException(MESSAGE.product.notFound);

    return { total, products };
  }

  async findOne(id: string | Types.ObjectId) {
    const productExist = await this.productRepository.getOne({ _id: id });
    if (!productExist) throw new NotFoundException(MESSAGE.product.notFound);

    return productExist;
  }

  async update(id: string | Types.ObjectId, product: Product, user: any) {
    const productExist = await this.productRepository.getOne({
      slug: product.slug,
      $or: [{ createdBy: user._id }, { updatedBy: user._id }],
    });
    if (!productExist) throw new NotFoundException(MESSAGE.product.notFound);

    product.stock += productExist.stock;
    product.colors = mergeUnique(productExist.colors, product.colors);
    product.sizes = mergeUnique(productExist.sizes, product.sizes);

    return await this.productRepository.findOneAndUpdate(
      {
        _id: id,
        $or: [{ createdBy: user._id }, { updatedBy: user._id }],
      },
      product,
      { new: true },
    );
  }

  async remove(id: string, user: any) {
    const productExist = await this.productRepository.findOneAndDelete({
      _id: id,
      $or: [{ createdBy: user._id }, { updatedBy: user._id }],
    });
    if (!productExist) throw new NotFoundException(MESSAGE.product.notFound);

    await this.productRepository.findOneAndDelete({ _id: id });

    return productExist;
  }

}
