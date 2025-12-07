import { AbstractRepository } from '@models/abstract.repository';
import { Product } from './product.schema';
import { Model } from 'mongoose';
export declare class ProductRepository extends AbstractRepository<Product> {
    private readonly productModel;
    constructor(productModel: Model<Product>);
}
