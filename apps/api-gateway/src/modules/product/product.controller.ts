import { Observable } from 'rxjs';
import { ApiOperation } from '@nestjs/swagger';
import { Controller, Get, Inject } from '@nestjs/common';
import { ClientProxy } from '@nestjs/microservices';
import { Token } from '@libs/common/enum/token.enum';
import { Cmd } from '@libs/common/enum/cmd.enum';

@Controller('products')
export class ProductController {
  constructor(
    @Inject(Token.PRODUCT_SERVICE)
    private readonly clientProxy: ClientProxy,
  ) {}

  @Get()
  @ApiOperation({ summary: 'Get all products.' })
  getProducts(): Observable<any[]> {
    return this.clientProxy.send({ cmd: Cmd.PRODUCT_LIST }, {});
  }
}
