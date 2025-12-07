import { Model } from 'mongoose';
import { User } from './user.schema';
import { AbstractRepository } from '../abstract.repository';
export declare class UserRepository extends AbstractRepository<User> {
    private readonly userModel;
    constructor(userModel: Model<User>);
}
