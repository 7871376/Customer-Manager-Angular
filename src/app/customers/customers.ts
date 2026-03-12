import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CustomerService } from './customer.service';

@Component({
  selector: 'app-customers',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './customers.html',
  styleUrl: './customers.css'
})

// This component displays a list of customers using the CustomerService to fetch data
export class Customers implements OnInit{

  // This array will hold the customer data fetched from the service
  customers: any[] = [];

  // Inject the CustomerService to access its methods
  constructor(private customerService: CustomerService) {}

  // When the component initializes, fetch the customers from the service and store them in the customers array
  ngOnInit() {
    this.customers = this.customerService.getCustomers();
  }

} // end class Customers