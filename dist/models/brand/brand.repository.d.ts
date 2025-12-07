import { Model } from 'mongoose';
import { AbstractRepository } from '../abstract.repository';
import { Brand } from './brand.schema';
export declare class BrandRepository extends AbstractRepository<Brand> {
    private readonly brandModel;
    constructor(brandModel: Model<Brand>);
}
