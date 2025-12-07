import { ConflictException, NotFoundException, Injectable } from '@nestjs/common';
import { CreateBrandDto } from './dto/create-brand.dto';
import { UpdateBrandDto } from './dto/update-brand.dto';
import { Brand } from './entities/brand.entity';
import { BrandFactoryService } from './factory';
import { BrandRepository } from '@models/index';
import { MESSAGE } from '@common/constants';
import { Types } from 'mongoose';

@Injectable()
export class BrandService {
  constructor(private readonly brandRepository: BrandRepository) {}

  async create(brand: Brand) {
    const brandExist = await this.brandRepository.getOne({ slug: brand.slug });
    if (brandExist) {
      throw new ConflictException(MESSAGE.brand.alredyExist);
    }
    return await this.brandRepository.create(brand);
  }

  async findAll(query: any) {
    const categories = await this.brandRepository.getMany(
      {},
      {},
      { limit: query.limit, skip: (query.page - 1) * query.limit },
    );
    const total = await this.brandRepository.countDocuments({});

    if (total === 0) throw new NotFoundException(MESSAGE.brand.notFound);

    return {
      total,
      categories,
    };
  }

  async findOne(id: string | Types.ObjectId) {
    const brandExist = await this.brandRepository.getOne({ _id: id });
    if (!brandExist) {
      throw new NotFoundException(MESSAGE.brand.notFound);
    }
    return brandExist;
  }

  async update(id: string, brand: Brand) {
    const brandExist = await this.brandRepository.getOne({ slug: brand.slug, _id: { $ne: id } });
    if (brandExist) {
      throw new ConflictException(MESSAGE.brand.alredyExist);
    }
    return this.brandRepository.findOneAndUpdate({ _id: id }, brand, { new: true });
  }

  async remove(id: string) {
    const brandExist = await this.brandRepository.getOne({ _id: id });
    if (!brandExist) {
      throw new NotFoundException(MESSAGE.brand.notFound);
    }
    return this.brandRepository.findOneAndDelete({ _id: id }, { new: true });
  }
}
