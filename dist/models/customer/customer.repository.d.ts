import { AbstractRepository } from '../abstract.repository';
import { Customer } from './customer.schema';
import { Model } from 'mongoose';
export declare class CustomerRepository extends AbstractRepository<Customer> {
    private readonly customerModel;
    constructor(customerModel: Model<Customer>);
}
