import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateBrandDto, UpdateBrandDto } from '../dto';
import { Brand } from '../entities/brand.entity';
import slugify from 'slugify';
import { Types } from 'mongoose';
import { BrandRepository } from '@models/index';
import { MESSAGE } from '@common/constants';

@Injectable()
export class BrandFactoryService {
  constructor(private readonly brandRepository: BrandRepository) {}

  create(createBrandDto: CreateBrandDto, user: any) {
    const brand = new Brand();
    console.log({ user });
    brand.name = createBrandDto.name;
    brand.slug = slugify(createBrandDto.name);
    brand.createdBy = user._id;
    brand.updatedBy = user._id;
    brand.logo = createBrandDto.logo;

    return brand;
  }

  async update(updateBrandDto: UpdateBrandDto, brandId: string, user: any) {
    const brandExist = await this.brandRepository.getOne({ _id: brandId });
    if (!brandExist) {
      throw new NotFoundException(MESSAGE.brand.notFound);
    }

    const brand = new Brand();

    let name = updateBrandDto.name || brandExist.name;
    brand.name = name;
    brand.slug = slugify(name);
    brand.createdBy = brandExist.createdBy;
    brand.updatedBy = user._id;
    brand.logo = updateBrandDto.logo || brandExist.logo;

    return brand;
  }
}
