import { NestFactory } from '@nestjs/core';
import { ProductServiceModule } from './product-service.module';
import { MicroserviceOptions, Transport } from '@nestjs/microservices';
import { Queue } from '@libs/common/enum/queue.enum';

async function bootstrap() {
  const app = await NestFactory.createMicroservice<MicroserviceOptions>(ProductServiceModule, {
    transport: Transport.RMQ,
    options: {
      urls: ['amqp://localhost:5672'],
      queue: Queue.PRODUCT_QUEUE,
      queueOptions: {
        durable: false,
      },
    },
  });
  await app.listen();
}
void bootstrap();
