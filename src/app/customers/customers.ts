import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-customers',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './customers.html',
  styleUrl: './customers.css'
})
export class Customers {

  customers = [
    { id: 1, name: 'Alice Johnson', email: 'alice@test.com' },
    { id: 2, name: 'Bob Smith', email: 'bob@test.com' },
    { id: 3, name: 'Charlie Brown', email: 'charlie@test.com' }
  ];

} // end-class Customers