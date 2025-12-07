import { Model } from 'mongoose';
import { RootFilterQuery, ProjectionType, QueryOptions, UpdateQuery } from 'mongoose';

export class AbstractRepository<T> {
  constructor(private readonly model: Model<T>) {}

  public async create(item: Partial<T>) {
    const doc = new this.model(item);
    return await doc.save();
  }

  public async getOne(
    filter: RootFilterQuery<T>,
    projection?: ProjectionType<T>,
    options?: QueryOptions,
  ) {
    return await this.model.findOne(filter, projection, options);
  }

  public async getMany(
    filter: RootFilterQuery<T>,
    projection?: ProjectionType<T>,
    options?: QueryOptions,
  ) {
    return await this.model.find(filter, projection, options);
  }

  public async countDocuments(filter: RootFilterQuery<T>) {
    return await this.model.countDocuments(filter);
  }

  public async findOneAndUpdate(
    filter?: RootFilterQuery<T>,
    update?: UpdateQuery<T>,
    options?: QueryOptions<T>,
  ) {
    return await this.model.findOneAndUpdate(filter, update, options);
  }

  public async findOneAndDelete(filter?: RootFilterQuery<T>, options?: QueryOptions<T>) {
    return await this.model.findOneAndDelete(filter, options);
  }
}
