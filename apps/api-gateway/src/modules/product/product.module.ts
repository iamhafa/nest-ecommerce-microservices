import { Module } from '@nestjs/common';
import { ClientsModule, Transport } from '@nestjs/microservices';
import { ProductController } from './product.controller';
import { Token } from '@libs/common/enum/token.enum';
import { Queue } from '@libs/common/enum/queue.enum';

@Module({
  imports: [
    ClientsModule.register([
      {
        name: Token.PRODUCT_SERVICE,
        transport: Transport.RMQ,
        options: {
          urls: ['amqp://localhost:5672'],
          queue: Queue.PRODUCT_QUEUE,
          queueOptions: {
            durable: false,
          },
        },
      },
    ]),
  ],
  controllers: [ProductController],
  providers: [],
})
export class ProductModule {}
