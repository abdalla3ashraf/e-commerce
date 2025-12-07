import { AuthGuard, RolesGuard, Roles, Public } from '@common/index';
import { Customer, Admin, Seller } from '@models/index';
import { Controller, Get, Req, UseGuards } from '@nestjs/common';
import { CustomerService } from './customer.service';

@Controller('customer')
@UseGuards(AuthGuard)
export class CustomerController {
  constructor(private readonly customerService: CustomerService) {}

  @Get()
  getProfile(@Req() req: any) {
    return {data: req.user};
  }
}
