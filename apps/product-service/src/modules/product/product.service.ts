import { Observable, of } from 'rxjs';
import { Injectable } from '@nestjs/common';

@Injectable()
export class ProductService {
  getProducts(): Observable<{ id: number; name: string }[]> {
    return of([
      { id: 1, name: 'Product 1' },
      { id: 2, name: 'Product 2' },
    ]);
  }
}
