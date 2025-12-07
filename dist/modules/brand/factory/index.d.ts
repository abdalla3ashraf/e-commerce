import { CreateBrandDto, UpdateBrandDto } from '../dto';
import { Brand } from '../entities/brand.entity';
import { BrandRepository } from '@models/index';
export declare class BrandFactoryService {
    private readonly brandRepository;
    constructor(brandRepository: BrandRepository);
    create(createBrandDto: CreateBrandDto, user: any): Brand;
    update(updateBrandDto: UpdateBrandDto, brandId: string, user: any): Promise<Brand>;
}
