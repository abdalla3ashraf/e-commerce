import { Model } from 'mongoose';
import { Seller } from './seller.schema';
import { AbstractRepository } from '../abstract.repository';
export declare class SellerRepository extends AbstractRepository<Seller> {
    private readonly sellerModel;
    constructor(sellerModel: Model<Seller>);
}
