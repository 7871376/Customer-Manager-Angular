import { Injectable } from '@angular/core';

@Injectable({ // Angular can inject this service throughout the application
  providedIn: 'root'
})
export class CustomerService {

  private customers = [
    { id: 1, name: 'Alice Johnson', email: 'alice@test.com' },
    { id: 2, name: 'Bob Smith', email: 'bob@test.com' },
    { id: 3, name: 'Charlie Brown', email: 'charlie@test.com' }
  ];

  getCustomers() {
    return this.customers;
  }

}