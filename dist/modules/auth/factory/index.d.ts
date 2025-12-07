import { RegisterDto } from '../dto/register.dto';
import { Customer } from '../entities/auth.entity';
export declare class AuthFactoryService {
    createCustomer(registerDto: RegisterDto): Promise<Customer>;
}
