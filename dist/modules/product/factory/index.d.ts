import { ProductRepository } from '@models/index';
import { CreateProductDto, UpdateProductDto } from '../dto/index';
import { Product } from '../entities/product.entity';
import { CategoryService } from '@modules/category/category.service';
import { BrandService } from '@modules/brand/brand.service';
export declare class ProductFactoryService {
    private readonly productRepository;
    private readonly categoryService;
    private readonly brandService;
    constructor(productRepository: ProductRepository, categoryService: CategoryService, brandService: BrandService);
    create(createProductDto: CreateProductDto, user: any): Promise<Product>;
    update(id: string, updateProductDto: UpdateProductDto, user: any): Promise<Product>;
}
