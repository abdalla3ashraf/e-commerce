import { Model } from 'mongoose';
import { Admin } from './admin.schema';
import { AbstractRepository } from '../abstract.repository';
export declare class AdminRepository extends AbstractRepository<Admin> {
    private readonly adminModel;
    constructor(adminModel: Model<Admin>);
}
