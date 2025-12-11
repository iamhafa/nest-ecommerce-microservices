import { Observable } from 'rxjs';
import { Controller } from '@nestjs/common';
import { MessagePattern } from '@nestjs/microservices';
import { ProductService } from './product.service';
import { Cmd } from '@libs/common/enum/cmd.enum';

@Controller()
export class ProductController {
  constructor(private readonly productService: ProductService) {}

  @MessagePattern({ cmd: Cmd.PRODUCT_LIST })
  getProducts(): Observable<{ id: number; name: string }[]> {
    return this.productService.getProducts();
  }
}
