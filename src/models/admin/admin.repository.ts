import { Model } from 'mongoose';
import { Admin } from './admin.schema';
import { AbstractRepository } from '../abstract.repository';
import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';

@Injectable()
export class AdminRepository extends AbstractRepository<Admin> {
  constructor(@InjectModel(Admin.name) private readonly adminModel: Model<Admin>) {
    super(adminModel);
  }
}
